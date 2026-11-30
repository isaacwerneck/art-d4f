# Tecnologias

Ferramentas e métodos para desenvolver o Dungeon for Fun, da proposta e do combate aos sprites, mapas e HUD. As integrações externas estão documentadas abaixo. A compatibilidade com o jogo precisa ser conferida na build usada para produção.

## Escolha por tarefa

| Se queremos… | Primeira opção | O que o teste deve produzir |
| --- | --- | --- |
| Definir a proposta e melhorar a primeira onda | [Design e jogabilidade](jogabilidade.md#design-e-jogabilidade) | Arena curta com decisões de posição, ameaça legível e impacto visível |
| Organizar ou revisar uma ideia de design | [Skills de documentação e design](tecnologias.md#skills-de-documentacao-e-design) | Uma regra, hipótese ou pergunta no documento que trata do assunto |
| Revisar o primeiro minuto com jogadores, quando fizer sentido | [Founder Launch](tecnologias.md#revisão-com-jogadores) | Observações sobre entrada, reação ao golpe e vontade de repetir |
| Desenhar e animar um inimigo | [Aseprite AI Artist e CLI](tecnologias.md#sprites-e-animação) | Fonte editável e spritesheet PNG + JSON |
| Rascunhar props e pickups | [Generating Dot Assets](tecnologias.md#ícones-e-props) | PNG transparente revisado no tamanho do jogo |
| Prototipar uma arena | `level-design` e o gerador do jogo, com [Tiled](tecnologias.md#tilesets-e-mapas) para editar um mapa à mão | Arena com espaço para recuar, obstáculos e pontos de spawn |
| Planejar HUD e menus | `game-ui-ux`, com [Figma ou FigJam](tecnologias.md#interface-e-referências) para esboços compartilhados | HUD legível em uma cena de combate |
| Melhorar a qualidade da pixel art | [Lospec, Pixeli e o guia do projeto](tecnologias.md#conhecimento-e-técnicas) | Critérios de revisão aplicados a um sprite original |
| Testar ou empacotar a build Windows | [Validação e build](tecnologias.md#validação-e-build) | Resultado dos testes e executável empacotado |

## Design e jogabilidade

A proposta, a crítica da build e a sequência inicial de trabalho estão em [Design e jogabilidade](jogabilidade.md#design-e-jogabilidade). Use o [guia de jogabilidade](jogabilidade.md) para registrar mudanças nas regras e nas decisões do jogo.

## Skills de documentação e design

| Skills disponíveis | O que ajudam a organizar | Onde registrar |
| --- | --- | --- |
| `game-docs` | Dar um lugar a cada regra, registrar decisões e ligar as abas sem duplicar conteúdo | O Markdown que já trata do assunto |
| `stress-testing-game-concepts` e `game-ai` | Descrever ação, resposta e consequência, questionar escolhas que acabam sempre iguais e identificar o que o inimigo percebe antes de agir | [Jogabilidade](jogabilidade.md) |
| `level-design` | Organizar rotas, ritmo e combinações de inimigos no espaço da arena | [Fórmula da arena](jogabilidade.md#formula-da-arena) |
| `directing-game-visuals` e `create-game-assets` | Extrair padrões de referências e definir papéis de silhueta, cor, contraste e movimento | [Direção visual](referencias-pinterest.md#direcao-visual) |
| `pixel-art-sprites` | Detalhar os estudos de escala, paleta, contorno, tilesets e ciclos | [Técnicas](tecnicas-para-estudo.md) |
| `game-ui-ux` e `auditing-game-screen-readability` | Organizar o fluxo de telas e identificar informação que precisa ser legível durante uma onda | [Interface e primeira impressão](tecnicas-para-estudo.md#interface-e-primeira-impressao) e [diagnóstico da build](diagnostico-build-local.md) |
| `game-audio-director` e `audio-design` | Definir clima, prioridade dos avisos de combate e função da música entre ondas | [Perguntas para a próxima rodada](jogabilidade.md#perguntas-para-a-proxima-rodada) para reunir as primeiras decisões de áudio |
| `evaluating-gameplay-balance` | Comparar estratégias e resultados quando houver dados de partidas | Regras em [Jogabilidade](jogabilidade.md) e observações com a versão correspondente |

## Como as integrações funcionam

| Tipo | O que faz | Exemplo |
| --- | --- | --- |
| Editor | Ambiente em que a arte ou o mapa é criado e revisado | Aseprite, Tiled, LDtk, Figma |
| CLI | Executa operações repetíveis pelo terminal | Exportação PNG + JSON do Aseprite |
| MCP | Dá ao agente acesso a operações de um editor por meio de um servidor configurado em um cliente compatível | Aseprite AI Artist, DCC MCP para Tiled |
| Skill | Empacota instruções e pode incluir scripts e referências reutilizáveis | Generating Dot Assets, fluxos de animação do Aseprite AI Artist |
| App do ChatGPT | Conecta um serviço pela interface do ChatGPT | Figma para gerar diagramas editáveis no FigJam |
| Referência ou técnica | Ajuda a decidir como desenhar e o que revisar | Silhueta, contraste, antecipação e recuperação |

Veja a [documentação de MCP no Codex](https://learn.chatgpt.com/docs/extend/mcp?surface=cli), o [guia de skills](https://learn.chatgpt.com/docs/build-skills) e o [catálogo de apps do ChatGPT](https://chatgpt.com/plugins).

## Sprites e animação

### Aseprite AI Artist

**MCP local + extensão do Aseprite + workflows.** Permite ao agente desenhar no documento aberto, inspecionar o resultado, trabalhar com camadas e tags, animar e revisar.

**Requisitos.** O projeto documenta suporte ao Codex CLI no Windows com Aseprite 1.3+, Node 22.6+, extensão instalada e servidor MCP configurado. O Aseprite precisa ter sido aberto pelo menos uma vez para criar sua pasta de configuração.

**No Dungeon for Fun.** Produzir um inimigo original com idle, caminhada e ataque. Revisar a leitura da silhueta, a preparação do golpe e o retorno ao idle antes de exportar.

[Repositório](https://github.com/with-pebbly/aseprite-ai-artist) · [Instalação](https://github.com/with-pebbly/aseprite-ai-artist/blob/main/docs/INSTALL.md)

### CLI oficial do Aseprite

**Automação de exportação.** O modo batch gera a folha com `--sheet` e os metadados com `--data`. A CLI oferece `json-hash` e `json-array` para o JSON.

**Requisitos.** Executável do Aseprite acessível pelo terminal e arquivo-fonte com as animações. A exportação pode ser executada diretamente pela CLI.

**No Dungeon for Fun.** Conferir o formato esperado pelo manifesto do jogo, incluindo nomes de animação, duração dos frames e dimensões. Definir no teste como o jogo trata a origem do sprite e o momento de impacto.

[Documentação da CLI](https://aseprite.org/docs/cli/)

### Skills do Aseprite AI Artist

**Workflows de produção.** `palette` orienta a escolha de cores, `draw` e `shade` cobrem desenho e volume, `animate` orienta ciclos, `review` faz a revisão e `export` prepara os arquivos. O autor documenta esse acesso por meio do MCP em clientes compatíveis.

**No Dungeon for Fun.** Usar as etapas para documentar as escolhas de paleta, poses e tags do inimigo piloto. Aproveitar o que funcionar para uma futura skill própria do projeto.

[Guia das skills](https://github.com/with-pebbly/aseprite-ai-artist/tree/main/skills)

## Ícones e props

### Generating Dot Assets

**Skill pública.** Parte de uma imagem gerada, recorta o fundo, pixeliza, ajusta ao canvas e valida o PNG. A paleta pode ser fornecida quando o asset precisar combinar com um conjunto.

**Requisitos.** Gerador de imagens acessível pelo agente, Node para executar os scripts e ImageMagick. A instalação local para Windows usa `magick` e `magick identify`. Rode `magick -version` no PowerShell que vai executar os scripts para conferir o acesso ao executável.

**No Dungeon for Fun.** Rascunhar um pickup e um vaso. Conferir transparência, dimensões, contorno e legibilidade sobre o piso do jogo. Polir o asset escolhido no Aseprite.

[Skill e dependências](https://github.com/abagames/agentic-gamedev-skills/blob/main/.agents/skills/generating-dot-assets/SKILL.md)

## Tilesets e mapas

### Tiled

**Editor de mapas 2D.** Os Terrain Sets e o pincel de terreno ajudam a montar bordas, cantos e transições. Camadas de objetos podem registrar obstáculos e marcadores de gameplay.

**No Dungeon for Fun.** Prototipar uma arena na grade de 24 px citada no plano. Separar piso, decoração, colisão e pontos de spawn para identificar o que o jogo precisa importar.

[Editor Tiled](https://www.mapeditor.org/) · [Pincel de terreno](https://docs.mapeditor.org/en/latest/manual/terrain/)

### DCC MCP para Tiled

**Adaptador MCP.** Usa a interface de scripting do Tiled para criar, inspecionar e validar mapas, tilesets e objetos. O jogo ainda precisa de um importador ou adaptador para consumir o mapa e conectá-lo ao gerador procedural.

**Requisitos.** Tiled 1.10+ e o pacote do adaptador conforme o guia do mantenedor. A distribuição documentada usa um wheel verificado de uma origem confiável ou de código revisado.

**No Dungeon for Fun.** Validar as camadas e propriedades da arena e verificar o arquivo TMJ/TMX antes de criar a integração com o jogo.

[Repositório, requisitos e instalação](https://github.com/dcc-mcp/dcc-mcp-tiled)

### LDtk

**Editor alternativo.** Usa IntGrid e regras de auto-layer para pintar tiles a partir da grade lógica. Tem entidades e fornece documentação do formato JSON para integração.

**No Dungeon for Fun.** Comparar com o Tiled usando uma sala pequena. Medir quanto trabalho dá representar colisão, spawn e transições e quanto o jogo precisa adaptar para ler o arquivo.

[Auto-layers](https://ldtk.io/docs/general/auto-layers/) · [Documentação e formato JSON](https://ldtk.io/docs/)

## Interface e referências

### Figma e FigJam

**Ferramentas de design.** O Figma serve para esboçar HUD e menus. O FigJam ajuda a montar um painel visual ou mapear estados e fluxos.

**App no ChatGPT.** A integração documentada pelo Figma permite gerar diagramas editáveis no FigJam. A edição de canvas por um agente tem um caminho próprio via Figma MCP e cliente compatível.

**No Dungeon for Fun.** Esboçar vida, cooldown e indicadores de ameaça sobre uma cena de combate, depois revisar a leitura com efeitos e inimigos visíveis.

[Figma no ChatGPT e opções de integração](https://help.figma.com/hc/en-us/articles/35326636109975-Use-ChatGPT-with-Figma)

### Pinterest e guia de arte

**Curadoria visual.** Usar os pins para explorar soluções e registrar nas fichas a decisão extraída de cada referência, como proporção, contorno, cor ou contraste.

**No Dungeon for Fun.** Partir da variedade de silhuetas da ficha 067, das famílias de criaturas da 080 e da expressividade da 132 para escrever o briefing do inimigo piloto.

[Referências do projeto](referencias-pinterest.md) · [Ficha 067](fichas.md#ficha-067) · [Ficha 080](fichas.md#ficha-080) · [Ficha 132](fichas.md#ficha-132)

## Conhecimento e técnicas

- **Silhueta e contraste.** Conferir a pose em cor chapada e depois em escala de jogo, contra piso claro e escuro. Priorizar a leitura de cabeça, arma e direção do movimento.
- **Paleta e agrupamento de pixels.** Definir cores por função e agrupar pixels que descrevem o mesmo plano. Reservar contraste forte para as partes que precisam chamar atenção, como a arma e os efeitos do ataque.
- **Timing de animação.** Na caminhada, revisar contato e passagem dos pés. No ataque, verificar se antecipação, impacto e recuperação têm poses e durações distinguíveis durante o combate.
- **Transições de terreno.** Testar bordas, cantos internos, cantos externos e repetição de padrões com o tileset no tamanho real.

### Lospec

**Tutoriais e paletas.** Usar o catálogo para buscar estudos de contorno, cor e animação. Comparar combinações de cores dentro da cena de referência do jogo.

[Tutoriais do Lospec](https://lospec.com/pixel-art-tutorials/) · [Paletas](https://lospec.com/palette-list)

### Pixeli

**Galeria e base de técnicas do Aseprite AI Artist.** Os exemplos da galeria disponibilizam arquivos `.aseprite`, prompts e identificação do modelo. Abrir as fontes para estudar camadas, poses, tags e timing.

[Galeria e benchmark](https://pixeli.pebbly.space/) · [Técnicas para estudo do projeto](tecnicas-para-estudo.md)

## Validação e build

Execute os comandos na raiz do repositório do jogo. O Dungeon for Fun usa JavaScript e raylib.

| Comando | O que verifica |
| --- | --- |
| `npm test` | Regras do jogo, contratos de runtime e compatibilidade do catálogo com a cópia local de `db-d4f`. |
| `npm run validate:art` | Arquivos e manifestos de arte usados no runtime. |
| `npm run build` | Empacotamento para Windows. O comando recria `dist/dungeon4fun.exe`. |

Durante a [etapa offline](jogo.md#primeira-conversa), falhas na comparação de catálogos entre `dungeon4fun` e `db-d4f` ficam registradas como pendências da etapa online. Continue rodando a suíte e investigue regressões do jogo offline normalmente.

Para controles, consulte `input-systems`. Para colisões, consulte `physics-tuning` e a implementação do jogo. As outras recomendações de skills por tarefa estão em [AGENTS.md](../AGENTS.md).

## Piloto no Dungeon for Fun

1. Escolher um inimigo original e definir silhueta, escala, paleta e gesto de ataque com base no guia de arte.
2. Produzir `idle`, `walk` e `attack` em um arquivo Aseprite editável e revisar cada ciclo na velocidade do jogo.
3. Exportar PNG + JSON e conferir compatibilidade com o manifesto, posição do sprite e sincronização do impacto.
4. Colocar o inimigo em uma cena com outros inimigos e efeitos. Aprovar quando for possível identificar o inimigo, antecipar o ataque e distinguir o impacto durante a onda.
5. Registrar as decisões que funcionaram e só então transformá-las em um workflow reutilizável no projeto.

## Revisão com jogadores

### Founder Launch e o primeiro minuto

O Founder é um pacote voltado a posicionamento, concorrência, preço, operação e lançamento. O módulo Founder Launch propõe testar uma hipótese com pessoas antes de investir mais, organizar tarefas por responsável e data e definir quando revisar as decisões. No Dungeon for Fun, essa ideia virou um plano opcional de observação da entrada e da primeira onda. A hipótese é que jogadores de ação 2D no PC conseguem entrar rápido, ler o ataque e querem repetir a rodada. Uma futura validação comercial teria público, canal, preço e um sinal de interesse próprios. [Pacote Founder](https://github.com/Jakeschincariol/founder-skill) · [Founder Launch](https://github.com/Jakeschincariol/founder-skill/blob/main/skills/founder-launch/SKILL.md)

### Preparação e roteiro

1. Fixar build, arena, primeira onda, arma e equipamento inicial. Fazer uma rodada interna para confirmar que a build abre e que o inimigo piloto aparece e ataca. Corrigir bloqueios antes de marcar sessões.
2. Convidar cinco pessoas com experiências variadas em jogos de ondas, incluindo quem ainda não conhece o Dungeon for Fun. Pedir que comecem uma partida como jogariam em casa. Contar o tempo a partir do menu e deixar jogar por até cinco minutos, observando pedidos de ajuda e a reação ao primeiro ataque.
3. Perguntar o que a pessoa viu antes de receber dano, o que tentou fazer quando percebeu o ataque e se quer jogar outra rodada. Quando topar, observar se ela inicia outra tentativa.

| Tempo aproximado | Ação |
| --- | --- |
| 0–2 min | Abrir a build e pedir que a pessoa comece uma partida. |
| 2–7 min | Observar a jogada, a reação ao primeiro ataque e os bloqueios. |
| 7–10 min | Fazer as perguntas, observar se começa outra rodada e fechar as notas. |

### Sinais e decisões

| Sinal | Meta sugerida para a rodada | Ajuste conforme o resultado |
| --- | --- | --- |
| Entrada rápida | Pelo menos 4 de 5 iniciam em até 60 segundos sem ajuda adicional. | Se ficar abaixo, simplificar a entrada e reduzir a distração do ranking vazio. |
| Ataque legível | Pelo menos 4 de 5 entre quem viu o ataque reagem antes do impacto ou descrevem espontaneamente o sinal de preparação depois. | Se ficar abaixo, ajustar pose, contraste ou duração do aviso. Comparar uma mudança principal por rodada. |
| Vontade de jogar mais | Pelo menos 3 de 5 iniciam uma segunda tentativa. | Se entrada e ataque estiverem claros, mas pouca gente repetir, revisar ritmo da onda, resposta dos controles e feedback do impacto. |

Registrar um identificador de sessão, build, tempo até iniciar a partida, reação ao primeiro ataque, segunda tentativa e uma observação curta. Usar as primeiras cinco sessões para entrada e segunda tentativa. Quando alguém não chegar ao ataque, manter os dados de entrada e marcar a exposição como ausente. Usar sessões extras para completar cinco exposições válidas. Se os três sinais estiverem dentro das metas, adicionar um segundo inimigo que peça uma resposta diferente e comparar na mesma arena.

### Cronograma de referência

O plano local propôs estas datas para dezembro de 2026, condicionadas ao acesso à build e à integração do inimigo. A sequência pode ser retomada quando a equipe quiser fazer a rodada.

| Quando | Responsável | Entrega |
| --- | --- | --- |
| 1–3 dez. | Desenvolvimento e arte | Fixar a build, integrar o inimigo e confirmar que o ataque aparece na primeira onda. |
| 4 dez. | Responsável pelo playtest | Fazer a sessão interna, corrigir bloqueios e preparar o roteiro. |
| 5–9 dez. | Responsável pelo playtest | Conduzir cinco sessões e reservar horários extras para completar as exposições ao ataque. |
| 10 dez. | Projeto | Escolher o próximo ajuste a partir dos três sinais. |

Nos dias 7, 14 e 30 após o início da rodada, o plano sugere escolher o maior bloqueio, comparar o resultado de um reteste e decidir se vale preparar uma demo mais ampla e qual hipótese de público investigar.
