# Menus e navegação

## Entrada e fluxo principal

- **No código local (`menu/state.js`, `menu/mainMenu.js`, `menu/characterSelect.js`):** telas de entrada, menu principal, seleção offline de personagens (**Characters**), pausa (`menu/pause.js`), configurações (`menu/config.js`), Livro (*Book*), Perfil e Legado (*Legacy*).
- **Seleção de personagem (offline):** **Characters** alterna entre [Mago](personagem.md) e [Cavaleiro](cavaleiro.md) com prévia da arma própria e salva `selectedCharacterId` no perfil.
- **Diagnóstico pendente:** no menu offline, o painel de ranking vazio ainda ocupa destaque visual demais ao lado de **New Run**. Veja [Diagnóstico da build](diagnostico-build-local.md).

## Fluxo planejado de início de partida

1. Abrir o menu, escolher o personagem em **Characters** e ajustar compras/especializações no **Livro** ou **Legado**.
2. Clicar em **Play**, escolher um mapa liberado e selecionar um desafio liberado (veja [Desbloqueio de mapas](progressao.md#desbloqueio-de-mapas-e-desafios)).
3. Entrar direto na arena de sobrevivência.

**Em aberto:** definir como o **Livro** apresentará as compras de personagens/itens desbloqueados por **Conquistas** e unificar visualmente os menus com a identidade de arte v2.

## Opções, acessibilidade e controles

- **No código local (`menu/config.js`, `runtime/input.js`):** tela de **Options** organizada em 3 abas e salva localmente:
  - **Display & feel:** resoluções `800 × 450`, `1280 × 720` e `1920 × 1080`, modo **Fullscreen** (ambos com confirmação e reversão automática em contagem regressiva), escala do HUD (`85%`–`115%`), **Reduced motion** (acessibilidade que suprime oscilações, deslocamentos decorativos de UI e partículas ambientais preservando toda a leitura mecânica), **Effect intensity** (`25%`–`100%`) e **Show FPS**.
  - **Audio:** controles independentes de **Music volume** (`0%`–`100%`), **Sound effects** (`0%`–`100%`) e alternador **Mute music**.
  - **Controls:** remapeamento das `7` ações (`Move up` `W`, `Move down` `S`, `Move left` `A`, `Move right` `D`, `Basic attack` `SPACE`, `Interact` `E` e `Mobility skill` `Q`, trocando automaticamente bindings duplicados e permitindo cancelar com `ESC`; setas direcionais também seguem válidas para movimento), além do alternador **Developer mode**.

## Recursos do menu, Livro e Perfil

- **Menu principal (`menu/mainMenu.js`):** além de **New Run**, **Characters** (offline), **Legacy**, **Book**, **Options**, **Profile** e **Exit** (com modal de confirmação), conta com modal de **Feedback** in-game (mensagens de `4` a `140` caracteres) e painel de **Leaderboard** (`Hall of Echoes`) no modo online.
- **Livro / Arquivo (`menu/book.js`):** organizado em `4` abas — **UPGRADES**, **WEAPONS**, **ENEMIES** e **MOBILITY** — com busca por texto (`Ctrl+F`), filtro de raridade (`F` na aba de upgrades) e abertura direta das árvores de especialização ao selecionar uma arma ou habilidade de mobilidade.
- **Perfil (`menu/profile.js`, `menu/runHistory.js`):** exibe personagem atual, armas equipadas, histórico das últimas `50` runs (local ou online), código de recuperação/senha temporária e opção **Change Password** (no modo online).


<!-- catálogo-runtime -->

## Telas capturadas

Inventário do código local do jogo 1.6.0, balanceamento 6. As capturas foram feitas no renderizador do jogo em cenas preparadas.

![Arquivo · cartas](../imagens/catalogo-runtime/cena-archive-cards-800x450.png)

![Arquivo · detalhe de mobilidade](../imagens/catalogo-runtime/cena-archive-hover-800x450.png)

![Arquivo · habilidades de mobilidade](../imagens/catalogo-runtime/cena-archive-mobility-800x450.png)

![Arquivo · inimigos](../imagens/catalogo-runtime/cena-book-enemies-800x450.png)

![Arquivo · armas](../imagens/catalogo-runtime/cena-book-weapons-800x450.png)

![Tela de entrada](../imagens/catalogo-runtime/cena-login-800x450.png)

![Menu principal](../imagens/catalogo-runtime/cena-menu-800x450.png)

![Árvore de mobilidade](../imagens/catalogo-runtime/cena-mobility-tree-800x450.png)

![Ramo em destaque na árvore de mobilidade](../imagens/catalogo-runtime/cena-mobility-tree-hover-800x450.png)

![Opções](../imagens/catalogo-runtime/cena-options-800x450.png)

![Opções · movimento reduzido](../imagens/catalogo-runtime/cena-options-reduced-800x450.png)

![Tela de pausa](../imagens/catalogo-runtime/cena-pause-800x450.png)

![Perfil](../imagens/catalogo-runtime/cena-profile-800x450.png)

![Fim da partida](../imagens/catalogo-runtime/cena-run-ended-800x450.png)

![Árvore de especialização de arma](../imagens/catalogo-runtime/cena-weapon-tree-800x450.png)

![Especialização de arma adquirida](../imagens/catalogo-runtime/cena-weapon-tree-owned-800x450.png)
