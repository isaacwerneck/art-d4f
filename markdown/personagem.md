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

[[stylesheet mago Em preparação · Turnaround completo (frente, costas e perfis) com detalhamento de chapéu, poncho, robe e cajado]]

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

- Criar o **Stylesheet / Turnaround** definitivo do Mago (todas as vistas + separação de peças).
- Avaliar em playtest a leitura das 4 direções e dos novos tempos de disparo no meio de ondas densas.
- Definir feedback sonoro específico de conjuração e acerto. Veja [Áudio](audio.md).
