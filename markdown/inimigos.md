# Inimigos

Origens narrativas ficam em [História](historia.md#monstros-ondas-e-pontos-em-aberto) e a [fórmula de design](jogabilidade.md#formula-dos-inimigos) em Jogabilidade.

## Direção visual e prioridades do elenco (v2)

- **Padrão oficial de produção:** todos os inimigos da repaginação v2 terão **4 direções completas** (`Frente, Costas, Esquerda, Direita`) e animação **elástica, exagerada e expressiva**, mantendo contorno e contraste diferenciados tanto do chão quanto dos protagonistas. Veja [Identidade Visual](tecnicas-para-estudo.md#5-diretrizes-por-tipo-de-asset) e [Animação & VFX](animacao-vfx.md).
- **Escala planejada:** **pequenos** (ratos, morcegos, slimes comuns — abaixo dos joelhos dos heróis), **médios** (esqueletos, humanoides/Costureiros, Peregrino, Carcereiro — altura próxima à do jogador) e **grandes** (golems, slimes gigantes futuros com mecânicas próprias, mini-chefes e chefões).
- **Revisões em aberto:** diferenciar rotas de bando (`rat` vs `bat`), fechar janelas de resposta de `boneSkeleton` e `golem`, revisar leitura noturna de `weaver*`, `jailer` e `pilgrim`, e definir o papel do **Tesoureiro** *(nome provisório)*. Veja [Ondas](ondas.md).


<!-- catálogo-runtime -->

## Visores de animação

Use as setas ao lado de **Animação** ou o seletor para trocar de ação. Todos os dados abaixo conferem diretamente com `entities/enemy.js`, `entities/expansionEnemies.js`, `entities/weaverFamily.js` e `entities/jailerChain.js` (`v1.6.0`, relógio de `60` ticks/s).

### Rato

[[sprite inimigos-rat Rato]]

**Onda 1 · `rat` · 4 HP · 0,75 dano · 2 XP · vel. 0,75.** Perseguidor básico rápido; causa dano por contato e pressiona em grupo desde o início da run.

### Morcego

[[sprite inimigos-bat Morcego]]

**Onda 2 · `bat` · 5 HP · 0,8 dano · 3 XP · vel. 0,92.** Perseguidor aéreo (`phasing`) que atravessa paredes e obstáculos; causa dano por contato.

### Slime

[[sprite inimigos-slime Slime]]

**Onda 3 · `slime` · 7 HP · 1 dano · 6 XP · vel. 0,6.** Inimigo lento de contato com mais resistência nas primeiras ondas.

### Esqueleto

[[sprite inimigos-skeleton Esqueleto]]

**Onda 4 · `skeleton` · 7 HP · 1 dano (osso 2,5) · 8 XP · vel. 0,75.** Flanqueador de médio alcance (alcance `190` px) que para brevemente ao arremessar ossos.

#### Osso

[[hostil bone Osso]]

Arremesso do esqueleto. Dano `2,5`. ID `bone`.

### Peixe

[[sprite inimigos-fish Peixe]]

**Onda 6 · `fish` · 6 HP · 1 dano (água 1,5) · 7 XP · vel. 0,65.** Mantém pressão à distância com disparos de água que aplicam lentidão de movimento e ataque.

#### Projétil de água

[[hostil water Projétil de água]]

Disparo do peixe (`1,5` dano). O acerto aplica o estado molhado (lentidão). ID `water`.

### Espectro

[[sprite inimigos-wraith Espectro]]

**Onda 8 · `wraith` · 9 HP · 1 dano · 12 XP · vel. 0,85.** Teleporta-se periodicamente pela arena e dispara energia esmeralda que reposiciona o jogador no acerto.

#### Projétil esmeralda

[[hostil emerald Projétil esmeralda]]

Disparo mágico do espectro (`emerald`). Teleporta o jogador ao atingir.

### Golem

[[sprite inimigos-golem Golem]]

**Onda 9 · `golem` · 26 HP · 5 dano · 18 XP · vel. 0,7.** Tanque pesado que prepara e executa investida rápida em linha reta (`30` frames a vel. `3`), abrindo janela de recuperação ao terminar ou bater em obstáculo.

### Esqueleto rosa

[[sprite inimigos-boneSkeleton Esqueleto rosa]]

**Onda 7 · `boneSkeleton` · 20 HP · 8 dano · 13 XP · vel. 0,9.** **Imune a ataques diretos do jogador**; só pode ser neutralizado interceptando seus ossos rosa ou sobrevivendo à cadência.

#### Osso rosa

[[hostil pinkBone Osso rosa]]

Objeto coletável do desafio do Esqueleto rosa. Recolher impede o acúmulo de cargas para o disparo de maldição. ID `pinkBone`.

#### Disparo de maldição

[[hostil curse Disparo de maldição]]

**No código local (v1.6.0).** Ao acumular 3 cargas, o Esqueleto rosa sinaliza o ataque e dispara três projéteis em leque. Fonte: `entities/pinkBoneCurse.js`. ID `curse`.

### Costureiro

[[sprite inimigos-weaver Costureiro]]

**Onda 5 · `weaver` · 12 HP · 1 dano · 12 XP · vel. 0,53.** Tece um fio de contenção entre duas âncoras (`4` HP cada; aviso `54`, ativo `210`, recuperação `100` ticks). Cruzar o fio aplica **65% de lentidão** por `18` ticks (sem dano direto). **Contrajogo:** contornar, quebrar qualquer âncora ou atravessar com *Phase Walk*.

### Peregrino Oco

[[sprite inimigos-pilgrim Peregrino Oco]]

**Onda 7 · `pilgrim` · 13 HP · 2 dano · 14 XP · vel. 0,57.** Marca no chão a posição onde o jogador estava, prepara por `60` ticks e libera um pulso arcano de raio `24` px (recuperação `95` ticks); a marca não acompanha o jogador. **Contrajogo:** sair do selo antes do pulso.

### Carcereiro das Correntes

[[sprite inimigos-jailer Carcereiro das Correntes]]

**Onda 9 · `jailer` · 22 HP · 2,5 dano · 17 XP · vel. 0,48.** Mantém **guarda frontal** durante aproximação e preparo (bloqueia dano direto frontal; DoT e espinhos ignoram). Prepara por `48` ticks (trava mira nos últimos `15`) e lança corrente de até `180` px; se acertar, prende o jogador por `150` ticks num raio de `72` px. **Contrajogo:** desviar, flanquear, quebrar o cadeado (`3` HP; um golpe corpo a corpo ou *Phase Walk* rompe na hora) ou congelar/abater o Carcereiro.

### Costureiro Detonador

[[sprite inimigos-weaverDetonator Costureiro Detonador]]

**Onda 11 · `weaverDetonator` · 16 HP · 2 dano · 14 XP · vel. 0,5.** Estende um fio explosivo entre duas âncoras (`4` HP cada; aviso `60`, ativo `240`, rec. `120` ticks). Cruzar o fio marca uma explosão no ponto de travessia (`39` ticks de atraso, raio `22` px, até `2` marcas pendentes). **Contrajogo:** seguir em movimento após cruzar ou quebrar uma âncora para cancelar as explosões pendentes.

### Costureiro Cortante

[[sprite inimigos-weaverCutter Costureiro Cortante]]

**Onda 13 · `weaverCutter` · 16 HP · 1,5 dano · 14 XP · vel. 0,5.** Estende um fio cortante armado entre duas âncoras (`4` HP cada; aviso `60`, ativo `240`, rec. `120` ticks) que causa dano direto no contato (`60` ticks entre acertos). **Contrajogo:** contornar o fio, quebrar qualquer âncora ou usar *Phase Walk*.

### Costureiro Pendular

[[sprite inimigos-weaverPendular Costureiro Pendular]]

**Onda 15 · `weaverPendular` · 16 HP · 0 dano · 14 XP · vel. 0,5.** Fio de dupla fase (`480` ticks ativo) que alterna a cada `120` ticks (avisando nos últimos `30`): na **fase azul** aplica `65%` de lentidão (`18` ticks); na **fase amarela** concede `+25%` de velocidade ao jogador (`90` ticks). **Contrajogo:** ler a cor/contagem para aproveitar o impulso amarelo ou evitar o azul.

### Tecelão do Cárcere

[[sprite inimigos-weaverCage Tecelão do Cárcere]]

**Elite a partir da onda 17 · `weaverCage` · 36 HP · 2 dano · 24 XP · vel. 0,42.** Forma uma arena triangular de raio `300` px ao redor do jogador (aviso `90`, ativo `600`, rec. `480` ticks); atravessar as bordas causa dano. **Contrajogo:** quebrar uma âncora da coroa (`8` HP) abre dois lados da arena; derrotá-lo desfaz os fios e garante um drop extra de elite (cura, XP ou reroll).

## Quadros de ataques

Inventário do código local do jogo 1.6.0, balanceamento 6. As capturas foram feitas no renderizador do jogo em cenas preparadas.

![Elenco em pose inicial · quadro 0](../imagens/catalogo-runtime/cena-down-000.png)

![Início dos ataques · quadro 18](../imagens/catalogo-runtime/cena-down-018.png)

![Ataques em curso · quadro 24](../imagens/catalogo-runtime/cena-down-024.png)

![Recuperação dos ataques · quadro 36](../imagens/catalogo-runtime/cena-down-036.png)


<!-- elenco-runtime -->

## Elenco do runtime

Inventário do código local do jogo 1.6.0, balanceamento 6.

| Sprite | Inimigo e ID | Vida | Dano | XP | Papel e mecânica |
| --- | --- | ---: | ---: | ---: | --- |
| ![Rato](../imagens/catalogo-runtime/inimigo-rat.png) | [Rato](inimigos.md#inimigos-rat) · `rat` | 4 | 0.75 | 2 | Perseguidor rápido de contato (onda 1). |
| ![Morcego](../imagens/catalogo-runtime/inimigo-bat.png) | [Morcego](inimigos.md#inimigos-bat) · `bat` | 5 | 0.8 | 3 | Perseguidor aéreo que atravessa paredes (onda 2). |
| ![Slime](../imagens/catalogo-runtime/inimigo-slime.png) | [Slime](inimigos.md#inimigos-slime) · `slime` | 7 | 1 | 6 | Tanque lento de contato (onda 3). |
| ![Esqueleto](../imagens/catalogo-runtime/inimigo-skeleton.png) | [Esqueleto](inimigos.md#inimigos-skeleton) · `skeleton` | 7 | 1 | 8 | Flanqueador que arremessa ossos à distância (onda 4). |
| ![Costureiro](../imagens/catalogo-runtime/inimigo-weaver.png) | [Costureiro](inimigos.md#inimigos-weaver) · `weaver` | 12 | 1 | 12 | Tece fio que aplica 65% de lentidão; quebre uma âncora ou contorne (onda 5). |
| ![Peixe](../imagens/catalogo-runtime/inimigo-fish.png) | [Peixe](inimigos.md#inimigos-fish) · `fish` | 6 | 1 | 7 | Dispara projétil de água que aplica lentidão (onda 6). |
| ![Esqueleto rosa](../imagens/catalogo-runtime/inimigo-boneSkeleton.png) | [Esqueleto rosa](inimigos.md#inimigos-boneskeleton) · `boneSkeleton` | 20 | 8 | 13 | Imune a ataques diretos; lança osso rosa coletável (onda 7). |
| ![Peregrino Oco](../imagens/catalogo-runtime/inimigo-pilgrim.png) | [Peregrino Oco](inimigos.md#inimigos-pilgrim) · `pilgrim` | 13 | 2 | 14 | Marca posição antiga e dispara pulso atrasado de 24 px (onda 7). |
| ![Espectro](../imagens/catalogo-runtime/inimigo-wraith.png) | [Espectro](inimigos.md#inimigos-wraith) · `wraith` | 9 | 1 | 12 | Teleporta e atira projétil esmeralda que desposiciona (onda 8). |
| ![Golem](../imagens/catalogo-runtime/inimigo-golem.png) | [Golem](inimigos.md#inimigos-golem) · `golem` | 26 | 5 | 18 | Bruto pesado com investida em linha reta (onda 9). |
| ![Carcereiro das Correntes](../imagens/catalogo-runtime/inimigo-jailer.png) | [Carcereiro das Correntes](inimigos.md#inimigos-jailer) · `jailer` | 22 | 2.5 | 17 | Guarda frontal; lança corrente que limita a 72 px até quebrar o cadeado (onda 9). |
| ![Costureiro Detonador](../imagens/catalogo-runtime/inimigo-weaverDetonator.png) | [Costureiro Detonador](inimigos.md#inimigos-weaverdetonator) · `weaverDetonator` | 16 | 2 | 14 | Fio marca explosão atrasada no ponto cruzado (onda 11). |
| ![Costureiro Cortante](../imagens/catalogo-runtime/inimigo-weaverCutter.png) | [Costureiro Cortante](inimigos.md#inimigos-weavercutter) · `weaverCutter` | 16 | 1.5 | 14 | Fio cortante armado causa dano direto no contato (onda 13). |
| ![Costureiro Pendular](../imagens/catalogo-runtime/inimigo-weaverPendular.png) | [Costureiro Pendular](inimigos.md#inimigos-weaverpendular) · `weaverPendular` | 16 | 0 | 14 | Fio alterna entre fase azul (lentidão) e amarela (+25% vel.) (onda 15). |
| ![Tecelão do Cárcere](../imagens/catalogo-runtime/inimigo-weaverCage.png) | [Tecelão do Cárcere](inimigos.md#inimigos-weavercage) · `weaverCage` | 36 | 2 | 24 | Elite: arena triangular de 300 px; quebrar âncora abre dois lados e dá drop (onda 17+). |

<!-- /elenco-runtime -->

## Ameaças de cenário

A torreta é uma estrutura hostil da arena. O seu sprite fica em [Mundo](mundo.md#mundo-torreta).

### Disparo da torreta arcana

[[hostil turret Torreta arcana]]

Projétil do encontro de arena. Dano base `1,25` · Aviso `0,8 s` · Vida máxima `2 s`.
