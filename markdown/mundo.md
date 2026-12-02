# Mundo, arenas e biomas

O passado do planeta e das cidades fica em [História](historia.md#cronologia-do-mundo); os critérios espaciais de combate ficam em [Fórmula da arena](jogabilidade.md#formula-da-arena).

## Biomas e progressão de mapas

- **No código local (`world/biomeRegistry.js`, `world/biomeProgression.js`, `world/map.js`, `world/proceduralWorld.js`):** três biomas cadastrados — *Dusk Meadow* (mapa inicial de grama), *Mist Graveyard* e *Arcane Ruins*.
- **Biomas planejados (direção definida):** todos os mapas seguem exatamente a mesma direção de arte oficial da dupla/grama, cada um com sua atmosfera e paleta (mantendo o chão com contraste abaixo dos atores, conforme o [Manual de Identidade Visual](tecnicas-para-estudo.md#5-diretrizes-por-tipo-de-asset)): **Prado / Grama** *(inicial)*, **Cemitério**, **Ruínas**, **Jungle**, **Caverna** e **Deserto**.
- **Função dos mapas:** variar o cenário (e possivelmente a música) mantendo o desafio escolhido como motor principal de dificuldade, conforme a regra de [Desbloqueio de mapas](progressao.md#desbloqueio-de-mapas-e-desafios).
- **Em aberto:** nomear o universo, ilhas, cidades e mapas finais; fechar quais marcos e elementos de cenário entram em cada novo bioma.

## Encontros, estruturas e perigos da arena

- **No código local (`world/encounters.js`, `world/tacticalSites.js`):** gerados de forma determinística na grade da arena (`480 × 480` px por célula, preservando raio seguro inicial de `336` px ao redor da origem, eixos centrais livres com `60` px de meia-largura e espaçamento mínimo de `72` px entre áreas de atuação). Os encontros nunca adicionam terreno sólido novo.

| Elemento | Raio / Alcance | Temporização (60 ticks = 1 s) | Regra de combate |
| :--- | :--- | :--- | :--- |
| **Água rasa / Riacho** (`water`) | Raio `32` px (`stream` adiciona até 2 pontos a `42` px) | Contínuo | Reduz a velocidade do jogador para `0,7×` (`-30%`) enquanto pisa na poça. |
| **Poça de veneno** (`poison`) | Raio `36` px | Tolerância de `36` ticks (`0,6 s`) ao entrar; tick a cada `60` ticks (`1 s`) | Causa `1` de dano periódico enquanto o jogador permanece dentro da poça. |
| **Fissura de brasa** (`embers`) | Raio `48–64` px | Ciclo de `300` ticks (`5 s`): `60` preparo / `90` ativo / `150` resfriamento | Durante a fase ativa, aplica tolerância de `30` ticks (`0,5 s`) e causa `1,5` de dano a cada `45` ticks (`0,75 s`). |
| **Torreta / Sentinela arcana** (`turret`) | Colisão `9` px · Alcance `180` px (com linha de visão) | Preparo `48` ticks (`0,8 s`, cancelável ao perder alcance/visão) · Recarga `105` ticks (`1,75 s`) | Estrutura destrutível com `14` HP. Sob admissão do [Diretor de Combate](jogabilidade.md#diretor-de-combate), dispara projétil de `1,25` de dano (`1,8` px/tick, raio `2`, duração `120` ticks; máximo `32` ativos). Pode ser interceptado por [Parry](jogabilidade.md#mecanica-de-parry-needle-guard). |
| **Casulo** (`cocoon`) | Proximidade `64` px | Preparo `90` ticks (`1,5 s`, cancelável ao se afastar) | Máximo de `1` eclosão por casulo (respeita o teto de inimigos vivos da onda). Gera um inimigo reforçado (`1,65×` HP arredondado para cima, `1,2×` dano, `45` ticks de graça ao nascer) cujo elenco escala com a onda: base (`rat`, `bat`, `slime`), onda `3+` (`skeleton`, `fish`), onda `5+` (`weaver`), onda `7+` (`golem`, `pilgrim`), onda `9+` (`jailer`). |
| **Vasos quebráveis** (`pot`) | Colisão `7` px · Coleta `14` px | Instantâneo ao quebrar | Estrutura com `2` HP gerada ao redor dos encontros (`24` px de folga extra). Recompensas em [Itens](itens.md#recompensas-de-vasos). |

### Arranjos táticos

- **Ancoragem em obstáculos (`world/tacticalSites.js`):** o gerador identifica obstáculos sólidos próximos (`< 200` px) para compor sítios com rotas de flanco (`approaches`) e ponto de recuo (`retreat`) desobstruídos e livres de outros perigos:
  - **Sentinela coberta (`covered-sentinel`):** posiciona a torreta de forma que o obstáculo bloqueie a linha de visão até o ponto de recuo.
  - **Ninho e refúgio (`nest-and-refuge`):** organiza o casulo com cobertura próxima para abordagem e recuo.
  - **Travessia dividida (`split-crossing`):** dispõe poças e fissuras preservando passagens laterais transitáveis.

## Mercador em partida (The Quiet Bargainer)

- **No código local (`world/encounters.js`, `menu/merchant.js`):** surge inicialmente entre as ondas `3` e `5` e retorna a cada `4–6` ondas após a chegada anterior.
- **Posicionamento:** aparece fora da câmera (priorizando pontos de recuo dos arranjos táticos entre `240` e `430` px do jogador, ou em anéis de `250–394` px livres de perigos e a pelo menos `80` px de inimigos vivos). Um aviso e uma seta dourada no [HUD](hud.md) apontam sua direção quando chega.
- **Interação:** aproximar-se a até `38` px e pressionar **Interagir** (`E`) pausa o combate e abre a tela de troca, permitindo no máximo **1 compra por visita**. O catálogo das 3 ofertas (*Vitality*, *Memory* e *Pact*) está em [Cartas](cartas.md#mercador-em-run-the-quiet-bargainer).

## Ciclo dia/noite e iluminação

- **No código local (`rendering/dayNight.js`):** ciclo contínuo de dia e noite com `HALF_CYCLE = 480 × 60` ticks (`8` minutos por metade; `16` minutos por ciclo completo).
- **Filtro ambiente:** varia continuamente a cor e a opacidade sobre a câmera (`alpha` de `14` no auge do dia até `98` no auge da noite, passando por tonalidade crepuscular nas transições).
- **Sombras projetadas:** objetos sólidos projetam sombras dinâmicas cujo ângulo, comprimento (`18` a `42` px de base) e opacidade (`12` a `43`) acompanham a fase do ciclo — árvores projetam `45%` do deslocamento (espessura `18`) e monumentos `100%` (espessura `15`).


<!-- catálogo-runtime -->

## Cenas dos biomas

Inventário do código local do jogo 1.6.0, balanceamento 6. As capturas foram feitas no renderizador do jogo em cenas preparadas.

![Arcane Ruins · cenário da onda 9](../imagens/catalogo-runtime/cena-arcane-ruins-800x450.png)

![Dusk Meadow · cenário da onda 1](../imagens/catalogo-runtime/cena-dusk-meadow-800x450.png)

![Mist Graveyard · cenário da onda 5](../imagens/catalogo-runtime/cena-mist-graveyard-800x450.png)

## Elementos animados do cenário

As prévias usam folhas do jogo. Água, veneno e brasas aparecem em tamanhos diferentes na arena.

### Tocha

[[sprite mundo-tocha Tocha]]

### Torreta arcana

[[sprite mundo-torreta Torreta arcana]]

### Casulo

[[sprite mundo-casulo Casulo]]

### Água

[[sprite mundo-agua Água]]

### Poça de veneno

[[sprite mundo-veneno Poça de veneno]]

### Brasas

[[sprite mundo-brasas Brasas]]

### Fio arcano

[[sprite mundo-fio Fio arcano]]

### Selo

[[sprite mundo-selo Selo]]

### Agulha

[[sprite mundo-agulha Agulha]]

O [disparo de maldição](inimigos.md#inimigos-projetil-curse) aparece na ficha do Esqueleto rosa.
