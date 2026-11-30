# HUD da partida

## Vida, experiência e equipamento

**Observado na build 3e7081c.** O HUD mostrava vida, experiência, onda e equipamento. Consulte o [diagnóstico da build](diagnostico-build-local.md).

**No código local.** `rendering/combatHUD.js` define áreas para vida, experiência, armas, onda, relógio e estados.

## Alertas e informações temporárias

**Em aberto.** Decidir quais alertas precisam aparecer no momento do perigo, quais estados podem ficar no personagem e quais informações só devem surgir quando mudam. Relacionar cada alerta ao [inimigo](inimigos.md), à [habilidade](habilidades.md) ou à [onda](ondas.md) que o provoca.
