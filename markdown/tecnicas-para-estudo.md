# Manual de Identidade Visual e Criação de Sprites

Manual oficial de direção artística e produção de pixel art do **Dungeon for Fun**. Todo sprite, item, cenário ou tela criado por humanos ou por IA (Codex / Antigravity) deve obedecer às regras deste documento.

- Para movimento, timing e efeitos, siga o [Manual de Animação, Timing e VFX](animacao-vfx.md).
- Para referências externas comentadas, consulte [Referências](referencias-pinterest.md) e [Fichas](fichas.md).
- Para o estado da build atual, consulte [Diagnóstico da build](diagnostico-build-local.md).

---

## 1. DNA Visual do Dungeon for Fun

- **Alvo estético oficial:** o acabamento nítido da arte final do [Mago](personagem.md) e do [Cavaleiro](cavaleiro.md) define o padrão de todo o jogo.
- **Referências-base:** formas variadas e elenco vibrante sobre fundo limpo ([ficha 067](fichas.md#ficha-067)), famílias coerentes ([080](fichas.md#ficha-080)), expressividade marcante ([132](fichas.md#ficha-132)), armas e baús cheios de personalidade (*Terraria*), cor acolhedora (*Stardew Valley*) e carisma (*Undertale / Deltarune / Sol Cesto*).
- **Linguagem de forma e acabamento:**
  - Pixel art nítida, com planos duros de sombra/luz e massas grandes de cor agrupadas.
  - **Proibido:** estilo "ilustração de anime", micro-dobras finas que viram ruído em 1×, *anti-aliasing* borrado ou texturas que disputam atenção com a leitura da silhueta.
  - **Balanceamento de detalhe:** o acabamento é o mesmo em todo o jogo, mas a densidade de detalhe acompanha o tamanho real na tela — objetos pequenos comunicam por forma limpa e 2–3 tons; protagonistas, chefes e retratos carregam mais cortes e brilho seletivo.

---

## 2. Hierarquia de Contorno, Contraste e Separação do Chão

Em qualquer cena de combate, o jogador precisa localizar em uma fração de segundo: **1) Herói → 2) Ameaça e Aviso → 3) Arma/Item/Recompensa → 4) Chão/Cenário**.

| Camada | Regra de contorno (borda) | Regra de contraste e cor |
| :--- | :--- | :--- |
| **Protagonistas** | Contorno escuro bem marcado em volta de toda a silhueta e separando peças principais (chapéu, capa, elmo, espada). | Contraste máximo no rosto/olhos, detalhes-chave (cristal ciano, cinto ocre, tecido vermelho) e arma. Sempre o elemento mais "saltado" do chão. |
| **Inimigos** | Contorno também destacado do chão, porém distinto dos heróis (contorno colorido escuro ou variação de massa/tom por família). | Cores e silhuetas que anunciam função e perigo sem se confundir com os heróis nem desaparecer em piso claro/escuro. |
| **Armas, Itens & Coletáveis** | Contorno nítido e fechado em duas escalas (no chão e no ícone de UI). | Brilho ou cor de raridade/função concentrado na ponta, lâmina ou núcleo para leitura imediata em movimento. |
| **Cenário, Pisos & Props** | Contorno suave, seletivo (*sel-out*) ou sem contorno externo pesado no piso. | Contraste e saturação **menores que os dos atores**. Detalhe fino fica restrito a bordas, quinas e marcos; o chão aberto de luta permanece calmo. |

> **Teste obrigatório de separação:** coloque o asset novo sobre os pisos dos biomas (claro, escuro e noturno) e compare com o Mago e o Cavaleiro na câmera do jogo. Se o olho hesitar por um instante para separar o sprite do chão, reforce a borda do ator ou acalme o contraste do piso.

---

## 3. Escala, Câmera e Proporções do Elenco

- **Perspectiva oficial:** visão top-down **3/4 consistente** em todos os atores, estruturas e props (nunca misturar vistas "chapadas de cima" ou 2D puramente lateral no mesmo mapa).
- **Pivô e alinhamento:** âncora na base central dos pés (linha do chão alinhada). A dupla oficial ([Mago e Cavaleiro finais](../imagens/personagens/dupla/mago-e-cavaleiro-final.jpg)) define a altura padrão do jogador (~33–37 unidades no jogo).

| Categoria de tamanho | Referência de altura | Quem entra aqui |
| :--- | :--- | :--- |
| **Pequenos** | Abaixo das botas/joelhos dos heróis | Ratos, morcegos, slimes comuns e criaturas de enxame |
| **Médios** | Altura aproximada dos protagonistas | Esqueletos, Peixes, Espectros, Costureiros, Peregrino Oco, Carcereiro |
| **Grandes** | Acima do chapéu/elmo dos heróis | Golems, slimes gigantes futuros (com mecânicas próprias), mini-chefes e chefões |

