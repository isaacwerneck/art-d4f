# Técnicas para os primeiros estudos

Estas são hipóteses de trabalho extraídas das referências. A aprovação vem depois da comparação entre as opções e do teste no tamanho real do Dungeon for Fun.

| Área | O que as referências mostram | Como avaliar no jogo |
| --- | --- | --- |
| Espadas e ícones | Os pins 011, 015, 085, 116, 130, 142 e 144 mostram variações reconhecíveis dentro de uma diagonal comum. A guarda e a ponta carregam identidade. Brilhos pequenos podem sugerir raridade sem interferir no contorno. | Colocar lado a lado três armas originais em silhueta, em ícone, no chão e na mão. Conferir se a forma identifica a arma e se o brilho continua legível em fundo claro e escuro. |
| Famílias de equipamento | Nos pins 083 e 134, uma junção ou um motivo recorrente conecta armas de tipos diferentes. O pin 084 usa cor para sugerir material depois de estabelecer a função pelo perfil. | Comparar uma lâmina, um arco e um cajado de uma família com os equivalentes de outra. Usar o mesmo ponto de vista e testar o encaixe com o sistema de atlas e pegadas do jogo. |
| Elenco | Os pins 023, 033, 079, 129 e 132 mostram maneiras de variar cabeças, proporções e postura mantendo escala comum. Nos pins 039 e 152, muito da identidade cabe em duas massas de cor e um vazio. | Comparar herói e dois inimigos em tamanho real, lado a lado e durante a primeira onda. Checar se cada um se distingue pelo contorno e se a direção do olhar ou pose comunica intenção. |
| Animação | Os pins 037, 047, 101 e 136 mudam a imagem em momentos diferentes: passada, gesto leve, preparação de golpe e clarão de magia. O pin 109 ajuda a conservar volume e peso de uma capa ao virar. | Começar com apoio, passagem e recuperação bem distintos. Revisar pé, mão, arma e movimento secundário em vídeo e em pausa, sempre com a mesma câmera. |
| Terreno e props | Os pins 027, 031, 091 e 143 alternam zonas abertas com detalhe concentrado. Os pins 081, 100, 115 e 121 ajudam a pensar em props de uma família, quinas e materiais em poucos planos. | Provar um trecho em grade de 24 px. Comparar clareiras e bordas sem perder o contraste de inimigos marrons ou o rastro de um disparo. |
| Biomas e marcos | Os pins 001, 040, 074, 075, 099 e 137 distinguem lugares por massa, material, marcos e luz. | Colocar duas variantes lado a lado com câmera e tamanho iguais. Conferir se cada uma é identificável primeiro pelo terreno e pelo marco principal, depois pela cor. |
| VFX | Os pins 056, 092, 095, 136 e 149 sugerem dar uma forma e uma duração a cada efeito. A flecha da build já oferece um exemplo interno de direção clara e acento compacto. | Mostrar preparação, voo e impacto tanto isolados quanto no meio de uma onda. Avaliar qual sinal deve receber o maior contraste em cada etapa. |
| Interface e primeira impressão | Os pins 020, 071, 124, 145 e 153 dão opções de moldura, ícone, cor e enquadramento. O pin 124 usa um fundo menos saturado para deixar o personagem comandar a cena. | Comparar uma composição de menu com a arena lado a lado. Procurar continuidade na tipografia, nas formas e nos materiais sem enfraquecer a hierarquia do botão de jogar. |

## Hipótese de direção · fantasia expressiva em sprites renderizados de 3D

