"""
D4F · Piloto Molde 3D Ortográfico — Cavaleiro (Blender 4.5.10 LTS headless `bpy`).

Convenção travada (Gate 3D-0):
  - Frente: -Y (câmera em -Y olhando para +Y)
  - Topo: +Z | Chão/Sola: Z = 0.00
  - Direito anatômico: -X (esquerda da tela no FRONT)
  - Esquerdo anatômico: +X (direita da tela no FRONT)
  - Escala: 1.00 BU = 100 px | Canvas célula: 150x176 px (ortho_scale = 1.76, VERTICAL)
  - Âncora 2D: imagens/personagens/cavaleiro/base-recortada.png (sola y=168, centro corpo x=31)
"""

import argparse
import math
import os
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Euler, Matrix, Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
ANCHOR_PNG = os.path.join(REPO_ROOT, "imagens", "personagens", "cavaleiro", "base-recortada.png")
RENDERS_DIR = os.path.join(SCRIPT_DIR, "renders")
BLEND_PATH = os.path.join(SCRIPT_DIR, "cavaleiro_mold.blend")

RENDER_W = 150
RENDER_H = 176
ORTHO_SCALE = 1.76  # 1.00 BU = 100 px exactly with sensor_fit='VERTICAL'
CAM_PITCH_DEG = 10.0
CAM_TARGET_Z = 0.86
ANCHOR_BODY_CX = 31.0
ANCHOR_SOLE_Y = 168.0


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_flat_shaded(obj):
    for poly in obj.data.polygons:
        poly.use_smooth = False


def create_bmesh_object(name, build_fn, collection, mat_cel, mat_pid, parent=None):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    build_fn(bm)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    collection.objects.link(obj)
    make_flat_shaded(obj)
    obj["mat_cel"] = mat_cel.name
    obj["mat_pid"] = mat_pid.name
    obj.data.materials.append(mat_cel)
    if parent is not None:
        obj.parent = parent
    return obj


def add_lofted_rings(bm, rings, cap_start=True, cap_end=True):
    """Conecta uma lista de anéis de vértices (mesmo tamanho >= 3) em malha fechada."""
    ring_verts = []
    for ring in rings:
        ring_verts.append([bm.verts.new(Vector(p)) for p in ring])
    n = len(ring_verts[0])
    for r_idx in range(len(ring_verts) - 1):
        r0 = ring_verts[r_idx]
        r1 = ring_verts[r_idx + 1]
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
    if cap_start and len(ring_verts[0]) >= 3:
        bm.faces.new(list(reversed(ring_verts[0])))
    if cap_end and len(ring_verts[-1]) >= 3:
        bm.faces.new(ring_verts[-1])
    return ring_verts


def rect_ring(cx, cy, z, rx, ry, diamond=0.0):
    """Anel octogonal/diamante facetado para torso, membros e armadura."""
    if diamond > 0.0:
        return [
            (cx, cy - ry * (1.0 + diamond), z),
            (cx + rx * 0.72, cy - ry * 0.65, z),
            (cx + rx, cy, z),
            (cx + rx * 0.72, cy + ry * 0.65, z),
            (cx, cy + ry * (1.0 + diamond * 0.5), z),
            (cx - rx * 0.72, cy + ry * 0.65, z),
            (cx - rx, cy, z),
            (cx - rx * 0.72, cy - ry * 0.65, z),
        ]
    return [
        (cx, cy - ry, z),
        (cx + rx * 0.75, cy - ry * 0.70, z),
        (cx + rx, cy, z),
        (cx + rx * 0.75, cy + ry * 0.70, z),
        (cx, cy + ry, z),
        (cx - rx * 0.75, cy + ry * 0.70, z),
        (cx - rx, cy, z),
        (cx - rx * 0.75, cy - ry * 0.70, z),
    ]


def add_tapered_limb(bm, p0, p1, r0x, r0y, r1x, r1y, segs=6):
    """Gera membro prismático facetado entre dois pontos 3D com seção hexagonal."""
    axis = Vector(p1) - Vector(p0)
    length = axis.length
    if length < 1e-5:
        return
    z_dir = axis.normalized()
    up_ref = Vector((0.0, 1.0, 0.0)) if abs(z_dir.y) < 0.9 else Vector((1.0, 0.0, 0.0))
    x_dir = up_ref.cross(z_dir).normalized()
    y_dir = z_dir.cross(x_dir).normalized()

    def make_ring(center, rx, ry):
        pts = []
        for k in range(segs):
            ang = 2.0 * math.pi * k / segs
            offset = x_dir * (math.cos(ang) * rx) + y_dir * (math.sin(ang) * ry)
            pts.append(Vector(center) + offset)
        return pts

    mid = Vector(p0).lerp(Vector(p1), 0.5)
    rmx = (r0x + r1x) * 0.55
    rmy = (r0y + r1y) * 0.55
    add_lofted_rings(bm, [make_ring(p0, r0x, r0y), make_ring(mid, rmx, rmy), make_ring(p1, r1x, r1y)])


