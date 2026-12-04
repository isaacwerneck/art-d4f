---
name: d4f-3d-mold-to-pixel
description: "Builds an orthographic 3D volume mold in headless Blender 4.5 LTS (`bpy`) calibrated against an approved 2D FRONT anchor (camera-match overlay + IoU >= 0.78), renders 6 diagnostic views (`mold_cel` + `mold_part_id`) without anti-aliasing blur, and transfers them safely to Aseprite MCP as a locked guide layer (`ref_3d_mold`) for 1x pixel art."
---

# D4F · Molde 3D Ortográfico → Pixel Art (`Blender 4.5 LTS` + `Aseprite MCP`)

Use esta skill para construir e validar um **molde 3D de volume, pose e lateralidade** em Blender headless (`bpy`), garantindo que a IA "enxergue" o resultado via sobreposição pixel-a-pixel (`front_overlay.png` + IoU) e que o 3D funcione **exclusivamente como guia descartável** para a pixel art `1×` no Aseprite.

---

## Regra de Ouro

> O render 3D **nunca** é a arte final nem substitui o acabamento em `1×`. Ele existe para travar altura, câmera, separação das 2 pernas, profundidade dorsal, posição da arma e assimetrias nos 4 ângulos.

---

## Gate 3D-0 — Pré-voo de Ambiente e Contrato

1. **Verificar executável e Python embutido do Blender 4.5 LTS** (parar se falhar; nunca simular):
   ```powershell
   $blender = 'C:\Program Files\Blender Foundation\Blender 4.5\blender.exe'
   & $blender --version
   & $blender --background --factory-startup --disable-autoexec --python-exit-code 1 --python-expr "import bpy, numpy; print(bpy.app.version_string, numpy.__version__)"
   ```
2. **Isolamento:** salvar `.py`, `.blend`, renders e folhas diagnósticas apenas em `_arquivo/<personagem>_3d_pilot/`. Não tocar em `imagens/personagens/`, `markdown/` (exceto notas aprovadas) ou `../dungeon4fun/`.
3. **Convenção fixa de eixos no `.blend` e script:**
   - Frente do personagem: **`-Y`** (câmera frontal olhando de `-Y` para `+Y`)
   - Topo: **`+Z`**, Chão/sola: **`Z = 0`**
   - **Direito anatômico:** **`-X`** (lado esquerdo da tela na vista `FRONT`)
   - **Esquerdo anatômico:** **`+X`** (lado direito da tela na vista `FRONT`)
   - Rotação de turnaround ao redor da origem `(0,0,0)`: `0° (FRONT)`, `90° (RIGHT)`, `180° (BACK)`, `270° (LEFT)`, `+45°`, `-45°`.
4. **Distinção de escala:** usar o canvas da *stylesheet* (ex.: `115×176` alinhado a `base-recortada.png` `113×175` no Cavaleiro) como referência do piloto — **nunca** forçar o tamanho lógico/atlas de jogo (`320×240` / `64×48`) como molde da ficha.

---

## Gate 3D-1 — Modelagem Facetada + Camera-Match (`FRONT`) + IoU

1. **Geometria `bmesh` facetada (zero "boneco de Playmobil"):**
   - Usar **`Flat Shading`** em todas as malhas (nunca *Smooth Shading* / *Subsurf* mole).
   - Construir peças-chave por perfis/seções em `bmesh` (elmo facetado com crista curva, peitoral em diamante com espessura dorsal real, ombreiras assimétricas distintas em `-X` e `+X`, membros prismáticos afilados, arma construída no vetor `hilt_pos → blade_tip_pos` travado às mãos sem atravessar a coxa).
2. **Render sem borrão:**
   - Câmera **Ortográfica** com `pitch` calibrado contra a âncora 2D frontal.
   - `Film → Transparent = True`, `Filter Size = 0.01` (Cycles CPU ou Workbench/EEVEE sem AA suave), zero sombra projetada no chão.
