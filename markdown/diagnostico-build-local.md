# Diagnóstico da build atual

Estado observado no repositório irmão `../dungeon4fun` (tag `v1.6.0` — repaginação visual v1 — somada às alterações locais do modo offline verificadas em **01/12/2026**).

Consulte também a [proposta de jogabilidade](jogabilidade.md) e o [registro de trabalho do jogo](../dungeon4fun/knowledge/00-inicio/Registro%20de%20Trabalho.md).

## O que já evoluiu desde a build 3e7081c

- **Repaginação visual v1 concluída (`v1.6.0`):** menus de grama e marfim, painéis opacos, telas de Livro (*Book*), Legado (*Legacy*) e árvores de melhorias de arma e mobilidade integradas.
- **Três biomas implementados:** *Dusk Meadow*, *Mist Graveyard* e *Arcane Ruins* com iluminação e elementos de cenário próprios. Veja [Mundo](mundo.md).
- **Seleção de personagem e ataques básicos no offline:** o menu **Characters** permite escolher entre [Mago](personagem.md) (cajado com projétil azul reto) e [Cavaleiro](cavaleiro.md) (golpe 360° de *greatsword*), com 196 manifestos validados e 381/383 testes passando (as 2 pendências são de paridade online com `db-d4f`).

## Pontos em aberto para a repaginação v2

- **Personagens e Stylesheets:** concluir os *Model Sheets* definitivos em pixel art `1×` no Aseprite (**Versão B**) e atualizar as animações em `../dungeon4fun`. No **Cavaleiro**, o piloto de **Molde 3D Ortográfico → Pixel Art** foi validado (`IoU = 0.7964`, Gate 3 `4×` aprovado) e a **Versão B** estática já está montada em `imagens/personagens/cavaleiro/stylesheet.png` + `stylesheet.aseprite` (restam apenas o rig/animação modular). No **Mago**, o próximo passo é executar todo o fluxo `d4f-3d-mold-to-pixel` em `_arquivo/mago_3d_piloto/` a partir de `mago/conceito-final.png` (pré-contrato pronto em [personagem.md](personagem.md)) antes de fechar `mago/stylesheet.png` e revisar inimigos/biomas.
- **Inimigos em combate denso:** revisar a leitura noturna do *Wraith*, a clareza dos avisos dos *Costureiros* e a diferenciação visual/comportamental de ratos e morcegos.
- **Cenário e efeitos:** conferir margens de líquidos, texturas sob iluminação noturna e excesso de ruído visual quando há muitos projéteis simultâneos.
- **Fluxo online e playtest:** homologar migrações pendentes no servidor (`db-d4f`), revisar o destaque do ranking offline vazio no menu e rodar playtest de partida longa.
