# Visão geral do jogo

Este inventário reúne o estado atual de cada sistema do Dungeon for Fun e o que ainda está em aberto. As regras centrais de combate e fluxo ficam em [Jogabilidade](jogabilidade.md).

## Como ler o status dos registros

- **No código local:** sistema ou valor conferido diretamente nos arquivos de `../dungeon4fun` (`v1.6.0` + modo offline atual).
- **Direção definida / Aprovado:** escolha fechada de design ou arte.
- **Proposta / Em aberto:** hipótese em discussão ou definição pendente.

## Sistemas do jogo

- **Elenco:** [Mago](personagem.md) e [Cavaleiro](cavaleiro.md) (com área reservada para *Stylesheets* / *Turnarounds*).
- **Narrativa e mundo:** [História](historia.md) e [Mundo](mundo.md).
- **Combate e conteúdo:** [Habilidades](habilidades.md), [Armas](armas.md), [Cartas](cartas.md), [Inimigos](inimigos.md), [Itens](itens.md) e [Ondas](ondas.md).
- **Progressão e interface:** [Progressão](progressao.md), [Menus](menus.md), [HUD](hud.md) e [Áudio](audio.md).

## Estratégia atual de desenvolvimento

- **Offline primeiro:** novos personagens, ataques e melhorias são implementados e validados primeiro no modo offline (`node main.js`). A homologação online e a sincronização de preços/especializações com o backend `db-d4f` ficam para a etapa seguinte. Veja [Tecnologias](tecnologias.md) e [Diagnóstico da build atual](diagnostico-build-local.md).