def make_cel_material(name, base_rgba, shadow_rgba):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    diff = nt.nodes.new("ShaderNodeBsdfDiffuse")
    diff.inputs["Color"].default_value = (1.0, 1.0, 1.0, 1.0)
    s2r = nt.nodes.new("ShaderNodeShaderToRGB")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.interpolation = "CONSTANT"
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = shadow_rgba
    ramp.color_ramp.elements[1].position = 0.32
    ramp.color_ramp.elements[1].color = base_rgba
    emis = nt.nodes.new("ShaderNodeEmission")
    emis.inputs["Strength"].default_value = 1.0
    nt.links.new(diff.outputs["BSDF"], s2r.inputs["Shader"])
    nt.links.new(s2r.outputs["Color"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], emis.inputs["Color"])
    nt.links.new(emis.outputs["Emission"], out.inputs["Surface"])
    return mat


def make_part_id_material(name, rgba):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    emis = nt.nodes.new("ShaderNodeEmission")
    emis.inputs["Color"].default_value = rgba
    emis.inputs["Strength"].default_value = 1.0
    nt.links.new(emis.outputs["Emission"], out.inputs["Surface"])
    return mat


def hex_to_rgba(hex_str):
    h = hex_str.lstrip("#")
    out = []
    for i in (0, 2, 4):
        srgb = int(h[i : i + 2], 16) / 255.0
        lin = srgb / 12.92 if srgb <= 0.04045 else ((srgb + 0.055) / 1.055) ** 2.4
        out.append(lin)
    return (out[0], out[1], out[2], 1.0)


