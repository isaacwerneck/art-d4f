# Armas

Armas jogáveis cadastradas em `gameplay/specializations.js` e `gameplay/shots.js`. Os projéteis inimigos ficam em [Inimigos](inimigos.md#inimigos-visores-de-animacao).

- **Ataques básicos de personagem:** o [Mago](personagem.md#combate-e-ataque-basico) usa o cajado de luz azul; o [Cavaleiro](cavaleiro.md#combate-e-ataque-basico) usa a *greatsword* (`sword`, golpe 360°).
- **Armas automáticas de run:** adquiridas por [Cartas](cartas.md#aquisicoes-de-armas) ou liberadas inicialmente no Legado.
- **Em aberto:** definir o papel tático (*Zona favorável → Compromisso → Recompensa*) de cada arma segundo a [fórmula das armas](jogabilidade.md#formula-das-armas), além de validar a proposta do **Grimório**.

## Slots e especializações

- **Slots na partida (`gameplay/metaProgression.js`, `gameplay/levelup.js`):** o padrão são `2` slots ativos de armas automáticas; cada nível de *Arcane Pockets* no [Legado](progressao.md#slots-armas-iniciais-e-especializacoes) libera `+1` slot ativo (até `4`) e permite iniciar a run já com até `3` armas equipadas simultaneamente.
- **Ramos de especialização (`gameplay/specializations.js`, `gameplay/weaponSpecializations.js`):** cada arma possui `2` ramos compráveis no Legado/Livro em `2` níveis (**20** e **40** ecos). Após desbloquear a arma, o jogador escolhe **1 ramo ativo por arma** para a próxima run.


<!-- catálogo-runtime -->

## Catálogo de armas

Inventário do código local do jogo 1.6.0, balanceamento 6. As capturas foram feitas no renderizador do jogo em cenas preparadas. As animações mostram amostras do ataque em cenário e do efeito isolado. Os valores são de base, antes de aplicar cartas, Legado ou especializações.

No código local, uma arma de disparo evolui ao alcançar 6 níveis de dano, 4 de recarga e 3 de disparo extra. A evolução multiplica o dano por 1,25 e acrescenta 1 px ao bônus de raio, respeitando o limite total de 5 px. O Ember Mortar ganha duas explosões secundárias.

## Corpo a corpo

### Espada

[[arma sword Espada]]

Ataque corpo a corpo de 360° do [Cavaleiro](cavaleiro.md#combate-e-ataque-basico) com espada de duas mãos. Dano base **1,5**, raio **20**, recarga nominal **100** ticks (60 Hz), disparado no tick **4** de `attack`. O arco desenhado comunica o alcance do golpe.

O ataque básico do [Mago](personagem.md#combate-e-ataque-basico) é o disparo reto de luz azul do cajado.

## Linha de tiro e perfuração

### Bow

[[arma bow Bow]]

Dispara uma flecha que atravessa inimigos.

- Dano base 5 · Intervalo base 3,67 s
- Vida máxima do projétil 5,67 s
- Arma inicial no Legado: desbloqueada por padrão · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 1,6 px por tick de simulação · Raio de colisão base 2 px
- ID `bow`

- **piercer** — N1 Flechas perfurantes mantêm 70% do dano entre acertos. · N2 Flechas perfurantes mantêm 85% do dano entre acertos.
- **hunter** — N1 Flechas voam 20% mais rápido. · N2 Flechas causam dano extra a alvos distantes.

### Holy Light

[[arma holy Holy Light]]

Projétil amplo de luz que atravessa inimigos.

- Dano base 7 · Intervalo base 4,17 s
- Vida máxima do projétil 5 s
- Arma inicial no Legado: 100 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 1,2 px por tick de simulação · Raio de colisão base 7 px
- ID `holy`

- **radiance** — N1 Ataques sagrados cobrem uma área maior. · N2 Dano sagrado aumenta contra inimigos agrupados.
- **judgment** — N1 Ataques sagrados causam dano extra a elites. · N2 Ataques sagrados empurram inimigos comuns para trás.

### Void Rail

[[arma rail Void Rail]]

Disparo veloz que perfura mantendo o dano entre acertos.

- Dano base 6 · Intervalo base 4,33 s
- Vida máxima do projétil 2,67 s
- Arma inicial no Legado: 145 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 5,2 px por tick de simulação · Raio de colisão base 2 px
- ID `rail`

- **reach** — N1 O disparo alcança mais longe. · N2 Causa dano extra à distância.
- **rupture** — N1 Acertos aplicam sangramento. · N2 Causa dano extra a elites.

## Impacto e efeitos contínuos

### Fireball

[[arma fireball Fireball]]

A bola de fogo causa dano direto e aplica queimadura.

- Dano base 2 · Intervalo base 3 s
- Vida máxima do projétil 3,67 s
- Arma inicial no Legado: 50 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 2 px por tick de simulação · Raio de colisão base 4,5 px
- ID `fireball`

- **inferno** — N1 Queimadura dura mais tempo. · N2 Queimadura causa dano extra por tick.
- **blast** — N1 Aumenta o raio da explosão. · N2 Explosões empurram inimigos comuns para trás.

### Ice Lance

[[arma ice Ice Lance]]

A lança de gelo causa dano e reduz em 60% a velocidade do alvo por 3,5 s.

- Dano base 2 · Intervalo base 2,33 s
- Vida máxima do projétil 3,67 s
- Arma inicial no Legado: 35 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 1,8 px por tick de simulação · Raio de colisão base 3,5 px
- ID `ice`

- **winter** — N1 Lentidão do gelo dura mais tempo. · N2 Acertos de gelo congelam brevemente inimigos lentos.
- **shards** — N1 Projéteis de gelo perfuram um inimigo extra. · N2 Acertos causam dano extra a inimigos lentos.

### Poison Orb

[[arma poison Poison Orb]]

O orbe causa dano direto e aplica veneno com dano ao longo do tempo.

- Dano base 1 · Intervalo base 2 s
- Vida máxima do projétil 3,67 s
- Arma inicial no Legado: 40 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 2 px por tick de simulação · Raio de colisão base 3,5 px
- ID `poison`

- **toxin** — N1 Veneno dura mais tempo. · N2 Veneno causa dano extra por tick.
- **spread** — N1 Projéteis de veneno crescem levemente. · N2 Projéteis de veneno perfuram um inimigo extra.

### Ember Mortar

[[arma mortar Ember Mortar]]

O projétil explode ao atingir um alvo e causa dano secundário aos inimigos próximos.

- Dano base 5 · Intervalo base 3,42 s
- Vida máxima do projétil 3,5 s
- Arma inicial no Legado: 125 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 1,35 px por tick de simulação · Raio de colisão base 5 px
- ID `mortar`

- **blast** — N1 Explosões do morteiro cobrem uma área maior. · N2 Explosões do morteiro empurram inimigos para trás.
- **embers** — N1 Acertos do morteiro aplicam queimadura. · N2 Queimadura do morteiro dura mais tempo.

### Blood Needle

[[arma blood Blood Needle]]

A agulha causa dano e recupera 1 de vida se matar com o disparo.

- Dano base 4 · Intervalo base 2,92 s
- Vida máxima do projétil 3,17 s
- Arma inicial no Legado: 155 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 2,4 px por tick de simulação · Raio de colisão base 2,5 px
- ID `blood`

- **wound** — N1 Agulhas aplicam sangramento. · N2 Sangramento dura mais tempo.
- **venom** — N1 Agulhas aplicam veneno. · N2 Veneno dura mais tempo.

## Dispersão e trajetórias especiais

### Shuriken

[[arma shuriken Shuriken]]

Lança quatro lâminas perfurantes distribuídas ao redor do personagem.

- Dano base 2 · Intervalo base 1,58 s
- Vida máxima do projétil 3,33 s
- Arma inicial no Legado: 55 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 2,8 px por tick de simulação · Raio de colisão base 3 px
- ID `shuriken`

- **bleed** — N1 Acertos aplicam sangramento físico. · N2 Sangramento dura mais tempo.
- **razor** — N1 Shurikens perfurantes mantêm 70% do dano entre acertos. · N2 Shuriken voa 20% mais rápido.

### Fan of Knives

[[arma fan Fan of Knives]]

Dispara cinco facas em cone.

- Dano base 2 · Intervalo base 3,17 s
- Vida máxima do projétil 2,5 s
- Arma inicial no Legado: 135 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 2,7 px por tick de simulação · Raio de colisão base 2,5 px
- ID `fan`

- **razor** — N1 Facas perfuram um inimigo extra. · N2 Facas aplicam sangramento.
- **spread** — N1 Facas viajam mais longe. · N2 Facas voam mais rápido.

### Lightning

[[arma lightning Lightning]]

Encadeia o acerto para até dois alvos próximos.

- Dano base 2 · Intervalo base 1,83 s
- Vida máxima do projétil 2,17 s
- Arma inicial no Legado: 75 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 5,5 px por tick de simulação · Raio de colisão base 2,5 px
- ID `lightning`

- **conduit** — N1 Raio encadeia para um inimigo extra. · N2 Alcance da cadeia aumenta.
- **shock** — N1 Raio aplica lentidão breve. · N2 Raio pode atordoar brevemente inimigos comuns.

### Boomerang

[[arma boomerang Boomerang]]

Atravessa inimigos na ida e volta em direção ao jogador.

- Dano base 3 · Intervalo base 4,17 s
- Vida máxima do projétil 4,33 s
- Arma inicial no Legado: 85 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 2,5 px por tick de simulação · Raio de colisão base 4,5 px
- ID `boomerang`

- **flight** — N1 Bumerangues voam mais rápido. · N2 Bumerangues alcançam mais longe.
- **edge** — N1 Bumerangues causam dano extra na volta. · N2 Acertos na volta aplicam sangramento.

### Seeker Wisp

[[arma wisp Seeker Wisp]]

O projétil corrige a rota para seguir um alvo.

- Dano base 3 · Intervalo base 2,42 s
- Vida máxima do projétil 4,5 s
- Arma inicial no Legado: 130 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- Velocidade 1,65 px por tick de simulação · Raio de colisão base 3,5 px
- ID `wisp`

- **pursuit** — N1 Fogos-fátuos voam mais rápido. · N2 Fogos-fátuos persistem mais tempo.
- **venom** — N1 Acertos aplicam veneno. · N2 Veneno causa dano extra.

## Zonas no chão

### Lunar Thread

[[arma lunar Lunar Thread]]

Fixa um ponto e estende um fio cortante até o Mago. Mover-se muda a linha atingida.

- Dano base 2 · Intervalo base 4 s
- Zona ativa por 2 s
- Arma inicial no Legado: 110 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- ID `lunar`

- **reach** — N1 Fios persistem 20% mais tempo. · N2 Largura do fio aumenta levemente.
- **frost** — N1 Fios aplicam lentidão breve aos inimigos. · N2 Fios causam dano extra a inimigos lentos.

### Hollow Bell

[[arma bell Hollow Bell]]

Marca uma área e causa dano em pulso cerca de 0,7 s depois.

- Dano base 6 · Intervalo base 4 s
- Zona ativa por 1 s
- Arma inicial no Legado: 110 ecos · [Cartas](cartas.md#cartas-aquisicoes-de-armas)
- ID `bell`

- **resonance** — N1 Pulsos do sino alcançam mais longe. · N2 Pulsos do sino empurram inimigos comuns para trás.
- **silence** — N1 Pulsos do sino aplicam lentidão breve. · N2 Pulsos do sino atordoam brevemente inimigos comuns.

## Efeitos do arsenal

As fichas de cada arma mostram o disparo em combate. Os efeitos rituais abaixo pertencem ao Hollow Bell, ao fio de Lunar Stitch e à carta Living Ash.

### Impactos de combate

[[sprite armas-impactos Impactos de combate]]

### Impacto de fogo

[[sprite armas-impacto-fogo Impacto de fogo]]

### Impacto de acerto

[[sprite armas-impacto-acerto Impacto de acerto]]

### Impacto crítico

[[sprite armas-impacto-critico Impacto crítico]]

### Efeitos de estado

[[sprite armas-estados-visuais Efeitos de estado]]

### Sino ritual

[[sprite armas-sino-ritual Sino ritual]]

### Cinzas rituais

[[sprite armas-cinzas-rituais Cinzas rituais]]

### Fio ritual

[[sprite armas-fio-ritual Fio ritual]]

### Selo ritual

[[sprite armas-selo-ritual Selo ritual]]

### Agulha ritual

[[sprite armas-agulha-ritual Agulha ritual]]

## A definir

Raridade própria para armas. As raridades das cartas de obtenção e de upgrade estão em [Cartas](cartas.md).

<!-- /catálogo-runtime -->
