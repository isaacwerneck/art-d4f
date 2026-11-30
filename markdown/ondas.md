# Ondas e encontros

O que as ondas representam dentro do mundo fica em [História](historia.md#monstros-e-ondas).

## Composição e introdução de ameaças

**No código local.** `gameplay/wave.js` define composição, fila de surgimento e ondas de introdução para inimigos especiais. A composição base começa com ratos e passa a incluir morcegos na segunda onda.

## Ritmo e dificuldade

**No código local.** O mesmo módulo define estados, intervalos e regras de contagem para a próxima onda.

**Em aberto.** Escolher o que a primeira onda ensina, quando acrescentar outro papel e quando combinar ameaças. Consulte [Combinação de inimigos](jogabilidade.md#combinacao-de-inimigos).

## Encontros na arena

**No código local.** Há módulos para encontros e pontos táticos em `world/encounters.js` e `world/tacticalSites.js`. Relacionar cada encontro a um lugar em [Mundo](mundo.md) quando seu papel estiver definido.