def build_knight(collection):
    root = bpy.data.objects.new("KnightRoot", None)
    collection.objects.link(root)

    # Materiais mold_cel (degraus planos baseados na paleta oficial do Cavaleiro)
    cel_steel = make_cel_material("cel_steel", hex_to_rgba("#54647B"), hex_to_rgba("#2B3444"))
    cel_steel_light = make_cel_material("cel_steel_light", hex_to_rgba("#73859E"), hex_to_rgba("#3E4B5E"))
    cel_red = make_cel_material("cel_red", hex_to_rgba("#B83833"), hex_to_rgba("#661D1D"))
    cel_brass = make_cel_material("cel_brass", hex_to_rgba("#D2A34C"), hex_to_rgba("#7A5621"))

    # Materiais mold_part_id (cores chapadas bem distintas por peça anatômica)
    pid_helm = make_part_id_material("pid_helm", (0.85, 0.88, 0.96, 1.0))
    pid_scarf = make_part_id_material("pid_scarf", (0.92, 0.22, 0.22, 1.0))
    pid_torso = make_part_id_material("pid_torso", (0.28, 0.45, 0.78, 1.0))
    pid_pauldron_r = make_part_id_material("pid_pauldron_r", (0.98, 0.62, 0.12, 1.0))   # -X esporão vertical
    pid_pauldron_l = make_part_id_material("pid_pauldron_l", (0.16, 0.82, 0.78, 1.0))   # +X placa horizontal
    pid_arm_r = make_part_id_material("pid_arm_r", (0.98, 0.86, 0.20, 1.0))
    pid_arm_l = make_part_id_material("pid_arm_l", (0.24, 0.86, 0.36, 1.0))
    pid_cloth_r = make_part_id_material("pid_cloth_r", (0.86, 0.18, 0.58, 1.0))         # -X pano/fivela
    pid_leg_r = make_part_id_material("pid_leg_r", (0.58, 0.32, 0.92, 1.0))             # -X perna direita
    pid_leg_l = make_part_id_material("pid_leg_l", (0.15, 0.58, 0.45, 1.0))             # +X perna esquerda
    pid_sword = make_part_id_material("pid_sword", (0.98, 0.45, 0.65, 1.0))

    # 1. ELMO FACETADO + CRISTA CURVA + VISEIRA (ajuste 1: largura da aba e curva da crista +X)
    def build_helm(bm):
        rings = [
            rect_ring(0.002, 0.0, 1.33, 0.052, 0.070, diamond=0.25),   # queixo fino
            rect_ring(0.002, 0.0, 1.39, 0.068, 0.086, diamond=0.32),   # viseira/bochecha
            rect_ring(0.003, 0.0, 1.44, 0.080, 0.092, diamond=0.35),   # aba lateral marcada
            rect_ring(0.004, 0.01, 1.49, 0.062, 0.084, diamond=0.20),  # topo da coroa
            rect_ring(0.015, 0.02, 1.54, 0.036, 0.060, diamond=0.10),  # transição crista
        ]
        add_lofted_rings(bm, rings)
        crest_rings = [
            [(-0.012, -0.055, 1.48), (0.024, -0.055, 1.48), (0.026, 0.075, 1.47), (-0.014, 0.075, 1.47)],
            [(-0.004, -0.035, 1.53), (0.032, -0.035, 1.53), (0.032, 0.088, 1.52), (-0.006, 0.088, 1.52)],
            [(0.008, -0.010, 1.58), (0.044, -0.010, 1.58), (0.040, 0.100, 1.57), (0.004, 0.100, 1.57)],
            [(0.028, 0.015, 1.62), (0.058, 0.015, 1.62), (0.050, 0.112, 1.61), (0.022, 0.112, 1.61)],
            [(0.055, 0.045, 1.66), (0.072, 0.045, 1.66), (0.064, 0.125, 1.65), (0.048, 0.125, 1.65)],
        ]
        add_lofted_rings(bm, crest_rings)

    create_bmesh_object("helm", build_helm, collection, cel_steel_light, pid_helm, root)

    # 2. GOLA / LENÇO VERMELHO-TIJOLO
    def build_scarf(bm):
        rings = [
            rect_ring(0.0, 0.0, 1.25, 0.075, 0.080, diamond=0.12),
            rect_ring(0.0, 0.0, 1.30, 0.066, 0.076, diamond=0.15),
            rect_ring(0.0, 0.0, 1.34, 0.062, 0.072, diamond=0.12),
        ]
        add_lofted_rings(bm, rings)

    create_bmesh_object("scarf", build_scarf, collection, cel_red, pid_scarf, root)

    # 3. TORSO: PEITORAL EM DIAMANTE + ABDÔMEN SEGMENTADO + DORSO REAL + CINTURA
    def build_torso(bm):
        rings = [
            rect_ring(0.0, 0.0, 0.85, 0.082, 0.074, diamond=0.12),   # quadril base
            rect_ring(0.0, 0.0, 0.94, 0.074, 0.070, diamond=0.15),   # cintura estreita
            rect_ring(0.004, 0.0, 1.04, 0.094, 0.084, diamond=0.22), # placas abdominais fechando vão do braço
            rect_ring(0.004, 0.0, 1.15, 0.114, 0.102, diamond=0.35), # peitoral diamante largo (dorso +Y real)
            rect_ring(0.0, 0.0, 1.25, 0.104, 0.094, diamond=0.22),   # ombros/clavícula
        ]
        add_lofted_rings(bm, rings)

    create_bmesh_object("torso", build_torso, collection, cel_steel, pid_torso, root)

    # 4. OMBREIRA DIREITA ANATÔMICA (-X): ESPORÃO VERTICAL PONTUDO PARA CIMA
    def build_pauldron_r(bm):
        rings = [
            [(-0.148, -0.075, 1.15), (-0.075, -0.082, 1.17), (-0.075, 0.082, 1.17), (-0.148, 0.075, 1.15)],
            [(-0.178, -0.080, 1.24), (-0.085, -0.085, 1.25), (-0.085, 0.085, 1.25), (-0.178, 0.080, 1.24)],
            [(-0.170, -0.060, 1.32), (-0.115, -0.065, 1.31), (-0.115, 0.065, 1.31), (-0.170, 0.060, 1.32)],
            [(-0.166, -0.025, 1.40), (-0.142, -0.028, 1.39), (-0.142, 0.028, 1.39), (-0.166, 0.025, 1.40)],
        ]
        add_lofted_rings(bm, rings)

    create_bmesh_object("pauldron_r", build_pauldron_r, collection, cel_steel_light, pid_pauldron_r, root)

    # 5. OMBREIRA ESQUERDA ANATÔMICA (+X): PLACA HORIZONTAL PONTUDA PARA FORA
    def build_pauldron_l(bm):
        rings = [
            [(0.075, -0.085, 1.18), (0.145, -0.075, 1.18), (0.145, 0.075, 1.18), (0.075, 0.085, 1.18)],
            [(0.080, -0.085, 1.26), (0.190, -0.065, 1.25), (0.190, 0.065, 1.25), (0.080, 0.085, 1.26)],
            [(0.115, -0.045, 1.30), (0.262, -0.025, 1.275), (0.262, 0.025, 1.275), (0.115, 0.045, 1.30)],
        ]
        add_lofted_rings(bm, rings)

    create_bmesh_object("pauldron_l", build_pauldron_l, collection, cel_steel_light, pid_pauldron_l, root)

    # 6. PANO RASGADO VERMELHO + FIVELA DOURADA (EXCLUSIVO QUADRIL DIREITO ANATÔMICO -X)
    def build_cloth_r(bm):
        rings = [
            [(-0.100, -0.080, 0.94), (-0.015, -0.084, 0.94), (-0.025, 0.080, 0.94), (-0.100, 0.076, 0.94)],
            [(-0.128, -0.082, 0.83), (-0.030, -0.082, 0.83), (-0.035, 0.082, 0.83), (-0.128, 0.078, 0.83)],
            [(-0.142, -0.068, 0.73), (-0.065, -0.068, 0.75), (-0.065, 0.068, 0.75), (-0.142, 0.066, 0.73)],
            [(-0.145, -0.020, 0.69), (-0.105, -0.024, 0.71), (-0.105, 0.024, 0.71), (-0.145, 0.020, 0.69)],
        ]
        add_lofted_rings(bm, rings)
        b_rings = [
            [(-0.095, -0.096, 0.91), (-0.065, -0.096, 0.91), (-0.065, -0.078, 0.91), (-0.095, -0.078, 0.91)],
            [(-0.095, -0.096, 0.95), (-0.065, -0.096, 0.95), (-0.065, -0.078, 0.95), (-0.095, -0.078, 0.95)],
        ]
        add_lofted_rings(bm, b_rings)

    create_bmesh_object("hip_cloth_r", build_cloth_r, collection, cel_red, pid_cloth_r, root)

    # 7. BRAÇOS E LUVAS NA EMPUNHADURA (ajuste 1: cotovelos mais rentes ao tronco)
    sh_r = (-0.108, 0.00, 1.19)
    el_r = (-0.122, -0.015, 1.07)
    hand_r = (0.022, -0.145, 0.89)

    def build_arm_r(bm):
        add_tapered_limb(bm, sh_r, el_r, 0.032, 0.034, 0.028, 0.030)
        add_tapered_limb(bm, (-0.136, -0.015, 1.09), hand_r, 0.038, 0.038, 0.036, 0.036)

    create_bmesh_object("arm_r", build_arm_r, collection, cel_steel, pid_arm_r, root)

    sh_l = (0.108, 0.00, 1.19)
    el_l = (0.118, -0.015, 1.07)
    hand_l = (0.065, -0.155, 0.85)

    def build_arm_l(bm):
        add_tapered_limb(bm, sh_l, el_l, 0.032, 0.034, 0.028, 0.030)
        add_tapered_limb(bm, (0.130, -0.015, 1.08), hand_l, 0.038, 0.038, 0.036, 0.036)

    create_bmesh_object("arm_l", build_arm_l, collection, cel_steel, pid_arm_l, root)

    # 8. PERNAS SEPARADAS (ajuste 1: mais esguias e escalonamento Y=+-0.025 para sola alinhada)
    def build_leg(side_x, side_y, boot_flare_x):
        def _fn(bm):
            add_tapered_limb(bm, (side_x * 0.72, side_y, 0.86), (side_x * 0.88, side_y - 0.008, 0.52), 0.038, 0.046, 0.032, 0.038)
            kz = 0.50
            kx = side_x * 0.90
            ky = side_y - 0.018
            k_rings = [
                rect_ring(kx, ky, kz - 0.052, 0.030, 0.042, diamond=0.35),
                rect_ring(kx, ky, kz, 0.040, 0.050, diamond=0.45),
                rect_ring(kx, ky, kz + 0.052, 0.030, 0.042, diamond=0.35),
            ]
            add_lofted_rings(bm, k_rings)
            add_tapered_limb(bm, (side_x * 0.94, side_y, 0.45), (side_x * 1.02, side_y, 0.12), 0.038, 0.044, 0.028, 0.034)
            bx = side_x * 1.05 + boot_flare_x
            b_rings = [
                rect_ring(bx, side_y - 0.012, 0.00, 0.054, 0.082, diamond=0.15),
                rect_ring(bx, side_y - 0.008, 0.055, 0.044, 0.070, diamond=0.20),
                rect_ring(side_x * 1.02, side_y, 0.13, 0.034, 0.042, diamond=0.15),
            ]
            add_lofted_rings(bm, b_rings)
        return _fn

    create_bmesh_object("leg_r", build_leg(-0.078, -0.025, -0.012), collection, cel_steel, pid_leg_r, root)
    create_bmesh_object("leg_l", build_leg(0.092, 0.025, 0.018), collection, cel_steel, pid_leg_l, root)

    # 9. GREATSWORD NO VETOR hilt_pos -> blade_tip_pos (ajuste 1: guarda e lâmina alinhadas à âncora)
    def build_sword(bm):
        hilt_top = Vector((0.032, -0.150, 0.915))
        guard_ctr = Vector((0.168, -0.172, 0.785))
        blade_tip = Vector((0.715, -0.225, 0.030))
        axis = (blade_tip - hilt_top).normalized()
        edge_dir = Vector((0.0, 1.0, 0.0)).cross(axis).normalized()
        flat_dir = axis.cross(edge_dir).normalized()

        def blade_ring(pos, w, t):
            return [
                pos + edge_dir * w,
                pos + flat_dir * t,
                pos - edge_dir * w,
                pos - flat_dir * t,
            ]

        add_tapered_limb(bm, hilt_top - axis * 0.03, guard_ctr, 0.022, 0.022, 0.024, 0.024)

        g_rings = [
            [
                guard_ctr - edge_dir * 0.150 + axis * 0.028 + flat_dir * 0.018,
                guard_ctr - edge_dir * 0.150 + axis * 0.028 - flat_dir * 0.018,
                guard_ctr - edge_dir * 0.150 - axis * 0.008 - flat_dir * 0.018,
                guard_ctr - edge_dir * 0.150 - axis * 0.008 + flat_dir * 0.018,
            ],
            [
                guard_ctr - edge_dir * 0.072 + axis * 0.014 + flat_dir * 0.024,
                guard_ctr - edge_dir * 0.072 + axis * 0.014 - flat_dir * 0.024,
                guard_ctr - edge_dir * 0.072 - axis * 0.024 - flat_dir * 0.024,
                guard_ctr - edge_dir * 0.072 - axis * 0.024 + flat_dir * 0.024,
            ],
            [
                guard_ctr + axis * 0.024 + flat_dir * 0.028,
                guard_ctr + axis * 0.024 - flat_dir * 0.028,
                guard_ctr - axis * 0.024 - flat_dir * 0.028,
                guard_ctr - axis * 0.024 + flat_dir * 0.028,
            ],
            [
                guard_ctr + edge_dir * 0.080 + axis * 0.014 + flat_dir * 0.024,
                guard_ctr + edge_dir * 0.080 + axis * 0.014 - flat_dir * 0.024,
                guard_ctr + edge_dir * 0.080 - axis * 0.024 - flat_dir * 0.024,
                guard_ctr + edge_dir * 0.080 - axis * 0.024 + flat_dir * 0.024,
            ],
            [
                guard_ctr + edge_dir * 0.160 + axis * 0.040 + flat_dir * 0.018,
                guard_ctr + edge_dir * 0.160 + axis * 0.040 - flat_dir * 0.018,
                guard_ctr + edge_dir * 0.160 - axis * 0.004 - flat_dir * 0.018,
                guard_ctr + edge_dir * 0.160 - axis * 0.004 + flat_dir * 0.018,
            ],
        ]
        add_lofted_rings(bm, g_rings)

        p_ric0 = guard_ctr + axis * 0.025
        p_ric1 = guard_ctr + axis * 0.078
        p_ric2 = guard_ctr + axis * 0.120
        p_mid = guard_ctr.lerp(blade_tip, 0.55)
        p_near_tip = blade_tip - axis * 0.07
        add_lofted_rings(bm, [
            blade_ring(p_ric0, 0.038, 0.014),
            blade_ring(p_ric1, 0.095, 0.015),
            blade_ring(p_ric2, 0.050, 0.014),
            blade_ring(p_mid, 0.045, 0.012),
            blade_ring(p_near_tip, 0.024, 0.008),
            blade_ring(blade_tip, 0.004, 0.003),
        ])

    create_bmesh_object("greatsword", build_sword, collection, cel_steel_light, pid_sword, root)
    return root


