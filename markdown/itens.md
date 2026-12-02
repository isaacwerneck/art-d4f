# Itens e coletáveis

Recompensas de chão cadastradas em `gameplay/eliteDrops.js` e vasos quebráveis da arena. Objetos ligados a mecânicas de inimigos (como o osso rosa) ficam em [Inimigos](inimigos.md#inimigos-projetil-pinkbone).

- **Em aberto:** decidir se haverá consumíveis/equipamentos extras no chão da arena e reforçar o destaque visual de cada coletável sobre o piso. Veja [Progressão](progressao.md).


<!-- catálogo-runtime -->

## Coletáveis de elite e chefe

Inventário do código local do jogo 1.6.0, balanceamento 6. As capturas foram feitas no renderizador do jogo em cenas preparadas.

| Ícone | Coletável | Regra |
| --- | --- | --- |
|  ![Cura de elite](../imagens/catalogo-runtime/item-heal.png) | Cura de elite | Recupera 25% da vida máxima, arredondados para cima, com mínimo de 2 e limite na vida máxima. Continua no chão se a vida estiver cheia. |
|  ![Experiência de elite](../imagens/catalogo-runtime/item-xp.png) | Experiência de elite | Concede 48 XP ao coletar. |
|  ![Nova rolagem](../imagens/catalogo-runtime/item-reroll.png) | Nova rolagem | Acrescenta uma carga, até três. No limite, converte-se em XP. |
|  ![Recompensa de chefe](../imagens/catalogo-runtime/item-boss.png) | Recompensa de chefe | Abre uma escolha rara ao coletar. |

Para o osso rosa em voo, consulte [ficha do Esqueleto rosa](inimigos.md#inimigos-projetil-pinkbone).


<!-- recompensas-de-vasos -->

## Recompensas de vasos

No código local, o vaso tem 2 de vida e a coleta exige chegar a até 14 px do vaso quebrado.

| Ícone | Recompensa | Efeito |
| --- | --- | --- |
|  ![Cura](../imagens/catalogo-runtime/vaso-heal.png) | Cura | Recupera 3 de vida. Fica no chão se a vida estiver cheia. |
|  ![Experiência](../imagens/catalogo-runtime/vaso-xp.png) | Experiência | Concede 12 XP. |
|  ![Ecos](../imagens/catalogo-runtime/vaso-echoes.png) | Ecos | Concede até 2 ecos, limitados a 20 ecos de vasos na partida. Quando já está no limite, concede 12 XP. |
|  ![Dano](../imagens/catalogo-runtime/vaso-damage.png) | Dano | Aumenta o dano causado em 30% por 10 s. |
|  ![Velocidade](../imagens/catalogo-runtime/vaso-speed.png) | Velocidade | Aumenta a velocidade de movimento em 25% por 10 s. |
|  ![Disparo](../imagens/catalogo-runtime/vaso-shots.png) | Disparo | A recarga dos disparos avança 25% mais rápido por 10 s. |

## Experiência de inimigos

 ![Partícula de XP](../imagens/catalogo-runtime/item-enemy-xp.png)

Os inimigos concedem XP conforme o [elenco](inimigos.md#inimigos-elenco-do-runtime). A partícula de XP é o efeito dessa recompensa.

### Animação da alma de XP

[[sprite itens-alma-xp Animação da alma de XP]]

Veja o efeito em voo e na chegada ao HUD.
