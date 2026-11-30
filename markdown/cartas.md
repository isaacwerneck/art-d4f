# Cartas

## Aquisição e melhorias de armas

**No código local.** `gameplay/cards/cardEngine.js` distingue cartas que introduzem um tipo de disparo e cartas que melhoram armas. As famílias e o papel dos disparos ficam em [Armas](armas.md).

## Sustentação e efeitos passivos

**No código local.** O mesmo módulo reconhece cura, armadura, regeneração, roubo de vida e vida máxima como sustentação. Os efeitos que mudam a ação do jogador têm exemplos em [Habilidades](habilidades.md).

## Maldições e trocas

**No código local.** `gameplay/cards/expansionCards.js` define maldições com benefício e custo durante a partida. `gameplay/merchantTrade.js` prevê ofertas ligadas a sacrifício de vida máxima, perda de nível de carta ou aceitação de uma maldição.

**Em aberto.** Quais escolhas devem alterar o jeito de jogar e quais podem continuar como melhorias numéricas?
