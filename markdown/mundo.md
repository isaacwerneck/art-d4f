# Mundo, arenas e biomas

## Universo e identidade dos lugares

O passado do mundo e as causas do seu estado atual ficam em [História](historia.md#mundo).

**Em aberto.** Definir onde o personagem está, por que as criaturas coexistem e o que muda de um lugar para outro. Escolher primeiro o lugar onde a partida começa e o que o jogador vai lembrar dele.

## Biomas cadastrados

**No código local.** `world/biomeRegistry.js` lista Dusk Meadow, Mist Graveyard e Arcane Ruins. A progressão entre biomas tem código em `world/biomeProgression.js`.

## Arenas, terreno e rotas

**No código local.** `world/map.js` e `world/proceduralWorld.js` dão pontos de partida para inventariar o terreno e sua geração. As escolhas de caminho, marcos e custos estão na [fórmula da arena](jogabilidade.md#formula-da-arena).

**Em aberto.** Definir quais lugares e elementos precisam existir antes de fechar a arte de cada bioma.
