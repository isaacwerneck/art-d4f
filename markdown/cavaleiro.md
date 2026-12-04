# Cavaleiro

Segundo protagonista jogável do Dungeon for Fun, parceiro de elenco do [Mago](personagem.md).

## Identidade e papel no mundo

- **Personalidade:** discreto, sério e sombrio, formando contraste direto de atitude com a leveza do Mago (referências: Sasuke/Naruto e Zoro/Luffy).
- **Desbloqueio planejado:** atualmente liberado de forma provisória no menu offline; no fluxo definitivo, será desbloqueado por meta em **Conquistas** e adquirido com ecos. Veja [Progressão](progressao.md#personagens-e-conquistas).
- **Em aberto:** definir sua origem e como conhece o Mago na [História](historia.md).

## Conceito visual aprovado

![Conceito final aprovado do Cavaleiro](../imagens/personagens/cavaleiro/conceito-final.png)

- **Silhueta:** corpo esguio e vertical, pernas longas, elmo facetado com crista alta e visor em fenda estreita, ombreiras assimétricas (uma apontada para cima, outra para fora) e *greatsword* longa em diagonal.
- **Acabamento:** aço azulado escuro com planos de reflexo bem separados, tecido vermelho-tijolo na gola, cintura e empunhadura, e guarda curva em latão envelhecido.
- **Escala na dupla:** pés na mesma linha de chão do Mago, com a crista do elmo alinhada ao topo do chapéu. [Comparar dupla final](../imagens/personagens/dupla/mago-e-cavaleiro-final.jpg) · [Referência 032](fichas.md#ficha-032) · [Referência 130](fichas.md#ficha-130) · [Referência 157](fichas.md#ficha-157)

## Stylesheet e paleta

[[stylesheet cavaleiro Versão B em pixel art 1× aprovada no Gate 3 (4×) e montada via Molde 3D Ortográfico + Aseprite MCP (150×178 por vista, paleta oficial de 16 cores) · Turnaround em 4 ângulos (frente, costas, perfil esquerdo e perfil direito), greatsword, elmo, ombreiras assimétricas e paleta oficial]]

**Direção definida — Releitura crítica e travamento de assimetrias:**

- **Preservar:** proporção esguia e vertical (`165 px` de altura útil), elmo fechado facetado com visor em "T" estreito e crista curva para trás, peitoral em diamante, lenço vermelho-tijolo, guarda curva em latão envelhecido com ricasso alado e alinhamento de pés na mesma linha de chão do [Mago](personagem.md).
- **Assimetrias travadas nos 4 ângulos:** **ombreira direita anatômica** (`-X`) com esporão vertical para cima; **ombreira esquerda anatômica** (`+X`) em placa horizontal para fora; **pano rasgado vermelho e fivela quadrada dourada** presos **exclusivamente no quadril direito anatômico** (`-X`, visíveis na frente, costas e perfil direito; ausentes no perfil esquerdo).
- **Contrato métrico e produção aprovada (Gate 3D-0 → Gate 4):**
  - **Canvas por vista (`1×`):** `150 × 178 px` (eixo central do corpo `x=75`, sola `y=174`, topo da crista `y=10`, altura útil `165 px`; largura ampla acomoda a *greatsword* nos 4 ângulos sem corte).
  - **Molde 3D + pixelização:** molde facetado em Blender 4.5.10 LTS (`IoU = 0.7964` no *camera-match* frontal contra `base-recortada.png`), guia bloqueada `ref_3d_mold` + polimento `1×` indexado no Aseprite MCP e aprovação `C1..C5 = PASS` no Gate 3 (`4×`).
  - **Arquivos oficiais:** [Stylesheet editável (.aseprite)](../imagens/personagens/cavaleiro/stylesheet.aseprite) (`640 × 212 px` `1×`, indexado) e [Stylesheet PNG (`3×`)](../imagens/personagens/cavaleiro/stylesheet.png). Experimentos do piloto arquivados em `_arquivo/cavaleiro_3d_piloto/`.

| Função no sprite | Paleta oficial travada (16 cores) |
| :--- | :--- |
| Contorno externo e fenda do visor | `#14161D` |
| Aço escuro (sombra → base) | `#1B202C`, `#2B3444`, `#3E4B5E`, `#54647B` |
| Reflexos frios do metal | `#73859E`, `#98AABF`, `#C3D1DF` |
| Gola, faixa da cintura, pano e empunhadura | `#471416`, `#661D1D`, `#912927`, `#B83833` |
| Guarda da espada e fivela (latão envelhecido) | `#523815`, `#7A5621`, `#A87B32`, `#D2A34C` |

## Combate e ataque básico

- **No código local (offline):** selecionável no menu **Characters** (`player.characterId`), com ataque básico próprio em **Espaço** (um toque por golpe; segurar não repete).
- **Greatsword 360°:** evento `attack.events.strike` no tick **4**; acerta simultaneamente todos os inimigos dentro do raio ao redor do Cavaleiro e usa os 18 ticks seguintes para completar o giro e recuperar a guarda.
- **Valores da run inicial:** dano **1,5**, raio **20**, recarga nominal **100** ticks. Cartas corpo a corpo (*Long Needle*, *Sharpened Needle*, [*Needle Guard*](jogabilidade.md#mecanica-de-parry-needle-guard), *Twin Strike*) e *Dexterity*/*Last Stand* aplicam-se ao básico no offline.
- **Reação a dano:** animação de recuo da guarda sem deslocar fisicamente o personagem.

## Spritesheet e animações

O visor ao lado reproduz o sprite completo nas quatro direções.

- **Atlas no jogo:** `cavaleiro.json` (`152` quadros, `16` tags, célula `320 × 240 px`, folha `2560 × 4560 px`, pivô `(160, 195)`, desenhado em `64 × 48` unidades no jogo).
- **Ações:** `idle` (6 quadros), `walk` (12 quadros), `attack` (14 quadros) e `hurt` (6 quadros) nas quatro direções.

| Ação | Prévia nas 4 direções |
| :--- | :--- |
| Repouso | [Repouso nas quatro direções](../imagens/personagens/cavaleiro/repouso-quatro-direcoes.gif) |
| Caminhada | [Caminhada nas quatro direções](../imagens/personagens/cavaleiro/caminhada-quatro-direcoes.gif) |
| Ataque (giro 360°) | [Ataque nas quatro direções](../imagens/personagens/cavaleiro/ataque-quatro-direcoes.gif) |
| Reação ao dano | [Dano nas quatro direções](../imagens/personagens/cavaleiro/dano-quatro-direcoes.gif) |

[Fonte Aseprite](../imagens/personagens/cavaleiro/cavaleiro.aseprite) · [Spritesheet PNG](../imagens/personagens/cavaleiro/cavaleiro.png) · [Manifesto JSON](../imagens/personagens/cavaleiro/cavaleiro.json) · [Recorte base](../imagens/personagens/cavaleiro/base-recortada.png)

## Em aberto

- Reconstruir o rig e as animações nas 4 direções (`idle`, `walk`, `attack`, `hurt`) de `cavaleiro.aseprite` a partir da **Versão B** aprovada em [stylesheet.aseprite](../imagens/personagens/cavaleiro/stylesheet.aseprite) (corrigindo o achatamento dorsal/lateral da versão antiga).
- Refinar leitura do giro e do rastro de espada em ondas com muitos inimigos.
- Definir regra definitiva de desbloqueio em **Conquistas** e integração no modo online.
