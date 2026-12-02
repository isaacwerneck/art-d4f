# Tecnologias e fluxo de produção

Ferramentas, scripts e validações usados no desenvolvimento do Dungeon for Fun e na manutenção desta documentação.

## Stack do jogo (`../dungeon4fun`)

- **Engine e linguagem:** JavaScript (CommonJS) com **raylib** (`^0.14.0`).
- **Empacotamento:** `caxa` para gerar o executável Windows (`dist/dungeon4fun.exe`).
- **Comandos de validação no diretório do jogo:**

| Comando | O que verifica |
| :--- | :--- |
| `npm test` | Regras de gameplay, contratos de runtime e paridade com `db-d4f` |
| `npm run validate:art` | Integridade dos 196+ manifestos e spritesheets do jogo |
| `npm run build` | Empacotamento Windows em `dist/dungeon4fun.exe` |

> **Decisão atual (offline primeiro):** novas mecânicas e personagens são desenvolvidos e validados primeiro no modo offline; a sincronização de preços, conquistas e salvamento com o backend (`db-d4f`) entra na etapa online seguinte.

## Produção de arte e sprites

- **Aseprite + CLI:** editor oficial para criar, revisar e exportar spritesheets PNG, prévias GIF e metadados JSON (`--sheet`, `--data`), com apoio de scripts Lua pela CLI quando a automação de poses ajuda. Siga o [Manual de Identidade Visual](tecnicas-para-estudo.md#4-regras-de-producao-na-grade-de-pixels) e o [Manual de Animação & VFX](animacao-vfx.md#2-pipeline-no-aseprite-lua-mcp).
- **Curadoria e estudo:** [Pinterest do projeto](referencias-pinterest.md) (150 fichas catalogadas) e [Lospec](https://lospec.com/pixel-art-tutorials/) para estudo de paletas e rampas.
- **Geração e rascunho de props:** `generating-dot-assets` pode ser usado para rascunhos experimentais de ícones/props antes do polimento manual no Aseprite (sempre em destino novo até aprovação).

## Sincronização deste site (`art-d4f`)

Os scripts em `scripts/` leem o repositório irmão `../dungeon4fun` para manter o catálogo visual atualizado sem alterar o código do jogo:

| Comando | O que faz |
| :--- | :--- |
| `npm start` / `abrir-relatorio.cmd` | Sobe o servidor local em `http://127.0.0.1:4178/` com edição dos Markdowns |
| `npm run sync:mago` | Atualiza `imagens/mago.json` com modelos e poses de armas do jogo |
| `npm run sync:animacoes` | Atualiza `imagens/animacoes.json` com spritesheets de inimigos, VFX e mundo |
| `npm run sync:catalogo` | Gera capturas de ícones, ataques e cenas em `imagens/catalogo-runtime/` (use `-- --force` para regerar PNGs existentes e `-- --documentar` para atualizar blocos automáticos) |
| `npm run build:offline` | Regenera `dados.js` para consulta estática abrindo `index.html` direto |

## Skills por tarefa

As regras completas de escolha de skills e organização do GDD ficam em [AGENTS.md](../AGENTS.md). Resumo prático:
- **GDD e decisões:** `game-docs`
- **Direção visual e leitura:** `directing-game-visuals` · `auditing-game-screen-readability` · `create-game-assets`
- **Sprites e animação:** `pixel-art-sprites` · `aseprite:animate` · `generating-dot-assets`
- **Combate, IA e feeling:** `game-ai` · `game-feel` · `physics-tuning` · `implementing-gameplay-invariants` · `evaluating-gameplay-balance`
- **Mapas e interface:** `level-design` · `procedural-gen` · `game-ui-ux` · `input-systems`
- **Áudio:** `game-audio-director` · `audio-design`
