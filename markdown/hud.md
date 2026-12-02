# HUD da partida

## Vida, experiência e equipamento

- **No código local (`rendering/combatHUD.js`):** exibe os blocos principais da partida (escala ajustável de `85%` a `115%` em [Menus → Opções](menus.md#opcoes-acessibilidade-e-controles)):
  - **Vida e alerta crítico:** barra e contador numérico no topo esquerdo; muda para destaque de perigo quando a vida cai para `≤ 25%`.
  - **Onda e ritmo:** painel central superior com número da onda e dica dinâmica (`First/Next wave in Xs`, `Next wave after hazard ends`, reforços restantes ou `Wave cleared`).
  - **Relógio e FPS:** cronômetro contínuo no topo direito e contador opcional de `FPS` quando ativado nas opções.
  - **Experiência e nível:** painel inferior esquerdo com ícone de alma, nível atual, progresso de XP e barra animada.
  - **Slots de armas e mobilidade:** grade inferior direita para até `4` armas ativas (marca `★` quando evoluída em `Might 6 / Rhythm 4 / Split 3`) e visores de recarga das habilidades de mobilidade (`gameplay/mobility.js`).
  - **Estados ativos:** lista até `4` estados simultâneos abaixo da barra de vida (`BOUND`, `SNARED`, `WET`, `SHALLOW WATER`, `GUARDED`, `PARRY READY/ACTIVE/recarga`, boosts de vasos, `GLASS STEP`, `HASTE`, maldições ativas e cargas de `REROLL`); estados excedentes ficam consultáveis na tela de pausa.
- **Capturas de cena em arena:** veja os exemplos de combate e HUD nos três biomas em [Mundo](mundo.md#mundo-cenas-dos-biomas).

## Alertas e informações temporárias

- **Dica contextual de ação:** barra central inferior indica se o ataque básico está pronto/em recarga ou solicita a tecla de interação (`E`) ao aproximar-se do mercador.
- **Indicador do Mercador (`Bargainer`):** painel com seta direcional dourada abaixo do relógio aponta para a posição de [The Quiet Bargainer](mundo.md#mercador-em-partida-the-quiet-bargainer) enquanto ele aguarda na arena.
- **Ensino contextual (`gameplay/guidance.js`):** caixa acima do painel de XP exibe a instrução única da primeira aparição de ameaças especiais ou armas de fio. Veja [Ensino contextual em run](jogabilidade.md#ensino-contextual-em-run).
- **Ameaças fora da câmera (`approachingThreats`):** até `4` setas vermelhas nas bordas da tela sinalizam projéteis hostis em rota de colisão vindos de fora do campo de visão (ignorando ossos rosa coletáveis).
- **Em aberto:** validar em playtest se há necessidade de sinais visuais extras no personagem para carregamento de ataque e coleta de osso rosa sem poluir ondas densas. Veja [Como a arte comunica as regras](jogabilidade.md#como-a-arte-comunica-as-regras).

## Animação de subida de nível

### Sigilo de subida de nível

[[sprite hud-sigilo-nivel Sigilo de subida de nível]]

Efeito visual disparado quando o jogador sobe de nível.
