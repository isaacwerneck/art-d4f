# Mago

Protagonista jogável do Dungeon for Fun. **Mago** é o nome provisório.

## Identidade e papel no mundo

O passado e as motivações do protagonista ficam em [História](historia.md#personagens).

**Observado na build 3e7081c.** O chapéu azul ajudava a localizar o personagem. Veja o [diagnóstico da build](diagnostico-build-local.md).

**Em aberto.** Quem é o protagonista, por que ele entra na arena e quais traços do personagem atual você quer preservar?

## Aparência e silhueta

**No código local.** O jogo registra o atlas Tattermage v8 como candidato ativo em `rendering/uiSystem.js`. O visor abre nesse sprite e permite comparar os candidatos e a referência com manifesto no acervo.

**Em aberto.** Definir os traços que identificam o Mago de frente, de costas e de perfil. Escolher chapéu, roupa, equipamentos visíveis e paleta com o personagem na escala da partida. Consulte a [direção de arte](referencias-pinterest.md#direcao-visual).

## Movimento e controles

**No código local.** Estado do jogador e movimento estão em `entities/player.js` e `entities/playerLocomotion.js`. As ações de mobilidade equipáveis têm inventário próprio em [Habilidades](habilidades.md).

**Em aberto.** Definir a sensação desejada para andar, parar, mudar de direção e mirar.

## Combate e equipamentos

**No código local.** `entities/player.js` desenha as armas em camadas separadas do corpo. `gameplay/combatMotion.js` controla a pose de ataque e a recuperação de cada arma. Consulte [Armas](armas.md), [Habilidades](habilidades.md) e [Progressão](progressao.md) para as regras de cada sistema.

**Em aberto.** Definir o estilo de combate do Mago e o que precisa distinguir visualmente preparação, golpe e recuperação.

## Sprite e animações

| Estado | Como aparece no visor |
| --- | --- |
| Andando | Quatro quadros por direção no atlas Tattermage v8. |
| Idle | Dois quadros por direção no atlas Tattermage v8. |
| Correndo | Prévia do ciclo de caminhada acelerado. O atlas v8 tem ciclos próprios para caminhada e idle. |
| Atacando | Sprite em repouso com a arma animada pelas poses do código do jogo. A arma é selecionável. |
| Tomando dano | Flash de cor aplicado ao sprite em repouso, seguindo a coloração de dano do código do personagem. |

**Em aberto.** Decidir quais ações merecem quadros próprios e quais funcionam como efeitos ou camadas. Consulte os [estudos de animação](tecnicas-para-estudo.md#animacao-e-efeitos).

## Sons e feedback

**Em aberto.** Definir como o Mago comunica ataque, acerto, dano e ativação de habilidade por movimento, efeito e som. Consulte [Áudio](audio.md).
