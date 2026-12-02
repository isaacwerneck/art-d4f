# Habilidades

Habilidades ativas de mobilidade equipáveis cadastradas em `gameplay/specializations.js` e `gameplay/mobility.js`. Efeitos passivos, maldições e sinergias de level-up ficam em [Cartas](cartas.md).

- **Em aberto:** definir quais habilidades permanecem como ações equipáveis (ativação, recarga, custo e feedback visual/sonoro) e quais efeitos migram para cartas ou armas.

## Slots, oferta em run e especializações

- **Slots e ativação (`gameplay/specializations.js`, `runtime/input.js`):** o jogador inicia com `1` slot de mobilidade; o `2º` slot custa **60 ecos** no Legado. Em partida, a ativação usa a tecla `Q` (`mobility`, remapeável em [Opções](menus.md#opcoes-acessibilidade-e-controles)).
- **Oferta no level-up (`gameplay/levelup.js`):** níveis múltiplos de `5` apresentam cartas de mobilidade; nos níveis `5` e `10`, se houver slot vazio, a oferta prioriza a aquisição de uma habilidade.
- **Ramos de especialização:** cada habilidade desbloqueada possui `2` ramos com `2` níveis (**20** e **40** ecos cada), dos quais o jogador seleciona **1 ramo ativo por habilidade** para a run. Veja [Progressão](progressao.md#slots-armas-iniciais-e-especializacoes).


<!-- catálogo-runtime -->

## Catálogo de mobilidade

Inventário do código local do jogo 1.6.0, balanceamento 6. As capturas foram feitas no renderizador do jogo em cenas preparadas.

As melhorias durante a partida estão em [Cartas](cartas.md#cartas-cartas-de-mobilidade).

### Dash

[[habilidade dash Dash]]

 ![Dash](../imagens/catalogo-runtime/carta-mobility_dash.png)

Avança rapidamente com invulnerabilidade breve. Paredes bloqueiam o avanço.

- Recarga base 8 s · Alcance base 48 px · Duração ou atraso 0,2 s · Desbloqueio 0 ecos
- ID `dash`

- **momentum** — N1 Após o avanço: +35% de velocidade por 2 s. · N2 Após o avanço: +50% de velocidade por 3 s.
- **impact** — N1 Colisões do avanço causam 2 de dano físico uma vez por inimigo. · N2 Colisões do avanço também empurram inimigos para trás.

### Teleport

[[habilidade teleport Teleport]]

 ![Teleport](../imagens/catalogo-runtime/carta-mobility_teleport.png)

Teleporta na direção do movimento, ou para onde olha se estiver parado, até terreno livre no alcance.

- Recarga base 12 s · Alcance base 100 px · Desbloqueio 35 ecos
- ID `teleport`

- **reach** — N1 +20% de alcance do teleporte. · N2 +35% de alcance do teleporte.
- **arrival** — N1 A chegada aplica lentidão aos inimigos próximos por 1 s. · N2 A chegada aplica lentidão em uma área maior por 2 s.

### Speed Boost

[[habilidade boost Speed Boost]]

 ![Speed Boost](../imagens/catalogo-runtime/carta-mobility_boost.png)

Aumenta a velocidade em 50% por 3 s e remove lentidões atuais.

- Recarga base 12 s · Duração ou atraso 3 s · Desbloqueio 30 ecos
- ID `boost`

- **endurance** — N1 O impulso dura 1 s a mais. · N2 O impulso dura 2 s a mais.
- **breakaway** — N1 Começa com +85% de velocidade por 1 s. · N2 Também resiste a novas lentidões durante o primeiro segundo.

### Echo Recall

[[habilidade recall Echo Recall]]

 ![Echo Recall](../imagens/catalogo-runtime/carta-mobility_recall.png)

Marca a posição e retorna a ela após 2 s.

- Recarga base 16 s · Duração ou atraso 2 s · Desbloqueio 40 ecos
- ID `recall`

- **ember** — N1 O retorno deixa fogo pelo caminho desobstruído. · N2 O fogo dura mais tempo e queima com mais força.
- **frost** — N1 O retorno aplica lentidão gélida aos inimigos no caminho desobstruído. · N2 O retorno também causa dano de gelo.

### Repulse

[[habilidade repulse Repulse]]

 ![Repulse](../imagens/catalogo-runtime/carta-mobility_repulse.png)

Dá um passo à frente e empurra inimigos próximos.

- Recarga base 14 s · Alcance base 45 px · Desbloqueio 35 ecos
- ID `repulse`

- **shockwave** — N1 Empurra os inimigos mais longe. · N2 Também atordoa brevemente inimigos comuns.
- **deflection** — N1 Destrói projéteis hostis comuns próximos. · N2 Aumenta o raio de limpeza de projéteis.

### Phase Walk

[[habilidade phase Phase Walk]]

 ![Phase Walk](../imagens/catalogo-runtime/carta-mobility_phase.png)

Permite atravessar inimigos e fios e romper correntes. Disparos e áreas ainda causam dano.

- Recarga base 18 s · Duração ou atraso 1,5 s · Desbloqueio 45 ecos
- ID `phase`

- **purification** — N1 Remove lentidões atuais ao ativar. · N2 Também remove efeitos contínuos nocivos ao ativar.
- **passage** — N1 A travessia dura 0,5 s a mais. · N2 Também concede +20% de velocidade durante o efeito.

<!-- /catálogo-runtime -->