- **Regra de progressão de escala:** sempre valide um inimigo novo em **preto sólido** (teste de silhueta pura) ao lado do Mago e do Cavaleiro na mesma linha de chão antes de colorir ou animar.

---

## 4. Regras de Produção na Grade de Pixels

1. **Silhueta primeiro:** bloqueie a forma inteira em cor chapada antes de colocar qualquer sombra interna. Se o personagem ou item não for reconhecível em preto sólido, redesenhe a pose ou o espaço negativo (vão entre braço, arma e tronco).
2. **Volume e *Hue-Shifting*:** use rampas de 3–5 tons por material. Ao escurecer, desloque o matiz para tons mais frios (roxo/azul); ao iluminar, desloque para tons mais quentes (amarelo/creme).
3. **Separação de materiais:**
   - **Metal** ([103](fichas.md#ficha-103), [138](fichas.md#ficha-138)): planos duros de sombra e reflexo especular estreito e frio.
   - **Tecido** ([109](fichas.md#ficha-109), [147](fichas.md#ficha-147)): dobras amplas que acompanham o caimento e o movimento.
   - **Gema / Magia** ([034](fichas.md#ficha-034), [077](fichas.md#ficha-077)): facetas limpas e brilho de emissão separado do reflexo do material.
4. **Grade e exportação:** nunca usar rotação automática não-ortogonal, redimensionamento fracionado nem filtros borrados (`bilinear`). Exportar sempre em `1×` com fundo transparente real (alpha verificado) e escalar apenas por múltiplos inteiros (*nearest-neighbor*).

---

## 5. Diretrizes por Tipo de Asset

### A. Personagens Jogáveis e Stylesheets
- Todo protagonista novo nasce primeiro como **Conceito Final** na linha de chão ao lado da dupla aprovada, garantindo contraste de personalidade e silhueta.
- Antes de animar, construir o **Stylesheet / Turnaround** oficial na pasta `imagens/personagens/<personagem>/stylesheet.png` com:
  1. Vistas de **frente, costas, perfil esquerdo e perfil direito** na mesma altura.
  2. Detalhamento de roupa, acessórios e arma separada.
  3. Tabela de paleta oficial (sombra → luz, com função de cada rampa).
- Padrão de referência: [Mago](personagem.md) e [Cavaleiro](cavaleiro.md).

### B. Inimigos e Famílias
- **Padrão oficial de vistas (v2):** **4 direções completas** (`Frente, Costas, Esquerda, Direita`) no runtime para todos os inimigos da repaginação final. Inimigos com silhueta lateralmente simétrica podem gerar 3 conceitos isolados (`FRONT`, `BACK`, `RIGHT`) e derivar/espelhar `LEFT` com revisão de iluminação; personagens e chefes assimétricos exigem geração individual das 4 vistas sem espelhamento cego.
- **Famílias coerentes ([080](fichas.md#ficha-080)):** variantes da mesma família compartilham estrutura/material base, mas qualquer mudança que altere a decisão do jogador precisa mudar **silhueta ou postura** — nunca depender apenas de troca de cor.
- **Leitura de ameaça:** a pose neutra já deve sugerir peso e papel (rápido e baixo, flutuante, tanque largo, conjurador de longo alcance).

### C. Armas, Itens e Ícones
- **Geometria acima da cor:** espada, machado, arco, cajado, grimório e baú precisam ser identificáveis pelo contorno mesmo em escala de ícone ([130](fichas.md#ficha-130), [150](fichas.md#ficha-150), [154](fichas.md#ficha-154), [155](fichas.md#ficha-155)).
- **Duas escalas:** todo coletável deve funcionar tanto como ícone limpo no HUD/Livro quanto sobre o piso da arena, com destaque claro para não sumir atrás de inimigos ou grama.

### D. Cenários, Pisos e Biomas
- **Direção única com vibes próprias:** todos os mapas seguem exatamente o acabamento da arte oficial do jogo (como a grama da dupla final), cada um com sua atmosfera e paleta:
  - **Prado / Grama** *(inicial)*, **Cemitério**, **Ruínas**, **Jungle**, **Caverna**, **Deserto** *(veja [Mundo](mundo.md))*.
- **Regra do piso calmo:** variações de verde, terra ou pedra em manchas amplas, evitando excesso de contraste no meio da arena ([ficha 140](fichas.md#ficha-140) — evitar "verde demais" ou ruído repetitivo).
- **Tileset sem emendas:** travar as bordas primeiro e testar qualquer tile de chão em grade **3 × 3** antes de aprovar. Props, flores ([156](fichas.md#ficha-156)) e marcos ([001](fichas.md#ficha-001)) concentram detalhe perto de bordas e obstáculos.

### E. Interface, Menus, HUD e Retratos
- **Continuidade com o mundo:** tipografia, molduras, ícones e botões devem parecer parte do mesmo universo das arenas ([020](fichas.md#ficha-020), [071](fichas.md#ficha-071)).
- **Retratos de diálogo:** quando usados, manter os traços exatos do sprite de campo dentro de uma moldura comum estilo selo ([153](fichas.md#ficha-153)).
- **HUD limpo:** reservar dourado/cores quentes para progressão, parry e recompensas; manter avisos de perigo legíveis sem depender de paredes de texto.

---

## 6. Lições Aprendidas e Anti-Padrões (`_arquivo/`)

Os experimentos arquivados em [_arquivo/README.md](../_arquivo/README.md) consolidam erros que **não podem ser repetidos**:
1. **Nunca animar apenas rotacionando/esticando recortes prontos** (`estudo-mago-poses-v3`, `estudo-mago-aprovado-v2`).
2. **Nunca iniciar spritesheet de 4 direções antes de aprovar conceito + escala na linha de chão** (`estudo-dupla-v1`).
3. **Nunca fugir da perspectiva 3/4 padrão** (`estudo-mago-topdown-v4`).
4. **Nunca misturar scripts, `.patch` ou `.zip` dentro de `imagens/`** — arte limpa fica em `imagens/`; código de geração fica em `scripts/`.
5. **Nunca aprovar um asset sem olhar em 1× sobre o chão real e com ciclo dia/noite ativo.**
6. **Pipeline Blindado Obrigatório de Personagens e Sprites (`regras anti-deformação`, anti-*context rot* e anti-viés):**
   - **Proibido escrever grids ASCII grandes (`> ~20×20 px`) para inventar corpos, capas, braços ou botas de memória**, proibido chamar `look op="ascii"` em regiões grandes (só em caixas cirúrgicas `<= 16×16 px`), e proibido montar perfis `150+ px` costurando peças incompatíveis de `FRONT`/`BACK` (ex.: poncho largo traseiro em perfil ou botas clonadas).
   - **Gate 0 — Ficha de Lateralidade e Contrato Métrico (antes de gerar qualquer imagem ou abrir o Aseprite):** preencher no `.md` do personagem a tabela travada por vista (`FRONT`, `BACK`, `LEFT`, `RIGHT`) definindo `Esquerda/Direita Anatômica`, onde aparece a peça assimétrica (poncho, ombreira, dobra do chapéu/elmo, fivela), onde fica a arma nos perfis para **nunca sumir**, canvas fixo (`100×172` / margem lateral para cajado no Mago; `150×178` Cavaleiro), linhas `y` travadas da camada `guides` e paleta hex oficial fechada.
   - **Gate 1 — Conceito por Vista Isolada (`image-generator`):**
     - **Proibido** gerar prancha 4-em-1 como entrada direta de produção, usar fundo escuro/preto, usar chroma-key neon com halo ou incluir sombra projetada no chão.
     - Sempre gerar e aprovar **`FRONT` âncora primeiro** em pose ortográfica neutra sobre **fundo cinza médio sólido (`#7A7F8A`)**, sem texto nem linhas no desenho; depois derivar **`BACK`, `RIGHT`, `LEFT` uma vista por chamada**, condicionada no `FRONT` aprovado.
     - Nos perfis, exigir **2 pernas claramente separadas** com cor sombreada real na perna distante (nunca bloco `#000000` chapado) e **arma inteira visível** mesmo quando estiver no braço distante.
     - `stylesheet-conceito.png` (Versão A antiga) tem defeitos conhecidos de assimetria/pernas e serve apenas como referência secundária com overrides explícitos do Gate 0.
   - **Gate 2 — Conversão `1×` Travada e Polimento Modular no Aseprite:**
     - **Proibido** rodar `cutout --trim` + `fit-canvas --contain` individual por vista (encolhe `FRONT` diferente dos perfis e desloca o chão). Converter todas as vistas aprovadas na **mesma escala global ancorada na sola (`gravity south`)** e na **paleta indexada fechada** (`paletteLock: true`, sem alfa parcial).
     - Produzir **1 personagem por conversa limpa** e **1 vista por vez** (`FRONT` → `BACK` → `RIGHT` → `LEFT`), sempre no mesmo canvas e camada `guides` travada; usar `blit` apenas em peças realmente compatíveis (ex.: chapéu, cristal) e polimento cirúrgico em caixas `<= 16×16 px`.
     - Preferir modo `live` se o usuário estiver com o Aseprite aberto; em `headless`, salvar `.aseprite` e `.png` em pasta experimental a cada vista aprovada.
   - **Gate 3 — Protocolo de Revisão Fria Anti-Viés (antes de entregar ao usuário):**
     - Nunca confiar só no `validate` (que não enxerga anatomia) nem aprovar olhando `1×` após editar.
     - O subagente revisor `research` (contexto zerado, somente leitura, sem ler o repo) recebe **sempre um PNG composto `4×`** contendo lado a lado: `FRONT` âncora + vista em revisão em fundo claro + vista em fundo escuro + **silhueta 100% preta** + linhas horizontais das `guides`.
     - **Prompt neutro/adversarial obrigatório** (proibido escrever *"corrigi X, confirme"*). Checklist binário `C1..C5`: altura/chão (`C1`), lateralidade sem duplicação (`C2`), arma íntegra (`C3`), 2 pernas separadas na silhueta (`C4`) e limpeza técnica sem mixels/órfãos (`C5`). **1 `FAIL` = reprovado**; após 2 falhas na mesma vista, parar e escalar ao usuário.
   - **Gate 4 — Montagem da `stylesheet.png` e Rig Modular de Animação:**
     - Só montar `imagens/personagens/<personagem>/stylesheet.png` + `.aseprite` após o usuário aprovar as 4 vistas em `4×`.
     - Para animar (`idle`, `walk`, `cast`), **proibido** gerar quadros no `image-generator` (derrete e destrói o pivô) ou usar rotação não-ortogonal. Decompor a vista aprovada em camadas por parte (`head_eyes`, `hat_crown`, `hat_tip`, `torso_belt`, `poncho_flap`, `arm_back`, `arm_front`, `staff/weapon`, `leg_back`, `leg_front`) num canvas de runtime com folga de swing (ex.: `120×124`), animando keyframes reduzidos com `frameDurations`, `3` ângulos pré-desenhados da arma e validação por `look op="onion"`, `look op="filmstrip"` e `validate`.
7. **Rota Opcional de Molde 3D Ortográfico (`Blender 4.5 LTS` + `Aseprite MCP` — skill `d4f-3d-mold-to-pixel`):**
   - Indicada para personagens rígidos/assimétricos ou com armas longas (como o **Cavaleiro** e futuros humanoides), **sempre como molde descartável de volume, pose, câmera e lateralidade** — nunca como arte final direta do 3D.
   - Regras de blindagem resumidas (procedimento completo em `.agents/skills/d4f-3d-mold-to-pixel/SKILL.md`):
     1. **Eixo e escala fixos (`Gate 3D-0`):** frente `-Y`, topo `+Z`, chão `Z=0`, direito anatômico `-X`, esquerdo anatômico `+X`; usar o canvas da ficha (ex. `115×176` alinhado a `base-recortada.png`) e nunca o tamanho do runtime.
     2. **Modelagem `bmesh` facetada + Camera-Match (`Gate 3D-1`):** usar `Flat Shading` (nunca *Subsurf* mole nem cubos crus genéricos), câmera ortográfica com `Filter Size = 0.01`, alfa real e zero sombra no chão. Gerar `front_overlay.png` (âncora 2D em ciano vs. 3D em magenta alinhados na sola) e exigir **IoU global `>= 0.78`** via `read_file` antes de girar (máx. **2 ajustes** de geometria; se falhar, abortar e voltar ao fluxo 2D).
     3. **Folha diagnóstica 6 vistas em 2 passes (`Gate 3D-2`):** renderizar `0°`, `90°`, `180°`, `270°`, `+45°` e `-45°` em `mold_cel` (luz dura em degraus) e `mold_part_id` (cores chapadas por peça para provar separação de pernas e arma); aprovar com o usuário marcando o que atrás/perfil é hipótese.
     4. **Transferência isolada no Aseprite (`Gate 3D-3`):** importar o molde **somente** na camada bloqueada `ref_3d_mold` (opacidade baixa) e pintar `1×` na camada `art` com `paletteLock: true` (ou gerar conceito 2D via `codex_exec` condicionado no `mold_cel` antes de travar no Aseprite); remover `ref_3d_mold` antes de exportar e validar no Gate 3 (`4×`, `C1..C5`).

---

## 7. Checklist Rápido de Aprovação (Humano e IA)

- [ ] A silhueta é reconhecível em preto sólido no tamanho real do jogo?
- [ ] A escala respeita a tabela (Pequeno / Médio / Grande) ao lado do Mago e do Cavaleiro?
- [ ] O contorno destaca o ator/item do chão sem competir com os protagonistas?
- [ ] O cenário/piso tem menos contraste que personagens, inimigos e projéteis?
- [ ] A paleta usa massas limpas com *hue-shifting* e sem ruído de anime?
- [ ] Em turnarounds (4 direções), mão da arma, assimetrias do traje, volume do tronco/pernas e detalhes de botas/luvas permanecem 100% coerentes ao girar o personagem?
- [ ] Fundo transparente verificado (sem falso xadrez ou bordas sujas) e exportado em `1×`?
- [ ] Para novos personagens, o `conceito-final.png`, paleta e espaço do `stylesheet.png` foram atualizados no site?
