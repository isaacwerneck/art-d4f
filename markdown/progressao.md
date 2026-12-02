# Progressão e recompensas

## Dentro e entre partidas

- **Durante a run (`gameplay/levelup.js`):** subida de nível oferece escolhas de [Cartas](cartas.md); elites e vasos concedem recompensas de [Itens](itens.md).
- **Entre runs (`gameplay/metaProgression.js`, `gameplay/specializations.js`):** **ecos** são a moeda permanente obtida nas expedições para comprar melhorias no **Legado** e ramos de especialização.

## Personagens e conquistas

- **Elenco:** o [Mago](personagem.md) abre a primeira expedição; o [Cavaleiro](cavaleiro.md) e futuros companheiros tornam-se protagonistas jogáveis. No offline atual, Mago e Cavaleiro já estão liberados provisoriamente no menu **Characters**.
- **Conquistas e compras (planejado):** cumprir uma meta na aba **Conquistas** libera o item/personagem para compra com ecos (ex.: derrotar certa quantidade de ratos dentro de um tempo limite libera o Cavaleiro; metas e preços finais em aberto).

## Desbloqueio de mapas e desafios

- **Regra definida:** qualquer desafio liberado pode ser jogado em qualquer mapa liberado, mas avançar para o próximo par exige concluir o desafio no mapa de mesmo número (ex.: Desafio 1 no Mapa 1 libera Desafio 2 + Mapa 2).
- **Bônus por conclusão:** concluir o desafio no mapa de mesmo número concede **+200 ecos extras** (valor provisório; repetível). Bônus para combinações fora de ordem e conteúdo detalhado dos desafios ficam para a etapa final de balanceamento.

## Fórmula real de ecos e tetos

- **No código local (`gameplay/metaProgression.js → calculateReward`):**
  - **Critério mínimo:** exige `abates > 0`, `onda >= 2` ou `duração >= 60 s` para pontuar; abaixo disso retorna `0` ecos.
  - **Cálculo base (`raw`, teto de `160` ecos):** `clamp(1, 160, 4 + floor(abates / 12) + 3 × (onda - 1) + floor(duração / 120) + floor((nível - 1) / 2) + min(20, ecos_de_vasos))`.
  - **Multiplicador de desafio (teto absoluto de `240` ecos):** `min(240, round(raw × rewardMult))`.
  - **Abandono:** encerrar a partida por abandono paga **50%** da recompensa calculada (`max(1, floor(valor × 0,5))`).

## Slots, armas iniciais e especializações

- **No código local (`gameplay/metaProgression.js`, `gameplay/specializations.js`, `gameplay/levelup.js`):**
  - **Slots padrão da partida:** `2` slots ativos de armas automáticas, `2` slots passivos e `1` slot de mobilidade (`2º` slot de mobilidade custa `60` ecos).
  - **Arcane Pockets e armas iniciais:** cada nível de *Arcane Pockets* no Legado libera `+1` slot ativo na partida (até o máximo de `4` slots) e aumenta o limite de armas iniciais equipadas no Legado (`1 + nível`, permitindo entrar na run com até `3` armas iniciais simultâneas).
  - **Ramos de especialização:** cada arma e habilidade de mobilidade possui `2` ramos com `2` níveis (`20` e `40` ecos por nível). A compra exige ter desbloqueado o item antes; ao comprar o 1º nível de um ramo ele é ativado automaticamente se nenhum outro estiver selecionado, e o jogador escolhe **1 ramo ativo por arma/habilidade** para a run.

## Persistência, backup e histórico

