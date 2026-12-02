# Dungeon for Fun · Documentação do Jogo (`art-d4f`)

Site local e GDD em Markdown do **Dungeon for Fun**, organizado por estudos de arte e documentação de sistemas do jogo.

## Estrutura do repositório

- `markdown/` — Fonte de todo o conteúdo textual (GDD, fichas, direção visual, técnicas e inventário).
- `imagens/fichas/` — Imagens das 154 fichas de referência (`001`–`157`).
- `imagens/personagens/` — Conceitos finais aprovados, espaço de *Stylesheets* (turnarounds), fontes `.aseprite`, spritesheets e prévias da dupla e de cada protagonista.
- `imagens/catalogo-runtime/` — Capturas automáticas extraídas do jogo irmão `../dungeon4fun`.
- `scripts/` — Scripts de sincronização com `../dungeon4fun`.
- `_arquivo/` — Histórico de experimentos descartados e lições do que não repetir.

## Como abrir, editar e atualizar

- **Abrir com editor no Windows:** execute `abrir-relatorio.cmd` (ou `npm start`) e acesse `http://127.0.0.1:4178/`. As edições feitas pelo navegador salvam direto nos arquivos de `markdown/`.
- **Abrir sem servidor:** abra `index.html` diretamente no navegador (usa a cópia empacotada em `dados.js`).
- **Atualizar `dados.js` após editar Markdowns:** rode `npm run build:offline` (`node servidor.cjs --atualizar-copia`).
- **Sincronizar capturas e animações com `../dungeon4fun`:**
  - `npm run sync:mago`
  - `npm run sync:animacoes`
  - `npm run sync:catalogo` (adicione `-- --force --documentar` para regerar imagens e atualizar os blocos de inventário nos `.md`)