def configure_ortho_camera(name="CamOrtho", distance=6.0):
    cam_data = bpy.data.cameras.new(name)
    cam_data.type = "ORTHO"
    cam_data.ortho_scale = ORTHO_SCALE
    cam_data.sensor_fit = "VERTICAL"
    cam_data.clip_start = 0.1
    cam_data.clip_end = 50.0
    cam_obj = bpy.data.objects.new(name, cam_data)
    bpy.context.scene.collection.objects.link(cam_obj)

    pitch = math.radians(CAM_PITCH_DEG)
    cam_obj.location = Vector((0.0, -distance * math.cos(pitch), CAM_TARGET_Z + distance * math.sin(pitch)))
    direction = Vector((0.0, 0.0, CAM_TARGET_Z)) - cam_obj.location
    cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = cam_obj
    return cam_obj


def configure_lighting():
    # Luz direcional dura topo-esquerda frontal (-X, -Y, +Z) sem sombra no chão
    light_data = bpy.data.lights.new(name="SunKey", type="SUN")
    light_data.energy = 3.0
    light_data.angle = math.radians(1.0)
    light_obj = bpy.data.objects.new(name="SunKey", object_data=light_data)
    bpy.context.scene.collection.objects.link(light_obj)
    light_obj.rotation_euler = Euler((math.radians(48.0), math.radians(-18.0), math.radians(-32.0)), "XYZ")

    # World neutro escuro para evitar bounce excessivo
    world = bpy.data.worlds.new("MoldWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.05, 0.05, 0.06, 1.0)
        bg.inputs["Strength"].default_value = 0.25


def configure_render():
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = RENDER_W
    scene.render.resolution_y = RENDER_H
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = True
    scene.render.filter_size = 0.01
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    if hasattr(scene, "eevee"):
        scene.eevee.taa_render_samples = 1


def set_pass_mode(mode):
    key = "mat_cel" if mode == "cel" else "mat_pid"
    for obj in bpy.data.objects:
        if obj.type == "MESH" and key in obj:
            mat = bpy.data.materials[obj[key]]
            if len(obj.data.materials) == 0:
                obj.data.materials.append(mat)
            else:
                obj.data.materials[0] = mat


def render_to_file(filepath):
    bpy.context.scene.render.filepath = filepath
    bpy.ops.render.render(write_still=True)


def load_rgba_array(png_path):
    img = bpy.data.images.load(png_path, check_existing=False)
    w, h = img.size
    arr = np.array(img.pixels[:], dtype=np.float32).reshape((h, w, 4))
    arr = np.flipud(arr)
    bpy.data.images.remove(img)
    return arr


def save_rgba_array(png_path, arr):
    h, w, _ = arr.shape
    img = bpy.data.images.new("out_tmp", width=w, height=h, alpha=True)
    flipped = np.flipud(np.clip(arr, 0.0, 1.0)).astype(np.float32)
    img.pixels.foreach_set(flipped.ravel())
    img.filepath_raw = png_path
    img.file_format = "PNG"
    img.save()
    bpy.data.images.remove(img)


def compute_overlay_and_iou(anchor_png, render_png, out_overlay_png):
    """
    Alinha âncora 2D (sola y=168, eixo corpo x=31) com render 3D (Z=0, X=0 no centro X=RENDER_W//2).
    """
    a = load_rgba_array(anchor_png)
    r = load_rgba_array(render_png)
    ah, aw, _ = a.shape
    rh, rw, _ = r.shape
    w, h = max(aw + 40, rw), max(ah + 4, rh)

    # Descobre a linha Y exata de Z=0 no render 3D (sola das botas, ignorando ponta da espada à direita X > rw//2 + 25)
    r_mask = r[:, :, 3] > 0.5
    r_body_cols = r_mask[:, : rw // 2 + 22]
    r_ys = np.where(r_body_cols)[0]
    r_sole_y = int(r_ys.max()) if len(r_ys) > 0 else rh - 8

    dst_cx = w // 2
    dst_sole_y = h - 8

    def place_image(src, src_cx, src_sole_y):
        sh, sw, _ = src.shape
        out = np.zeros((h, w, 4), dtype=np.float32)
        dx = int(round(dst_cx - src_cx))
        dy = int(round(dst_sole_y - src_sole_y))
        for y in range(sh):
            ty = y + dy
            if 0 <= ty < h:
                for x in range(sw):
                    tx = x + dx
                    if 0 <= tx < w:
                        out[ty, tx] = src[y, x]
        return out

    a_pad = place_image(a, ANCHOR_BODY_CX, ANCHOR_SOLE_Y)
    r_pad = place_image(r, rw / 2.0, r_sole_y)

    am = a_pad[:, :, 3] > 0.5
    rm = r_pad[:, :, 3] > 0.5
    inter = np.logical_and(am, rm).sum()
    union = np.logical_or(am, rm).sum()
    iou = float(inter) / float(union) if union > 0 else 0.0

    ov = np.zeros((h, w, 4), dtype=np.float32)
    ov[:, :, :3] = (0.90, 0.91, 0.93)
    ov[:, :, 3] = 1.0
    only_a = np.logical_and(am, ~rm)
    only_r = np.logical_and(~am, rm)
    both = np.logical_and(am, rm)
    ov[only_a, :3] = (0.0, 0.80, 0.90)   # ciano: apenas âncora 2D
    ov[only_r, :3] = (0.90, 0.15, 0.75)  # magenta: apenas molde 3D
    ov[both, :3] = (0.32, 0.28, 0.42)    # sobreposição

    # Escala 3x nearest-neighbor para leitura nítida no read_file
    ov_3x = np.repeat(np.repeat(ov, 3, axis=0), 3, axis=1)
    save_rgba_array(out_overlay_png, ov_3x)
    print(f"GLOBAL_IOU={iou:.4f} (inter={inter}, union={union}, r_sole_y={r_sole_y})")

    ys = np.where(np.logical_or(am, rm))[0]
    if len(ys) > 0:
        y0, y1 = int(ys.min()), int(ys.max())
        span = max(1, y1 - y0 + 1)
        for idx, label in enumerate(["elmo", "ombros_peito", "quadril_espada", "pernas_botas"]):
            by0 = y0 + (idx * span) // 4
            by1 = y0 + ((idx + 1) * span) // 4
            bi = np.logical_and(am[by0:by1], rm[by0:by1]).sum()
            bu = np.logical_or(am[by0:by1], rm[by0:by1]).sum()
            biou = float(bi) / float(bu) if bu > 0 else 0.0
            print(f"BAND_IOU[{label}]={biou:.4f}")
    return iou


def composite_on_bg(rgba, bg_rgb):
    alpha = rgba[:, :, 3:4]
    bg = np.zeros((rgba.shape[0], rgba.shape[1], 3), dtype=np.float32)
    bg[:, :, :] = bg_rgb
    rgb = rgba[:, :, :3] * alpha + bg * (1.0 - alpha)
    out = np.ones_like(rgba)
    out[:, :, :3] = rgb
    return out


def make_silhouette(rgba, bg_rgb=(0.92, 0.93, 0.95)):
    mask = rgba[:, :, 3] > 0.5
    out = np.ones_like(rgba)
    out[:, :, :3] = bg_rgb
    out[mask, :3] = (0.04, 0.04, 0.05)
    return out


def draw_rect_border(canvas, x0, y0, w, h, color=(0.55, 0.58, 0.65, 1.0)):
    canvas[y0, x0 : x0 + w] = color
    canvas[y0 + h - 1, x0 : x0 + w] = color
    canvas[y0 : y0 + h, x0] = color
    canvas[y0 : y0 + h, x0 + w - 1] = color


def draw_tiny_text(canvas, x, y, text, color=(0.12, 0.14, 0.18, 1.0)):
    """Fonte bitmap 3x5 mínima para rótulos -X / +X / ângulos em células sem depender de PIL."""
    FONT = {
        "0": ["111", "101", "101", "101", "111"],
        "1": ["010", "110", "010", "010", "111"],
        "2": ["111", "001", "111", "100", "111"],
        "4": ["101", "101", "111", "001", "001"],
        "5": ["111", "100", "111", "001", "111"],
        "7": ["111", "001", "010", "010", "010"],
        "8": ["111", "101", "111", "101", "111"],
        "9": ["111", "101", "111", "001", "111"],
        "+": ["000", "010", "111", "010", "000"],
        "-": ["000", "000", "111", "000", "000"],
        "X": ["101", "101", "010", "101", "101"],
        "F": ["111", "100", "110", "100", "100"],
        "R": ["110", "101", "110", "101", "101"],
        "B": ["110", "101", "110", "101", "110"],
        "L": ["100", "100", "100", "100", "111"],
        "C": ["111", "100", "100", "100", "111"],
        "E": ["111", "100", "110", "100", "111"],
        "P": ["111", "101", "111", "100", "100"],
        "I": ["111", "010", "010", "010", "111"],
        "D": ["110", "101", "101", "101", "110"],
        "S": ["111", "100", "111", "001", "111"],
        "A": ["010", "101", "111", "101", "101"],
        " ": ["000", "000", "000", "000", "000"],
    }
    cx = x
    for ch in text.upper():
        glyph = FONT.get(ch, FONT[" "])
        for gy, row in enumerate(glyph):
            for gx, bit in enumerate(row):
                if bit == "1" and 0 <= y + gy < canvas.shape[0] and 0 <= cx + gx < canvas.shape[1]:
                    canvas[y + gy, cx + gx] = color
        cx += 4


def build_gate_2_sheet(views_data, out_sheet_4x):
    """
    Prancha Gate 3D-2 em 4x:
      Linha 1: Âncora 2D + 6 vistas mold_cel em fundo claro + linhas de guia
      Linha 2: 6 vistas mold_cel em fundo escuro + rótulos -X / +X
      Linha 3: 6 vistas mold_part_id
      Linha 4: 6 silhuetas 100% pretas
    """
    cell_w, cell_h = RENDER_W, RENDER_H
    pad = 8
    cols = 7  # col 0 = âncora/legenda; cols 1..6 = 6 vistas
    rows = 4
    w = pad + cols * (cell_w + pad)
    h = pad + rows * (cell_h + pad) + 18
    sheet = np.ones((h, w, 4), dtype=np.float32)
    sheet[:, :, :3] = (0.88, 0.89, 0.91)
    sheet[:, :, 3] = 1.0

    # Alinha âncora 2D em célula (0, 0)
    a_raw = load_rgba_array(ANCHOR_PNG)
    a_cell = np.zeros((cell_h, cell_w, 4), dtype=np.float32)
    dx = int(round(cell_w / 2.0 - ANCHOR_BODY_CX))
    # Descobre linha da sola de 000_front para alinhar guias
    front_cel = views_data[0]["cel"]
    f_mask = front_cel[:, :, 3] > 0.5
    f_ys = np.where(f_mask[:, : cell_w // 2 + 22])[0]
    f_sole_y = int(f_ys.max()) if len(f_ys) > 0 else cell_h - 8
    dy = int(round(f_sole_y - ANCHOR_SOLE_Y))
    for y in range(a_raw.shape[0]):
        ty = y + dy
        if 0 <= ty < cell_h:
            for x in range(a_raw.shape[1]):
                tx = x + dx
                if 0 <= tx < cell_w:
                    a_cell[ty, tx] = a_raw[y, x]

    # Marcos de altura Y na célula para linhas de guia (sola, joelho, cintura, ombro, topo)
    a_ys = np.where(a_cell[:, :, 3] > 0.5)[0]
    top_y = int(a_ys.min()) if len(a_ys) else 8
    guide_ys = [top_y, top_y + 34, top_y + 74, top_y + 114, f_sole_y]

    def blit_cell(col, row, img_rgba, label_top="", axis_l="", axis_r=""):
        x0 = pad + col * (cell_w + pad)
        y0 = 18 + pad + row * (cell_h + pad)
        sheet[y0 : y0 + cell_h, x0 : x0 + cell_w] = img_rgba
        for gy in guide_ys:
            if 0 <= gy < cell_h:
                sheet[y0 + gy, x0 : x0 + cell_w : 2, :3] = (0.35, 0.65, 0.85)
        draw_rect_border(sheet, x0, y0, cell_w, cell_h)
        if label_top:
            draw_tiny_text(sheet, x0 + 4, y0 + 4, label_top, (0.95, 0.30, 0.25, 1.0))
        if axis_l:
            draw_tiny_text(sheet, x0 + 4, y0 + cell_h - 9, axis_l, (0.20, 0.55, 0.90, 1.0))
        if axis_r:
            draw_tiny_text(sheet, x0 + cell_w - 14, y0 + cell_h - 9, axis_r, (0.20, 0.55, 0.90, 1.0))

    # Coluna 0: âncora 2D claro, escuro e silhueta
    blit_cell(0, 0, composite_on_bg(a_cell, (0.93, 0.94, 0.96)), "REF 2D", "-X", "+X")
    blit_cell(0, 1, composite_on_bg(a_cell, (0.14, 0.16, 0.20)), "REF 2D")
    blit_cell(0, 2, composite_on_bg(a_cell, (0.76, 0.78, 0.82)), "PART ID")
    blit_cell(0, 3, make_silhouette(a_cell), "SIL 2D")

    for idx, vd in enumerate(views_data):
        col = idx + 1
        lbl = vd["label"]
        ax_l = vd["ax_l"]
        ax_r = vd["ax_r"]
        blit_cell(col, 0, composite_on_bg(vd["cel"], (0.93, 0.94, 0.96)), lbl, ax_l, ax_r)
        blit_cell(col, 1, composite_on_bg(vd["cel"], (0.14, 0.16, 0.20)), lbl)
        blit_cell(col, 2, composite_on_bg(vd["pid"], (0.85, 0.86, 0.89)), lbl)
        blit_cell(col, 3, make_silhouette(vd["cel"]), lbl)

    sheet_4x = np.repeat(np.repeat(sheet, 4, axis=0), 4, axis=1)
    save_rgba_array(out_sheet_4x, sheet_4x)


def main():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--gate", type=int, choices=[1, 2], default=1)
    args = parser.parse_args(argv)

    os.makedirs(RENDERS_DIR, exist_ok=True)
    reset_scene()
    configure_render()
    configure_lighting()
    configure_ortho_camera()
    root = build_knight(bpy.context.scene.collection)

    if args.gate == 1:
        root.rotation_euler = (0.0, 0.0, 0.0)
        set_pass_mode("cel")
        front_cel_path = os.path.join(RENDERS_DIR, "front_cel.png")
        render_to_file(front_cel_path)

        set_pass_mode("pid")
        front_pid_path = os.path.join(RENDERS_DIR, "front_part_id.png")
        render_to_file(front_pid_path)

        set_pass_mode("cel")
        bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)

        overlay_path = os.path.join(RENDERS_DIR, "front_overlay.png")
        compute_overlay_and_iou(ANCHOR_PNG, front_cel_path, overlay_path)
    else:
        # Gate 3D-2: 6 vistas (0, 90, 180, 270, +45, -45)
        # Convenção turnaround: rotacionar o modelo em +Z faz a câmera ver o lado direito (-X) em +90° (CCW visto de cima).
        # Verificação: ponto (-1, 0) rotacionado +90° em torno de Z vai para (0, -1), que fica de frente para a câmera em -Y!
        # Logo: 0°=FRONT, +90°=RIGHT (-X), +180°=BACK (+Y), +270°=LEFT (+X), +45°=FRONT-RIGHT, -45°=FRONT-LEFT.
        views = [
            ("000_front", 0.0, "0 FRONT", "-X", "+X"),
            ("090_right", 90.0, "90 R", "+Y", "-Y"),
            ("180_back", 180.0, "180 BACK", "+X", "-X"),
            ("270_left", 270.0, "270 L", "-Y", "+Y"),
            ("p45", 45.0, "+45 FR", "-X", "-Y"),
            ("m45", -45.0, "-45 FL", "-Y", "+X"),
        ]
        views_data = []
        for slug, deg, lbl, ax_l, ax_r in views:
            root.rotation_euler = (0.0, 0.0, math.radians(deg))
            set_pass_mode("cel")
            cel_path = os.path.join(RENDERS_DIR, f"{slug}_cel.png")
            render_to_file(cel_path)

            set_pass_mode("pid")
            pid_path = os.path.join(RENDERS_DIR, f"{slug}_part_id.png")
            render_to_file(pid_path)

            views_data.append({
                "slug": slug,
                "label": lbl,
                "ax_l": ax_l,
                "ax_r": ax_r,
                "cel": load_rgba_array(cel_path),
                "pid": load_rgba_array(pid_path),
            })

        root.rotation_euler = (0.0, 0.0, 0.0)
        set_pass_mode("cel")
        bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)

        sheet_path = os.path.join(RENDERS_DIR, "gate_3d_2_sheet_4x.png")
        build_gate_2_sheet(views_data, sheet_path)
        print(f"SAVED_SHEET={sheet_path}")

    sys.stdout.flush()
    os._exit(0)


if __name__ == "__main__":
    main()