- **No código local (`gameplay/metaProgression.js`, `menu/legacy.js`, `menu/runHistory.js`):**
  - **Salvamento e recuperação offline:** o perfil local é gravado de forma atômica em `meta-progress.json` com cópia de segurança automática em `meta-progress.json.bak`. Se o arquivo principal falhar na leitura offline, o Legado exibe o botão **Restore Backup** (preservando o arquivo anterior em `.recovered-<timestamp>`).
  - **Histórico de runs:** registra até `50` partidas (`run-history.json` no offline ou servidor online) com onda, abates, duração, nível, armas, cartas, mobilidade, especializações, desafio, causa da derrota/abandono e ecos obtidos, exibido no [Perfil](menus.md#recursos-do-menu-livro-e-perfil).


<!-- catálogo-runtime -->

## Catálogo do Legado

Inventário do código local do jogo 1.6.0, balanceamento 6. As capturas foram feitas no renderizador do jogo em cenas preparadas.

| Ícone | Melhoria | Custos por nível em ecos | Efeito cadastrado |
| --- | --- | --- | --- |
|  ![Vital Thread](../imagens/catalogo-runtime/legado-vital_thread.png) | Vital Thread · `vital_thread` | 30 / 60 / 100 | +1 de vida máxima inicial por nível |
|  ![Long Needle](../imagens/catalogo-runtime/legado-long_needle.png) | Long Needle · `long_needle` | 20 / 40 / 70 | +4 px de alcance corpo a corpo inicial por nível |
|  ![Sharpened Needle](../imagens/catalogo-runtime/legado-sharpened_needle.png) | Sharpened Needle · `sharpened_needle` | 20 / 35 / 55 / 80 / 110 | +0,24 de dano corpo a corpo inicial por nível |
|  ![Wanderer Step](../imagens/catalogo-runtime/legado-wanderer_step.png) | Wanderer Step · `wanderer_step` | 30 / 60 / 100 | +16% de velocidade base de movimento por nível |
|  ![Memory Ink](../imagens/catalogo-runtime/legado-memory_ink.png) | Memory Ink · `memory_ink` | 30 / 50 / 80 / 110 | +16% de ganho de XP por nível |
|  ![Fate Knot](../imagens/catalogo-runtime/legado-fate_knot.png) | Fate Knot · `fate_knot` | 50 / 100 | +1 carga inicial de reroll por nível |
|  ![Arcane Pockets](../imagens/catalogo-runtime/legado-arcane_pockets.png) | Arcane Pockets · `arcane_pockets` | 60 / 120 | +1 slot ativo de arma por nível (máx. +2) |
|  ![Echo Chamber](../imagens/catalogo-runtime/legado-echo_chamber.png) | Echo Chamber · `echo_chamber` | 40 / 70 / 110 / 150 | +0,75 de dano de projétil por nível |
|  ![Far Thread](../imagens/catalogo-runtime/legado-far_thread.png) | Far Thread · `far_thread` | 35 / 60 / 95 | +25 ticks de alcance/duração de projétil por nível |
|  ![Wide Sigils](../imagens/catalogo-runtime/legado-wide_sigils.png) | Wide Sigils · `wide_sigils` | 40 / 70 / 110 | +0,50 de raio de projétil por nível |
|  ![Swift Cast](../imagens/catalogo-runtime/legado-swift_cast.png) | Swift Cast · `swift_cast` | 35 / 65 / 100 | +16% de velocidade de projétil por nível |

O segundo slot de mobilidade custa **60 ecos**. Cada ramo de especialização tem dois níveis, de **20 e 40 ecos**. Consulte [Habilidades](habilidades.md) e [Armas](armas.md) para os ramos.

## Desafios de partida

| Desafio | Multiplicador de recompensa | Regra cadastrada |
| --- | --- | --- |
| No challenge | ×1 | Regras padrão |
| Relentless Host | ×1.25 | Inimigos se movem 20% mais rápido |
| Frail Thread | ×1.3 | Cura reduzida em 50% |
| Deep Torment | ×1.35 | Você recebe 25% mais dano |
| Twin Elites | ×1.4 | Chefes de marco aparecem em pares |

<!-- /catálogo-runtime -->


<!-- capturas-legado -->

## Telas do Legado

![Legado · catálogo](../imagens/catalogo-runtime/cena-legacy-800x450.png)

![Legado · destaque de melhoria](../imagens/catalogo-runtime/cena-legacy-hover-800x450.png)

![Legado · confirmação](../imagens/catalogo-runtime/cena-legacy-confirm-800x450.png)
