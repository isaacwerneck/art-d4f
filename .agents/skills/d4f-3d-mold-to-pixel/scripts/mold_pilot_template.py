"""
D4F · Template de Molde 3D Ortográfico (Blender 4.5 LTS headless `bpy`).
Convenção travada:
  - Frente: -Y (câmera em -Y olhando para +Y)
  - Topo: +Z | Chão/Sola: Z = 0
  - Direito anatômico: -X (esquerda da tela no FRONT)
  - Esquerdo anatômico: +X (direita da tela no FRONT)
"""

import math
import os
import sys
import bpy
import bmesh
import numpy as np
from mathutils import Vector


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_flat_shaded(obj):
    for poly in obj.data.polygons:
        poly.use_smooth = False


def create_bmesh_object(name, build_fn, collection):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    build_fn(bm)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    collection.objects.link(obj)
    make_flat_shaded(obj)
    return obj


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
    ramp.color_ramp.elements[1].position = 0.35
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


def configure_ortho_camera(name, target_z, ortho_scale, distance=6.0, pitch_deg=10.0):
    cam_data = bpy.data.cameras.new(name)
    cam_data.type = "ORTHO"
    cam_data.ortho_scale = ortho_scale
    cam_data.clip_start = 0.1
    cam_data.clip_end = 50.0
    cam_obj = bpy.data.objects.new(name, cam_data)
    bpy.context.scene.collection.objects.link(cam_obj)

    pitch = math.radians(pitch_deg)
    cam_obj.location = Vector((0.0, -distance * math.cos(pitch), target_z + distance * math.sin(pitch)))
    direction = Vector((0.0, 0.0, target_z)) - cam_obj.location
    cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = cam_obj
    return cam_obj


def configure_render(width, height, engine="BLENDER_EEVEE_NEXT"):
    scene = bpy.context.scene
    scene.render.engine = engine
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = True
    scene.render.filter_size = 0.01
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    if engine == "CYCLES":
        scene.cycles.device = "CPU"
        scene.cycles.samples = 8
        scene.cycles.use_denoising = False
    elif hasattr(scene, "eevee"):
        scene.eevee.taa_render_samples = 1


def load_rgba_array(png_path):
    img = bpy.data.images.load(png_path, check_existing=False)
    w, h = img.size
    arr = np.array(img.pixels[:], dtype=np.float32).reshape((h, w, 4))
    arr = np.flipud(arr)  # Blender pixels start bottom-left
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
    """Alinha pela sola (Z=0 / fundo alfa) na mesma altura e gera overlay ciano/magenta + IoU."""
    a = load_rgba_array(anchor_png)
    r = load_rgba_array(render_png)
    ah, aw, _ = a.shape
    rh, rw, _ = r.shape
    w, h = max(aw, rw), max(ah, rh)

    def pad_bottom_center(src):
        sh, sw, _ = src.shape
        out = np.zeros((h, w, 4), dtype=np.float32)
        mask = src[:, :, 3] > 0.5
        ys, xs = np.where(mask)
        if len(ys) == 0:
            return out
        max_y = int(ys.max())
        cx = int(round((xs.min() + xs.max()) / 2.0))
        dst_cx = w // 2
        dst_bottom = h - 4
        dy = dst_bottom - max_y
        dx = dst_cx - cx
        for y in range(sh):
            ty = y + dy
            if 0 <= ty < h:
                for x in range(sw):
                    tx = x + dx
                    if 0 <= tx < w:
                        out[ty, tx] = src[y, x]
        return out

    a_pad = pad_bottom_center(a)
    r_pad = pad_bottom_center(r)
    am = a_pad[:, :, 3] > 0.5
    rm = r_pad[:, :, 3] > 0.5
    inter = np.logical_and(am, rm).sum()
    union = np.logical_or(am, rm).sum()
    iou = float(inter) / float(union) if union > 0 else 0.0

    # Neutral bg #E6E8EC, anchor=cyan, render=magenta
    ov = np.zeros((h, w, 4), dtype=np.float32)
    ov[:, :, :3] = (0.90, 0.91, 0.93)
    ov[:, :, 3] = 1.0
    only_a = np.logical_and(am, ~rm)
    only_r = np.logical_and(~am, rm)
    both = np.logical_and(am, rm)
    ov[only_a, :3] = (0.0, 0.80, 0.90)
    ov[only_r, :3] = (0.90, 0.15, 0.75)
    ov[both, :3] = (0.32, 0.28, 0.42)

    save_rgba_array(out_overlay_png, ov)
    print(f"GLOBAL_IOU={iou:.4f} (inter={inter}, union={union})")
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
