# Visão geral do jogo

Use este inventário para entender o que existe no Dungeon for Fun e decidir o que fica, o que muda e o que sai. A proposta de partida e as regras discutidas continuam em [Jogabilidade](jogabilidade.md).

## Estado de cada registro

- **No código local** significa que o sistema ou cadastro aparece no arquivo indicado.
- **Observado em build** identifica algo visto em uma versão específica. Consulte o [diagnóstico da build 3e7081c](diagnostico-build-local.md).
- **Em aberto** identifica uma escolha pendente. **Proposta** identifica uma opção que ainda precisa ser avaliada.

## Sistemas do jogo

- [História](historia.md) reúne a cronologia, o passado do mundo e a lore dos personagens.
- [Personagem](personagem.md), [Habilidades](habilidades.md) e [Armas](armas.md) descrevem o que o jogador pode fazer.
- [Inimigos](inimigos.md), [Ondas](ondas.md) e [Mundo](mundo.md) descrevem as ameaças, os encontros e os lugares em que eles acontecem.
- [Cartas](cartas.md), [Itens](itens.md) e [Progressão](progressao.md) registram escolhas, recompensas e desbloqueios.
- [HUD](hud.md), [Menus](menus.md) e [Áudio](audio.md) registram o que o jogo mostra e o que comunica pelo som.

## Primeira conversa

Escolher o que preservar no personagem e no começo da partida. Depois, descrever um inimigo e duas armas pela decisão que cada um provoca. Isso dá um caso concreto para conversar sobre sprites, animações, interface e som.

**Decisão de implementação — offline primeiro.** Desenvolver e validar o jogo no modo offline. Depois, tratar o modo online e o salvamento em banco de dados, com a atualização do servidor por último. A sincronização de preços, recompensas e especializações com o `db-d4f` fica para essa etapa. Consulte [Validação e build](tecnologias.md#validação-e-build) para interpretar os testes durante o trabalho offline.