- **Sol Cesto** como referência de personalidade. Criaturas grotescas, expressões exageradas, formas arredondadas e detalhes gráficos que dão caráter ao mundo e à interface. Proporções e expressões precisam ser definidas a partir do elenco original do Dungeon for Fun. [Steam](https://store.steampowered.com/app/2738490/Sol_Cesto/) · [Capturas e análise do Thinky Games](https://thinkygames.com/features/sol-cesto-is-a-ravishing-roguelite-of-risk-reward-and-really-weird-art/)
- **Dead Cells** como referência de produção. Thomas Vasseur descreve partir de uma folha 2D, montar e animar um modelo 3D com esqueleto, renderizar em baixa resolução sem antialiasing e exportar quadros PNG. O pipeline também produzia mapas de normais para iluminação com toon shader. O artigo relata cintilação de pixels durante o movimento. [Relato técnico de Thomas Vasseur](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-)
- **Cor e acabamento no Dungeon for Fun.** Você descreveu uma terceira referência com volume quase realista e uma cor dominante vibrante, e pediu mais variedade cromática para o jogo. A imagem correspondente ainda precisa ser identificada para anexar essa observação à ficha certa. O capacete 103 informa o acabamento de metal, e o demônio 123 informa a expressividade das formas.
- **Primeiro teste, quando começarmos a desenhar.** Usar um personagem original com capacete, dois materiais e uma cor de energia. Fazer idle e um ataque breve com preparação, impacto e recuperação. Renderizar na câmera top-down e comparar a escala atual de célula de 32 px com uma amostra maior. Conferir em movimento a cintilação de contornos e rebites, a leitura das poses e a separação entre personagem, efeito e chão. Comparar a renderização direta com retoque seletivo no Aseprite.

## Primeira revisão da seleção · imagens 01 a 15

As fichas do lote [001–040](pins-001-040.md) incluem o número da seleção nas referências revisadas. A sequência da seleção e a do inventário completo têm ordens diferentes.

- **Relevo que dá vontade de explorar · imagens 01 e 04.** Pensar cada marco como topo, face visível e sombra de contato. A referência oblíqua mostra o valor desses planos, que podemos reinterpretar na câmera atual. Para piso contínuo, escolher o padrão de juntas e a escala do material antes de texturizar. [Estudos de tiles e projeção do Slynyrd](https://www.slynyrd.com/pixelblog-catalogue)
- **Uma família, personalidades diferentes · imagens 02, 03, 06–08 e 14.** Usar proporções, espaço negativo, orientação e formas dominantes para distinguir perfis. Reservar a rampa, a luz e parte do acabamento para estabelecer parentesco. A espada comum e a espada fantástica oferecem a mesma prova: primeiro reconhecer o objeto pelo contorno, depois avaliar a contribuição da cor, do material e dos adornos. [Estudo de silhueta e proporções da Valve](https://steamcdn-a.akamaihd.net/apps/valve/2007/NPAR07_IllustrativeRenderingInTeamFortress2.pdf)
- **Cor que ajuda a identificar · imagens 05 e 09–11.** Concentrar cores em grupos de pixels conectados e escolher onde vai o maior contraste. Identificar item, ação ou personagem no tamanho real antes de acrescentar informação de material ou raridade. [Tutorial de clusters, valores e rampas de cor do Pixel Joint](https://pixeljoint.com/forum/forum_posts.asp?TID=11299)
- **Detalhe na escala certa · imagens 12 e 13.** Comparar o mesmo personagem em escala atual, intermediária e maior, com a pose e a paleta constantes. Avaliar em movimento quanto cabelo, roupa e acessórios continuam legíveis e onde o detalhe começa a competir com a ação. [Tutorial de simplificação e contorno seletivo de Derek Yu](https://derekyu.com/makegames/pixelart.html)
- **Gemologia visual e efeitos · imagem 15.** Trabalhar a gema com facetas grandes, diferenças de valor e um reflexo concentrado. Em animação, experimentar um acento breve que atravessa uma face ou estoura num vértice no momento do impacto. Comparar o clarão isolado e durante o combate. [Tutorial de valores e agrupamento de pixels do Pixel Joint](https://pixeljoint.com/forum/forum_posts.asp?TID=11299)

## Segunda revisão da seleção · imagens 16 a 25

O 22 passa a ser a referência principal de **densidade de detalhe em combate**. O 25 dá uma direção de acabamento para o mago, com tecido em planos grandes, contraste quente-frio e foco no olhar. O 18 documenta a inspiração do protagonista atual. Juntos, eles dão um critério para o teste de escala dos pins 12 e 13: conservar a leitura do gesto e acrescentar volume nas áreas que ajudam a reconhecer o personagem.

- **Ameaça e função · 16, 20 e 23.** Cor pode sugerir progressão numa família, enquanto corpo, equipamento, pose e preparação do golpe ajudam a dizer que tipo de ameaça está chegando. A leitura do jogador ainda precisa ser comparada com o comportamento que a gente decidir dar ao inimigo.
- **Volume em movimento · 17 e 22.** Na criatura animada, observar onde o pé sustenta o peso e como os planos do dorso mudam de pose para pose. No conjurador estático, observar o vazio face–braço–chama. São dois critérios para um teste futuro de render em baixa resolução e retoque na câmera do jogo.
- **Mesma categoria, variações próprias · 19, 21 e 24.** Produzir variação primeiro no perfil de castelos e na forma dominante dos ícones. Usar luz, perspectiva, materiais e motivo ornamental para manter o parentesco.

## Referência principal · imagem 29 da seleção

A imagem 29, ficha 067 do inventário completo, passa a guiar o conjunto. O que você quer preservar dela é a sensação de um elenco vibrante de jogo antigo, com personagens distintos à primeira vista e um acabamento coerente. A animação fluida que você quer acrescentar será avaliada em movimento.

| Decisão a estudar | Prova no Dungeon for Fun |
| --- | --- |
| **Silhueta e escala.** Variar altura, largura, centro de massa e espaço negativo. Os perfis de tubarão, cubo e aranha mostram como a forma pode carregar a identidade mesmo sem cor. | Comparar um mago original, uma criatura baixa e uma criatura larga em preto sólido, na câmera atual. Checar se a silhueta continua legível durante a preparação do ataque. |
| **Cor vibrante e coerente.** Dar a cada figura uma cor dominante, agrupar valores próximos em áreas contínuas e escolher um ponto pequeno de contraste para olho, mão, arma ou efeito. Repetir alguns relacionamentos de cor pelo elenco. | Ver os três sprites em cor e em cinza, sobre o piso claro e escuro. O fundo preto da referência favorece os claros; testar em jogo onde contornos e sombras precisam ganhar separação. |
| **Acabamento retrô em movimento.** Preservar bordas pixeladas e massas grandes nas poses-chave. Usar apoios claros, mudança de silhueta e movimento secundário para dar continuidade. | Comparar idle, caminhada e um ataque curto em tamanho real. Verificar estabilidade dos pixels e leitura de antecipação, impacto e recuperação, com os efeitos sobrepostos. |
| **O mesmo mundo em outras escalas.** A imagem 26 ajuda nos itens, a 27 nas figuras grandes e góticas, e a 28 nos brilhos. As imagens 22 e 25 seguem úteis para a densidade intermediária e o acabamento do mago. | Colocar um personagem, um item e um trecho de ambiente na mesma prova. Usar maior contraste para criatura e ação; reservar sombras e detalhes finos para as áreas onde de fato ficam legíveis. |

[Estudo da Valve sobre silhueta e proporções](https://cdn.steamstatic.com/apps/valve/2007/NPAR07_IllustrativeRenderingInTeamFortress2.pdf) · [Grupos de pixels, valores e rampas no Pixel Joint](https://pixeljoint.com/forum/forum_posts.asp?TID=11299)

## Terceira revisão da seleção · imagens 30 a 40

- **Luz e profundidade · 30 e 33.** A folha de formas da imagem 30 permite avaliar o que cada etapa acrescenta com a silhueta fixa. Usar planos grandes para cubos e pedras, faixas de valor para formas cilíndricas e manchas curvas para volumes arredondados. Separar brilho de material e emissão mágica, como no cajado da imagem 33. [Estudo de agrupamento de pixels e rampas no Pixel Joint](https://pixeljoint.com/forum/forum_posts.asp?TID=11299)
- **Biomas e vegetação · 32, 39 e 40.** Variar forma de relevo, material de chão, distribuição de grupos vegetais e um marco por bioma. O 39 ajuda a fazer espécies de cogumelo com formas de crescimento distintas. Para o 40, testar grama recortada sobre terra na grade atual de 24 px e um conjunto de placas escuras com motivos e emissão opcionais. Prever cantos internos e externos. Conferir continuidade numa área ampla e legibilidade em combate. [Documentação de transições de terreno do Tiled](https://doc.mapeditor.org/en/stable/manual/terrain/)
- **Elenco · 35 e 34.** A imagem 35 é a segunda referência favorita e serve para estudar famílias e variantes. Usar o 29 para cor e leitura geral, e o 35 para ver o que permanece quando uma família ganha outra função, armadura ou estágio. Reduzir os desenhos à escala do 34 para checar quais poucos pixels sustentam a identidade.
- **Equipamento · 31 e 36 a 38.** Usar estrutura comum para grimórios e materiais de uma coleção. Diferenciar função na cabeça da arma, no comprimento ou no espaço vazio, e aplicar detalhes depois de conferir a silhueta. Nos arcos, testar o vão entre corda e corpo junto à posição de pegada durante a preparação.

## Quarta revisão da seleção · imagens 41 a 48

- **Elenco e unidade.** A imagem 29 continua como referência principal. A 35 é a segunda favorita, com ênfase em famílias e variantes. A 48 é a terceira, com ênfase em pose, expressão e monstros de fantasia reconhecíveis pelo contorno. A 45 acrescenta um estudo de expressão com pontas, cavidades e um foco luminoso.
- **Material em sprites expressivos.** Cruzar a silhueta e as cores da imagem 29 com o metal do capacete 42 e das espadas 47. Aplicar a progressão da imagem 30: massa ampla, planos de valor, brilho seletivo. O bom resultado precisa carregar a pose toda com clareza enquanto dá volume a uma ou duas superfícies. O 43 serve para comparar como tecido dobra e acompanha o corpo.
- **Variações de itens.** A imagem 41 mostra como tampa, base e perspectiva comuns permitem variar fecho, volume e material. A regra pode servir para baús e outras famílias: manter o que comunica a função e variar o traço visível de cada item.
- **Psicodelia localizada.** A imagem 44 é um estudo de estranhamento por alternância de matizes e densidade de detalhes. Seu uso potencial está em cenas, efeitos ou figuras pontuais. Comparar primeiro o resultado em uma área focal.

### Prancha de silhuetas do Dungeon for Fun · planejamento

Usar a imagem 46 como referência de apresentação. Incluir o elenco original, os papéis de combate e as famílias de equipamento. Alinhar os pés na mesma altura quando os corpos estiverem apoiados. Indicar a altura de voo nas figuras suspensas e manter a escala relativa da arena. Registrar em cada entrada o papel, a forma dominante e uma característica que diferencie o contorno ou um espaço negativo.

Fazer a primeira passada em preto sólido e uma segunda com recortes brancos, ainda sem paleta. Comparar a prancha sem legendas e no tamanho jogável. Revisar pares que se confundem e conferir uma pose de antecipação antes de colorir. Usar 29, 35 e 48 como referência para a etapa seguinte.

## Revisão final da seleção · imagens 49 a 57

- **Elenco em contexto · 49, 50 e 52.** A 49 amplia o repertório de silhuetas e a 52 mostra como comparar a leitura do elenco sobre uma arena verde. Para o chão, a 50 oferece ruínas e caminhos legíveis, com margem para variar o verde em manchas amplas de material e distribuir o detalhe nas bordas.
- **Acabamento por escala · 51, 53 e 55.** O capacete 51 descreve metal em grupos amplos de valor. O 53 trata o tecido do chapéu com sombras em planos largos. Usar essa diferença de material na escala do personagem. Nos machados do 55, manter a pegada e variar o perfil da lâmina.
- **Água e materiais animados · 54.** A referência sugere separar profundidade, representada pela rampa de cor, do movimento da rede luminosa. Estudar as cáusticas visualmente em poucos quadros. Conservar a margem e sincronizar a fase onde o padrão cruza tiles. A mesma organização pode servir a outros materiais com base estável e luz em movimento. [Cáusticas em GPU Gems](https://developer.nvidia.com/gpugems/gpugems/part-i-natural-effects/chapter-2-rendering-water-caustics) · [Animação de água em pixel art, Slynyrd](https://www.slynyrd.com/blog/2018/10/12/pixelblog-10-water-in-motion)
- **Mapa e diálogo · 56 e 57.** O mapa usa massas simples de papel, terra, água e marcador. No diálogo, testar um retrato no canto ou junto à fala, com enquadramento de rosto e ombros e moldura comum que lembre um selo. Conservar traços reconhecíveis do sprite de campo e usar a área extra para expressão e luz.

## Questões para a próxima conversa

- Entre as espadas mais contidas e as de formas exageradas, qual grupo parece mais com o jogo que você quer ver na Steam?
- Qual é o limite de contraste e de brilho do chão antes de ele disputar atenção com inimigos e projéteis?
- Que gesto deve ser reconhecível mesmo sozinho: a caminhada do herói, o disparo do arco ou a antecipação do ataque de um inimigo?

Nas referências que você curtiu mais, vale registrar qual parte chama atenção. A mesma imagem pode servir pela silhueta, pela paleta ou pela animação, e essa preferência muda o que levamos para os primeiros testes.
