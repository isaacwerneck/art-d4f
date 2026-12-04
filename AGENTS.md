# Dungeon for Fun · Documentação, GDD e Direção de Arte (`art-d4f`)

Repositório mestre de design, direção visual, catálogo de referências, *Stylesheets* de personagens e site local do **Dungeon for Fun**.

- **Os arquivos em `markdown/` são a fonte única da verdade de design** para você e para qualquer agente de IA (Codex ou Antigravity).
- O código jogável e notas estritamente técnicas/ADRs ficam no repositório irmão `../dungeon4fun`.

## Roteiro obrigatório de início de sessão (para qualquer IA)

Ao iniciar uma nova conversa ou antes de propor arte, mecânica ou código novo, leia nesta ordem para nunca perder o fio da meada:
1. **Este `AGENTS.md`** — regras, skills disponíveis e mapa de documentos.
2. **[Visão geral do jogo](markdown/jogo.md)** e **[Diagnóstico da build atual](markdown/diagnostico-build-local.md)** — estado atual verificado do jogo e prioridades abertas.
3. **Os 2 Manuais Oficiais** antes de criar qualquer asset visual ou animação:
   - [Manual de Identidade Visual e Sprites](markdown/tecnicas-para-estudo.md)
   - [Manual de Animação, Timing e VFX](markdown/animacao-vfx.md)
4. **O documento do sistema em foco** (`personagem.md`, `cavaleiro.md`, `inimigos.md`, `mundo.md`, etc.) e, se a tarefa envolver código/runtime, `../dungeon4fun/knowledge/00-inicio/Registro de Trabalho.md`.

## Foco atual do projeto (onde paramos)

- **Protagonistas:** arte final `1×` da dupla **Mago e Cavaleiro** aprovada (`imagens/personagens/dupla/mago-e-cavaleiro-final.jpg`, `mago/conceito-final.png` `100×170` e `cavaleiro/base-recortada.png` `113×175`). Ambos já possuem seleção e ataque básico próprio no modo offline de `../dungeon4fun`.
- **Stylesheets (ponto exato onde paramos):**
  - **Cavaleiro (Stylesheet Versão B `1×` concluída e aprovada no Gate 4):** turnaround completo nas 4 vistas (`FRONT`, `BACK`, `LEFT`, `RIGHT`, `150×178` por vista, paleta oficial de 16 cores) construído pelo piloto **Molde 3D Ortográfico → Pixel Art** (`Blender 4.5.10 LTS` headless + `codex-bridge` + `Aseprite MCP`, skill `.agents/skills/d4f-3d-mold-to-pixel/SKILL.md`), aprovado no Gate 3 (`4×`, `C1..C5 = PASS`) e montado em `imagens/personagens/cavaleiro/stylesheet.png` + `stylesheet.aseprite` (experimentos em `_arquivo/cavaleiro_3d_piloto/`). Pendente apenas o rig/animação modular para `../dungeon4fun`.
  - **Mago (próximo passo preparado em novo chat):** executar **todo o processo de Molde 3D Ortográfico → Pixel Art (`d4f-3d-mold-to-pixel`)** em `_arquivo/mago_3d_piloto/` usando `imagens/personagens/mago/conceito-final.png` (`400×682`, `4×` de `100×170`) como âncora `FRONT`, com ficha de lateralidade e pré-contrato métrico já prontos em `markdown/personagem.md`, antes de fechar `imagens/personagens/mago/stylesheet.png` + `.aseprite`. (`_arquivo/mago_wip/` fica preservado como estudo anterior.)

## Divisão de responsabilidade entre os repositórios

| Repositório | O que guarda |
| :--- | :--- |
| **`art-d4f` (este repo)** | GDD, design de combate, história, manuais de arte/animação, catálogo de referências (`fichas.md`), *Stylesheets* de personagens e site local. |
| **`../dungeon4fun`** | Código JS/raylib, manifestos de runtime (`assets/manifests/`), testes, build Windows e notas técnicas/ADRs em `knowledge/`. |

## Mapa completo dos documentos (`markdown/`)

### Modo Estudos e Direção de Arte
| Arquivo | Assunto | Aba no site |
| :--- | :--- | :--- |
| `markdown/fichas.md` | Catálogo das 154 referências visuais (`001`–`157` em `imagens/fichas/`) | Fichas |
| `markdown/jogabilidade.md` | Proposta, pilares, parry, diretor de combate, status e prioridades | Jogabilidade |
| `markdown/tecnicas-para-estudo.md` | **Manual de Identidade Visual e Criação de Sprites** | Técnicas |
| `markdown/animacao-vfx.md` | **Manual de Animação, Timing e VFX** | Animação & VFX |
| `markdown/diagnostico-build-local.md` | Estado verificado na build atual e pendências v2 | Técnicas → Diagnóstico |
| `markdown/referencias-pinterest.md` | Direção visual e padrões extraídos das fichas | Referências |
| `markdown/tecnologias.md` | Stack, scripts de sincronização e ferramentas reais | Tecnologias |

