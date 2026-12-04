# Mago

Primeiro protagonista jogável do Dungeon for Fun. **Mago** é o nome provisório.

## Identidade e papel no mundo

- **Personalidade:** divertido, tranquilo e curioso; visual pouco intimidador que contrasta com grande poder mágico (referências de atitude: Luffy e Naruto).
- **História:** saiu de seu vilarejo de magos rumo à Cidade dos Aventureiros para buscar companheiros e explorar dungeons por diversão. Veja [História](historia.md#o-mago-e-a-primeira-missao).
- **Em aberto:** definir o nome definitivo.

## Conceito visual aprovado

![Conceito final aprovado do Mago](../imagens/personagens/mago/conceito-final.png)

- **Silhueta:** corpo esguio, chapéu pontudo alto e torto, poncho assimétrico sobre veste com corda na cintura e botas marrons.
- **Rosto e contraste:** rosto totalmente na sombra sob a aba do chapéu, destacando apenas os olhos claros e a pedra ciano do cajado curto.
- **Escala na dupla:** com os pés na mesma linha de chão, o topo do chapéu alinha-se ao topo do elmo do [Cavaleiro](cavaleiro.md). [Comparar dupla final](../imagens/personagens/dupla/mago-e-cavaleiro-final.jpg) · [Referência 067](fichas.md#ficha-067) · [Referência 132](fichas.md#ficha-132)

## Stylesheet e paleta

[[stylesheet mago Preparado para reconstrução completa via Molde 3D Ortográfico → Pixel Art (`d4f-3d-mold-to-pixel`) em novo chat · Turnaround em 4 ângulos, cajado com cristal ciano, poncho assimétrico, chapéu torto e paleta oficial de 24 cores]]

**Direção definida — Releitura crítica e travamento de assimetrias:**

- **Preservar:** chapéu pontudo torto com faixa ciano diagonal, rosto em sombra absoluta com olhos amarelo-quente, túnica ameixa aberta em pontas, cinto de corda ocre com nó central e botas de couro marrons com punho dobrado.
- **Assimetrias travadas nos 4 ângulos:** a aba do poncho com debrum ciano cai **exclusivamente sobre o ombro esquerdo anatômico** (liberando o braço direito para conjuração); a copa do chapéu dobra para o **lado esquerdo anatômico**; o **cajado curto em forquilha** com cristal ciano fica na **mão direita** (com encaixe de punho limpo para a variante sem arma).
- **Leitura no escuro, costas e perfis:** manter contraste de valor entre a perna da frente (`#2F364A`/`#41485D`) e a de trás (`#181C29`) nos perfis, faixa ciano contínua atrás da copa e barra partida da túnica deixando ver as duas botas na vista de costas.

**Contrato Métrico e Ficha de Lateralidade (Gate 0 — `100×172 px`):**

| Vista | Direção do olhar / olho | Ponta do chapéu | Aba do poncho (debrum ciano) | Mão direita (cajado em forquilha) | Cinto e nó | Pernas e botas |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`FRONT`** | 2 olhos amarelo-quente no centro da sombra | Dobra para a direita da tela (esq. anat.) | Cai só sobre o ombro direito da tela (esq. anat.) | Braço esquerdo da tela (dir. anat.) segura cajado vertical | Nó central + 2 pontas pendentes | 2 pernas afastadas, solas na linha `y=163` |
| **`BACK`** | Sem olhos (nuca em sombra sob a aba) | Dobra para a esquerda da tela (esq. anat.) | Cai só sobre o ombro esquerdo da tela (esq. anat.) | Braço direito da tela (dir. anat.) segura cajado vertical | Faixa contínua sem fivela/nó atrás | Barra partida mostrando 2 pernas e 2 botas (`y=163`) |
| **`RIGHT`** | Olha p/ direita; 1 olho visível sob a aba | Varre para trás (esquerda da tela) | **Lado próximo:** cobre o ombro esq. voltado p/ câmera; braço esq. pende ao lado | **Braço distante** avança à frente do tronco mantendo cajado e cristal inteiros visíveis | Faixa + nó pequeno na borda frontal (direita) | 2 pernas em passo leve: próxima (`#2F364A`/`#41485D`) e distante (`#181C29`/`#222837`), 2 botas apontando p/ direita (`y=163`) |
| **`LEFT`** | Olha p/ esquerda; 1 olho visível sob a aba | Varre para trás (direita da tela) | **Lado distante:** só gola e borda ciano discreta atrás do ombro/nuca, **sem** poncho cobrindo o ombro direito próximo | **Braço próximo** avança à frente (esquerda) segurando cajado inteiro com cristal | Faixa + nó pequeno na borda frontal (esquerda) | 2 pernas em passo leve: próxima (`#2F364A`/`#41485D`) e distante (`#181C29`/`#222837`), 2 botas apontando p/ esquerda (`y=163`) |

- **Linhas travadas (`guides`):** topo do chapéu `y=7`, olhos `y=48`, ombro/gola `y=54`, cinto `y=82`, barra da túnica `y=128`, sola das botas `y=163`.
- **Pré-contrato preparado para o pipeline 3D (`d4f-3d-mold-to-pixel`):**
  - **Âncora `FRONT`:** [conceito-final.png](../imagens/personagens/mago/conceito-final.png) (`400 × 682 px`, escala `4×` equivalente a `100 × 170 px`; figura útil do topo `y=27` à sola `y=648..651` ≈ `156–157 px` em `1×`, com sombra projetada no chão em `y=652..656` a remover no *camera-match*). Referência `1×` complementar em `_arquivo/mago_wip/mago-front-1x.png`.
  - **Pasta experimental isolada:** `_arquivo/mago_3d_piloto/` (`cavaleiro_3d_piloto` validado como modelo de referência).
  - **Mapeamento 3D travado (`1.00 BU = 100 px`, sola `Z = 0.00`, frente `-Y`):** ponta dobrada do chapéu, aba do poncho com debrum ciano e contorno do rosto na direção **`+X`** (esquerdo anatômico); braço livre + cajado em forquilha com cristal ciano na direção **`-X`** (direito anatômico); túnica cônica aberta em pontas frontais/traseiras deixando as duas botas visíveis em `BACK` e separadas por valor (`#2F364A`/`#41485D` vs `#181C29`) nos perfis `90°` e `270°`.
  - **Largura recomendada do canvas de turnaround:** considerar margem lateral (ex. `116 × 174` ou `120 × 174 px`) para que a copa dobrada do chapéu (`+X`) e o cajado (`-X`) nunca encostem na borda em nenhuma das 6 vistas (`0°`, `90°`, `180°`, `270°`, `+45°`, `-45°`).

| Função no sprite | Paleta aprovada (sombra → luz) |
| :--- | :--- |
| Contorno, tecido ameixa e rosto em sombra | `#19151B`, `#251824`, `#322032`, `#452437`, `#592A43`, `#71344F`, `#833F60` |
| Calças e punhos azul-escuros | `#181C29`, `#222837`, `#2F364A`, `#41485D` |
| Couro, mão e madeira do cajado | `#2C211F`, `#44322D`, `#604639`, `#775843` |
| Cinto e olhos | `#714326`, `#B78339`, `#E2B957`, `#F2D38B` |
| Faixa do chapéu, borda e cristal | `#124453`, `#157487`, `#2598AA`, `#5CBACA`, `#A2E4DE` |

## Combate e ataque básico

- **No código local (offline):** selecionável no menu **Characters** (`player.characterId`), com ataque básico próprio em **Espaço** (um toque por disparo; segurar não repete).
- **Cajado e luz azul:** evento `cast.events.release` no tick **42**; amostra a posição do cursor na soltura e lança um projétil reto a partir da pedra do cajado.
- **Valores provisórios da run inicial:** dano **2**, velocidade **3,4** unidades/tick, duração **40** ticks (alcance ~136 unidades) e recarga de **90** ticks. Melhorias gerais de projétil, *Dexterity* e *Last Stand* afetam o básico; armas extras vêm das cartas e do Legado.
- **Módulos no jogo:** `gameplay/characters.js`, `gameplay/basicAttack.js`, `entities/player.js` e `gameplay/combatMotion.js`.

## Spritesheet e animações

- **Atlas no jogo:** `tattermage-quatro-direcoes.json` (`132` quadros, `12` tags, célula `120 × 124 px`, folha `1440 × 1364 px`, pivô `(60, 116)`, desenhado em `36 × 37` unidades no jogo).
- **Ações:** `idle` (8 quadros), `walk` (12 quadros) e `cast` (13 quadros) nas quatro direções (`down`, `left`, `up`, `right`).

| Ação | Prévia nas 4 direções |
| :--- | :--- |
| Repouso | [Repouso nas quatro direções](../imagens/personagens/mago/repouso-quatro-direcoes.gif) |
| Caminhada | [Caminhada nas quatro direções](../imagens/personagens/mago/caminhada-quatro-direcoes.gif) |
| Conjuração | [Ataque nas quatro direções](../imagens/personagens/mago/ataque-quatro-direcoes.gif) |
| Grade completa | [Quatro vistas juntas](../imagens/personagens/mago/quatro-direcoes.gif) |

[Fonte Aseprite](../imagens/personagens/mago/mago-quatro-direcoes.aseprite) · [Spritesheet PNG](../imagens/personagens/mago/mago-quatro-direcoes.png) · [Manifesto JSON](../imagens/personagens/mago/mago-quatro-direcoes.json)

## Em aberto

- **Executar pipeline completo de Molde 3D Ortográfico → Pixel Art (`d4f-3d-mold-to-pixel`) em `_arquivo/mago_3d_piloto/`:** validar `Gate 3D-0 → Gate 3D-1` (`IoU >= 0.78` contra `conceito-final.png` / `mago-front-1x.png`) → `Gate 3D-2` (6 vistas `mold_cel` + `mold_part_id`) → `Gate 3D-3` (`ref_3d_mold` no Aseprite MCP + `codex-bridge` na paleta oficial de 24 cores) → `Gate 3` (`4×`) → `Gate 4` (`imagens/personagens/mago/stylesheet.png` + `.aseprite`).
- Revisar as vistas laterais e de costas de `mago-quatro-direcoes.aseprite` após fechar o Stylesheet aprovado, mantendo o poncho assimétrico e o nó do cinto consistentes.
- Avaliar em playtest a leitura das 4 direções e dos novos tempos de disparo no meio de ondas densas.
- Definir feedback sonoro específico de conjuração e acerto. Veja [Áudio](audio.md).