3. **Como a IA "enxerga" (`front_overlay.png` + IoU):**
   - Alinhar a âncora 2D (`base-recortada.png`) e o render `FRONT` 3D pela sola (`Z = 0`) na mesma altura em pixels.
   - Gerar `front_overlay.png`: âncora 2D em **ciano** (`50%`) + silhueta 3D em **magenta** (`50%`) sobre fundo neutro.
   - Calcular **IoU (Intersection over Union)** global e por 4 faixas verticais (`elmo`, `ombros/peito`, `quadril/mãos/arma`, `pernas/botas`).
   - **Obrigatoriedade:** abrir `front_overlay.png` com `read_file`. Só avançar para girar o modelo se **IoU global `>= 0.78`** e sem desvio grosseiro de eixo/arma/ombro.
   - **Kill Switch:** máximo de **2 iterações de ajuste geométrico** após a primeira prévia; se continuar descaracterizado ou abaixo do IoU, parar e abortar o caminho 3D.

---

## Gate 3D-2 — Folha Volumétrica 6 Vistas + 2 Passes (`mold_cel` e `mold_part_id`)

1. Renderizar `0° (FRONT)`, `90° (RIGHT)`, `180° (BACK)`, `270° (LEFT)` e as intermediárias **`+45°` e `-45°`** (que expõem braço flutuando ou arma entrando na perna).
2. Exportar 2 passes por vista:
   - **`mold_cel`:** 1 luz direcional dura topo-esquerda frontal + sombra plana em degraus constantes (leitura de volume sem parecer arte final).
   - **`mold_part_id`:** cores chapadas distintas por parte anatômica (elmo, gola, peito, ombreira R `-X`, ombreira L `+X`, pano/fivela `-X`, braço R, braço L, arma, perna R, perna L) para garantir oclusão e separação das 2 pernas nos perfis.
3. Montar folha diagnóstica em `4×` com: âncora 2D, 4 vistas em fundo claro e escuro, vistas `±45°`, `mold_part_id`, silhueta 100% preta, guias horizontais e rótulos externos `-X`/`+X`.
4. Abrir a folha via `read_file`, listar explicitamente o que nas costas/perfis é **hipótese construtiva** (não visível na frente aprovada) e **parar para aprovação visual do usuário** antes de animar ou ir ao Aseprite.

---

## Gate 3D-3 — Transferência Segura para Pixel Art (`Aseprite MCP`)

1. Criar `.aseprite` `1×` indexado na paleta oficial fechada do personagem (`paletteLock: true`) com camada `guides` travada.
2. Importar o render do molde (`mold_cel`/`mold_part_id`) **exclusivamente** na camada bloqueada `ref_3d_mold` (opacidade `90–120`). **Proibido** achatar ou copiar pixels crus do render 3D como sprite final.
3. Pintar `1×` por vista (`FRONT` → `BACK` → `RIGHT` → `LEFT`) na camada `art` usando `conceito-final.png` / `base-recortada.png` como referência de material, *hue-shifting* e contorno. *(Se o molde 3D for duro demais para guiar tecido/metal, pode-se gerar um conceito intermediário via `codex_exec` condicionado no `mold_cel` sobre `#7A7F8A` antes de travar no Aseprite — mantendo 100% a pose do 3D).*
4. Ocultar/remover `ref_3d_mold` antes do `export`, validar com `validate` e submeter ao **Gate 3 (Revisor Frio Anti-Viés `4×`, checklist `C1..C5`)** de `markdown/tecnicas-para-estudo.md`.

---

## Template Base

Use [mold_pilot_template.py](scripts/mold_pilot_template.py) como ponto de partida parametrizado para eixos, câmera ortográfica, `Filter Size = 0.01`, passe `mold_cel` + `mold_part_id`, cálculo de IoU e geração de `front_overlay.png`.