### Modo Documentação do Jogo
| Arquivo | Assunto | Aba no site |
| :--- | :--- | :--- |
| `markdown/jogo.md` | Visão geral e status dos sistemas | Visão geral |
| `markdown/historia.md` | Cronologia, mundo e motivações | História |
| `markdown/personagem.md` | Mago (conceito final, stylesheet/paleta, combate e sprite) | Personagens → Mago |
| `markdown/cavaleiro.md` | Cavaleiro (conceito final, stylesheet/paleta, combate e sprite) | Personagens → Cavaleiro |
| `markdown/hud.md` | HUD da partida e feedback de nível | HUD |
| `markdown/menus.md` | Telas, opções, acessibilidade, controles e seleção offline | Menus |
| `markdown/inimigos.md` | Elenco completo (15 inimigos), comportamento e visores | Inimigos |
| `markdown/habilidades.md` | Habilidades de mobilidade equipáveis e especializações | Habilidades |
| `markdown/armas.md` | Ataques básicos, catálogo de 15 armas e ramos | Armas |
| `markdown/cartas.md` | Ofertas de level-up, maldições e Mercador em partida | Cartas |
| `markdown/itens.md` | Coletáveis de elite, chefe e vasos | Itens |
| `markdown/ondas.md` | Ritmo e composição base de ondas | Ondas |
| `markdown/progressao.md` | Ecos, fórmula/tetos, Legado, Conquistas e mapas | Progressão |
| `markdown/mundo.md` | Biomas, ciclo dia/noite, encontros/casulos/torretas e mundo | Mundo |
| `markdown/audio.md` | Trilha, ambiência e feedback sonoro | Áudio |

## Regras para editar, criar e organizar

1. **Fonte única de verdade:** registre cada regra ou decisão em apenas um documento e use links a partir dos outros. Não duplique listas de perguntas, críticas antigas nem capturas repetidas entre abas.
2. **Fatos conferidos no código:** antes de afirmar que algo existe ou falta no jogo, confira `../dungeon4fun` (`knowledge/00-inicio/Registro de Trabalho.md` e módulos correspondentes). Marque claramente o que é **No código local**, **Aprovado / Direção definida** ou **Proposta / Em aberto**.
3. **Estrutura de pastas de arte (`imagens/`):**
   - `imagens/fichas/` — imagens `001` a `157` das fichas.
   - `imagens/personagens/<personagem>/` — `conceito-final.png`, `stylesheet.png` (turnaround), `.aseprite`, spritesheet `.png`/`.json` e `.gif`s aprovados.
   - `imagens/catalogo-runtime/` — gerado por `npm run sync:catalogo`.
   - `_arquivo/` — experimentos superados e lições de anti-padrões (nunca misturar lixo experimental nas pastas ativas).
4. **Padrão de produção visual e animação:** nunca gere ou anime um asset sem aplicar os checklists de [tecnicas-para-estudo.md](markdown/tecnicas-para-estudo.md#L104) e [animacao-vfx.md](markdown/animacao-vfx.md). Para pixel art no Aseprite, siga exatamente o fluxo modular em `tecnicas-para-estudo.md` (vista isolada `1×`, zero grids ASCII gigantes, reaproveitamento de peças via `blit`, revisor frio de PNG e 1 personagem por conversa). Sempre salve rascunhos em pasta experimental antes de aprovar.
5. **Pós-edição obrigatório:** após alterar qualquer Markdown, CSS, JS do site ou sprite, rode `npm run build:offline` (`node servidor.cjs --atualizar-copia`) para atualizar `dados.js` e valide o site.
6. **Skills por tarefa:** use `game-docs` para GDD e decisões; `directing-game-visuals`, `create-game-assets`, `pixel-art-sprites`, `d4f-3d-mold-to-pixel` (`.agents/skills/d4f-3d-mold-to-pixel/SKILL.md`), `aseprite-ai-artist` (MCP) e `codex-bridge` (MCP) para arte, moldes 3D de volume e spritesheets; `auditing-game-screen-readability` para leitura em tela; `game-ai`, `game-feel`, `level-design`, `game-ui-ux`, `input-systems` e `game-audio-director` conforme o sistema em foco.
