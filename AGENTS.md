# Dungeon for Fun

Use as skills disponíveis de acordo com a tarefa, mesmo quando o usuário pedir em linguagem natural e sem citar seus nomes. Escolha uma skill principal por objetivo e carregue uma complementar quando houver uma etapa distinta no pedido.

| Pedido | Skills a usar |
| --- | --- |
| Organizar ideias, registrar decisões ou atualizar o GDD | `game-docs` |
| Direção de arte, paleta, silhueta e leitura visual | `directing-game-visuals` para definir critérios. Use `auditing-game-screen-readability` para conferir esses critérios em capturas de uma build. |
| Produzir uma família de sprites, tiles e ícones coerentes | `create-game-assets` para especificar o conjunto e conferir as entregas. |
| Montar spritesheets ou animar ciclos e ataques | `pixel-art-sprites` para técnica e planejamento. Use `aseprite:animate` para atuar no editor quando o MCP estiver conectado. |
| Rascunhar pickups, ícones e props com fundo transparente | `generating-dot-assets` para gerar um rascunho e verificar tamanho, transparência e leitura na escala do jogo. |
| Vibe sonora, trilha, ambiência e identidade dos sons | `game-audio-director` para direção e `audio-design` para eventos, mixagem e variação. Use o [modelo de direção sonora](https://github.com/AlterLab-IEU/AlterLab_GameForge/blob/main/templates/sound-bible.md) como referência para a seção de áudio. |
| Inimigos, IA, resposta do jogador ou regras de combate | `game-ai` para definir o comportamento. Use `ai-behavior-trees-utility-ai` quando a implementação realmente pedir árvore de comportamento ou seleção por utilidade. Use `implementing-gameplay-invariants` para traduzir regras aprovadas em verificações. |
| Impacto, animação de combate, shaders, câmera, física e colisões | Selecione conforme o pedido entre `game-feel`, `shader-programming`, `camera-systems` e `physics-tuning`. |
| Arenas, biomas, geração procedural ou progressão | `level-design`, `procedural-gen`, `roguelike` e `rpg`, conforme a mecânica em discussão. |
| HUD, menus e controles do jogo | `game-ui-ux` para o HUD e os menus em raylib. Use `input-systems` para ações, remapeamento e controles. Reserve `game-ui-frontend` para projetos de jogo no navegador. |
| Protótipo, regressão ou desempenho | `prototype-fast`, `implementing-gameplay-invariants` e `performance-optimization`, conforme a pergunta a verificar. |
| Avaliar ideias de mecânica ou balancear armas, poderes e ondas | `stress-testing-game-concepts` para avaliar propostas e `evaluating-gameplay-balance` para comparar resultados jogáveis. |
| Preparar sessões com jogadores antes do lançamento | `founder-launch` para o roteiro, as metas e o registro das observações. |

Use `find-skills` quando a tarefa pedir procurar uma ferramenta ou quando as skills disponíveis não cobrirem uma necessidade concreta. Se uma skill da tabela estiver indisponível, continue com a documentação e as ferramentas já presentes.

Para gerar ou exportar um asset experimental, use um destino novo. Edite um arquivo-fonte ou altere os manifestos do jogo quando a tarefa pedir essa mudança. A escolha de uma skill por si só não aprova a substituição de um asset existente.

O Markdown é a fonte do site. Atualize o documento existente que trata do assunto e use links para fichas e referências. Ao trabalhar no GDD, edite o próprio documento e mantenha o status de ideias, decisões e comportamento verificado na build. Crie documentos adicionais somente quando o usuário pedir, mesmo se o modelo de uma skill sugerir outros arquivos.

## Game Docs neste repositório

A pasta base da documentação é a raiz deste repositório, onde está `index.html`. Aplique o modo de edição no formato existente da `game-docs`. O GDD é distribuído entre os Markdown em `markdown/`, e o site é o índice visual. Use esta estrutura em vez de criar o modelo padrão de pastas da skill.

| Assunto | Markdown de referência | Onde aparece |
| --- | --- | --- |
| Proposta, combate, elenco, ondas, armas e regras de arena | `markdown/jogabilidade.md` | Jogabilidade |
| Direção visual e referências selecionadas | `markdown/referencias-pinterest.md` | Referências |
| Análise de cada imagem | `markdown/fichas.md` | Fichas |
| Estudos de produção e técnicas de arte | `markdown/tecnicas-para-estudo.md` | Técnicas |
| Observações verificadas em uma versão do jogo | `markdown/diagnostico-build-local.md` | Técnicas → Diagnóstico da build |
| Ferramentas, skills e integrações | `markdown/tecnologias.md` | Tecnologias |

- Registre cada regra ou decisão em um lugar e faça links a partir de outras seções. Por exemplo, a mecânica do osso rosa fica em Jogabilidade. Uma técnica de animação pode apontar para essa regra ao explicar o sinal visual.
- Use `##` para as seções que devem aparecer no índice lateral das abas documentais. Para decisões importantes, registre o que foi escolhido e por quê. Marque ideias, decisões em aberto e comportamento verificado na build. Ao afirmar que algo já funciona, cite a versão ou o trecho do código consultado.
- Após editar um Markdown que aparece no site, rode `node servidor.cjs --atualizar-copia` para regenerar a consulta offline e confira os links e destinos no índice. Adicione uma aba ou um documento quando o usuário pedir esse novo espaço.

O código do jogo fica em `../dungeon4fun` e usa JavaScript com raylib. Para perguntas sobre implementação, confira as instruções e o estado desse repositório. Quando a tarefa envolver validação do jogo, priorize os comandos do `package.json` dele, como `npm test`, `npm run validate:art` e `npm run build`, conforme a mudança e o pedido.
