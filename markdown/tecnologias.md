# Tecnologias

Ferramentas e conhecimentos para produzir, revisar e integrar arte no Dungeon for Fun. As opções externas foram conferidas na documentação. O ambiente local e a integração com o jogo ainda precisam de teste.

## Escolha por tarefa

| Se queremos… | Primeira opção | O que o teste deve produzir |
| --- | --- | --- |
| Desenhar e animar um inimigo | [Aseprite AI Artist e CLI](#tecnologias-sprites-e-animacao) | Fonte editável e spritesheet PNG + JSON |
| Rascunhar props e pickups | [Generating Dot Assets](#tecnologias-icones-e-props) | PNG transparente revisado no tamanho do jogo |
| Prototipar uma arena | [Tiled](#tecnologias-tilesets-e-mapas) | Mapa de teste com camadas, obstáculos e pontos de spawn |
| Planejar HUD e menus | [Figma ou FigJam](#tecnologias-interface-e-referencias) | Esboço do HUD em uma cena de combate |
| Melhorar a qualidade da pixel art | [Lospec, Pixeli e o guia do projeto](#tecnologias-conhecimento-e-tecnicas) | Critérios de revisão aplicados a um sprite original |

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

**Requisitos.** Gerador de imagens acessível pelo agente, Node para executar os scripts e ImageMagick. No Windows, verificar se o comando chamado pela skill resolve para o executável do ImageMagick.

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

## Piloto no Dungeon for Fun

1. Escolher um inimigo original e definir silhueta, escala, paleta e gesto de ataque com base no guia de arte.
2. Produzir `idle`, `walk` e `attack` em um arquivo Aseprite editável e revisar cada ciclo na velocidade do jogo.
3. Exportar PNG + JSON e conferir compatibilidade com o manifesto, posição do sprite e sincronização do impacto.
4. Colocar o inimigo em uma cena com outros inimigos e efeitos. Aprovar quando for possível identificar o inimigo, antecipar o ataque e distinguir o impacto durante a onda.
5. Registrar as decisões que funcionaram e só então transformá-las em um workflow reutilizável no projeto.
