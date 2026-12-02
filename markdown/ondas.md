# Ondas e encontros

O contexto narrativo das ondas fica em [História](historia.md#monstros-ondas-e-pontos-em-aberto) e a lógica de interação entre papéis em [Jogabilidade](jogabilidade.md#combinacao-de-inimigos).

## Estrutura e ritmo no código

- **No código local (`gameplay/wave.js`, `gameplay/combatDirector.js`, `world/encounters.js`, `world/tacticalSites.js`):** define a composição base, cadência (`First steps`, `New threat`, `Encirclement`, `Breathing room`, `Pursuit`, `Crossfire`) e eventos da arena.
- **Limites e encontros por onda:** o teto de inimigos vivos (`min(72, 20 + 4 × onda)`), os slots simultâneos de preparação de ataques (`1` nas ondas `1–4`, `2` nas `5–10`, `3` na `11+`) e os combos coordenados a partir da onda `5` ficam no [Diretor de Combate](jogabilidade.md#diretor-de-combate). Os perigos da arena e o ritmo de chegada do mercador (onda inicial `3–5`, depois a cada `4–6` ondas) ficam em [Mundo](mundo.md#encontros-estruturas-e-perigos-da-arena).
- **Em aberto:** ajustar o que a onda 1 ensina ao jogador e revisar o escalonamento de combinações de ameaças após validar os personagens básicos.


<!-- composicao-runtime -->

## Composição de referência

Exemplos da composição base calculada no código local em `gameplay/wave.js`. Eventos de arena, elites e chefes podem acrescentar ameaças durante a partida.

| Onda | Ritmo | Inimigos da fila base |
| --- | --- | --- |
| 1 | First steps | Rato ×6 |
| 2 | First steps | Rato ×8, Morcego ×2 |
| 3 | First steps | Rato ×9, Morcego ×2, Slime ×2 |
| 4 | First steps | Rato ×11, Morcego ×2, Slime ×2, Esqueleto ×2 |
| 5 | New threat | Rato ×12, Morcego ×3, Slime ×2, Esqueleto ×2, Costureiro ×1 |
| 6 | Encirclement | Rato ×12, Morcego ×3, Slime ×5, Esqueleto ×2, Peixe ×2, Costureiro ×1 |
| 7 | New threat | Rato ×16, Morcego ×5, Slime ×3, Esqueleto ×3, Esqueleto rosa ×2, Peixe ×2, Peregrino Oco ×1 |
| 8 | Breathing room | Rato ×13, Morcego ×5, Slime ×5, Esqueleto ×3, Esqueleto rosa ×2, Peixe ×2, Espectro ×2, Costureiro ×1, Peregrino Oco ×1 |
| 9 | New threat | Rato ×20, Morcego ×7, Slime ×5, Esqueleto ×5, Esqueleto rosa ×2, Peixe ×4, Espectro ×2, Golem ×2, Carcereiro das Correntes ×1 |
| 10 | Encirclement | Rato ×18, Morcego ×7, Slime ×8, Esqueleto ×5, Esqueleto rosa ×2, Peixe ×4, Espectro ×2, Golem ×2, Costureiro ×1, Peregrino Oco ×1, Carcereiro das Correntes ×1 |
| 11 | New threat | Rato ×25, Morcego ×9, Slime ×7, Esqueleto ×7, Esqueleto rosa ×4, Peixe ×4, Espectro ×2, Golem ×2, Costureiro Detonador ×1 |
| 12 | Breathing room | Rato ×18, Morcego ×9, Slime ×8, Esqueleto ×6, Esqueleto rosa ×4, Peixe ×5, Espectro ×4, Golem ×2, Costureiro ×1, Peregrino Oco ×1, Carcereiro das Correntes ×1, Costureiro Detonador ×1 |
| 13 | New threat | Rato ×30, Morcego ×11, Slime ×10, Esqueleto ×10, Esqueleto rosa ×4, Peixe ×6, Espectro ×4, Golem ×2, Costureiro Cortante ×1 |
| 14 | Encirclement | Rato ×25, Morcego ×12, Slime ×14, Esqueleto ×10, Esqueleto rosa ×6, Peixe ×6, Espectro ×4, Golem ×4, Costureiro ×1, Peregrino Oco ×2, Carcereiro das Correntes ×1, Costureiro Detonador ×1 |
| 15 | New threat | Rato ×36, Morcego ×14, Slime ×12, Esqueleto ×12, Esqueleto rosa ×6, Peixe ×8, Espectro ×4, Golem ×4, Costureiro Pendular ×1 |
| 16 | Breathing room | Rato ×26, Morcego ×14, Slime ×12, Esqueleto ×9, Esqueleto rosa ×6, Peixe ×6, Espectro ×6, Golem ×4, Costureiro ×1, Peregrino Oco ×2, Carcereiro das Correntes ×1, Costureiro Cortante ×1 |
| 17 | Pursuit | Rato ×40, Morcego ×17, Slime ×13, Esqueleto ×9, Esqueleto rosa ×9, Peixe ×9, Espectro ×7, Golem ×5, Costureiro ×2, Peregrino Oco ×2, Carcereiro das Correntes ×2, Costureiro Pendular ×1 |
| 18 | Encirclement | Rato ×35, Morcego ×17, Slime ×19, Esqueleto ×15, Esqueleto rosa ×9, Peixe ×11, Espectro ×7, Golem ×5, Costureiro ×2, Peregrino Oco ×2, Carcereiro das Correntes ×2, Costureiro Detonador ×1 |
| 19 | Crossfire | Rato ×39, Morcego ×20, Slime ×16, Esqueleto ×16, Esqueleto rosa ×9, Peixe ×15, Espectro ×7, Golem ×7, Costureiro ×2, Peregrino Oco ×2, Carcereiro das Correntes ×2, Costureiro Cortante ×1 |
| 20 | Breathing room | Rato ×34, Morcego ×20, Slime ×18, Esqueleto ×13, Esqueleto rosa ×9, Peixe ×10, Espectro ×9, Golem ×7, Costureiro ×2, Peregrino Oco ×2, Carcereiro das Correntes ×2, Costureiro Pendular ×1 |
