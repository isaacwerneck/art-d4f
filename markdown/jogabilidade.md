# Jogabilidade do Dungeon for Fun

O [inventário do jogo por sistema](jogo.md) reúne o conteúdo atual e as decisões em aberto sobre cada parte da partida.

**Proposta de jogo.** Sobreviva a ondas de criaturas expressivas. Leia o que cada inimigo está fazendo, escolha onde ficar e use seu equipamento para transformar pressão em oportunidade.

A identidade do combate vem da relação entre três escolhas. **O inimigo pede uma resposta. A arma muda de onde e quando vale responder. A arena define por onde essa resposta pode acontecer.** A arte torna cada uma dessas escolhas visível no tamanho real do jogo.

Use este guia para registrar mecânicas e decisões. **Relato do jogo** identifica o comportamento descrito pelo projeto, **proposta** marca uma regra em discussão e **decisão em aberto** aponta o que falta definir. Comportamento conferido numa versão específica fica identificado no [diagnóstico da build](diagnostico-build-local.md).

[Fórmula dos inimigos](jogabilidade.md#formula-dos-inimigos) · [Fórmula das armas](jogabilidade.md#formula-das-armas) · [Fórmula da arena](jogabilidade.md#formula-da-arena) · [Perguntas para a próxima rodada](jogabilidade.md#perguntas-para-a-proxima-rodada)

## Pilares do combate

| Pilar | Pergunta de design | O que muda na partida |
| --- | --- | --- |
| Inimigos | O que esse inimigo me faz fazer? | Mover, interromper, pegar um objeto, sincronizar uma ação, recuar ou mudar de prioridade |
| Armas | Onde e quando essa arma me favorece? | Distância, ângulo, ritmo, trajeto e oportunidade de atacar |
| Ondas | Que dois problemas preciso resolver juntos? | A prioridade muda conforme os papéis dos inimigos se cruzam |
| Arena | Que caminho posso escolher agora? | Linha de tiro, espaço para desviar, tempo de deslocamento e risco de cerco |

O ciclo de uma troca de combate é **perceber → decidir → agir → aproveitar a abertura**. A resposta que o design incentiva precisa ser clara. Outras respostas podem funcionar quando tiverem custo ou resultado diferente. O mesmo inimigo pode ser simples sozinho e mudar a luta em grupo.

## Fórmula dos inimigos

**Papel → sinal → problema → resposta → consequência → abertura.** Use essa sequência para descrever cada inimigo, do mais simples ao mais elaborado.

1. **Papel.** Defina que pressão ele exerce. Exemplos incluem ocupar espaço, perseguir, cortar rotas, exigir uma janela de timing ou colocar um objetivo no chão.
2. **Sinal.** Mostre quando e onde a pressão vai acontecer. Pose, movimento, objeto, marca de chão e som podem dividir esse trabalho. O sinal precisa aparecer cedo o suficiente para a resposta ser possível.
3. **Problema.** Descreva o que muda na luta. Um objeto cria um destino temporário. Um dash muda o ritmo. Um bando disputa espaço. Um raio altera o custo de uma rota.
4. **Resposta.** Escreva uma ação em verbo e diga quando ela faz sentido. Por exemplo, recolher o osso antes do disparo forte ou acompanhar o deslocamento do golem no ritmo certo.
5. **Consequência.** Deixe perceptível o que aconteceu porque o jogador respondeu ou deixou passar. Pode ser um ataque evitado, espaço perdido, um debuff ou mudança de posição.
6. **Abertura.** Defina o que o jogador ganha ao lidar bem com a ameaça. A abertura pode ser tempo para atacar, distância segura, uma saída ou atenção livre para lidar com outro inimigo.

**Frase para revisar o elenco.** Quando **[sinal]**, eu posso **[ação]** para **[ganho]**. Se eu deixar passar, **[consequência]**. Na onda, ele combina com **[outro papel]** porque **[decisão que surge]**.

## Inimigos já descritos

Os comportamentos desta seção vêm da descrição do jogo. Sinais de arte e regras adicionais aparecem como propostas ou decisões em aberto.

### Esqueleto rosa · objetivo temporário

Ele lança um osso rosa. O jogador precisa pegar o osso para evitar um tiro mais forte do esqueleto. Isso cria um motivo para sair da rota que já estava seguindo.

**Proposta visual.** Usar a mesma linguagem rosa no lançamento, no osso disponível e no aviso do disparo forte. Dar ao osso contorno próprio e mostrar claramente quando ele foi recolhido ou quando a oportunidade acabou.

**Decisão em aberto.** Definir a janela de coleta, onde o osso pode cair e como a coleta afeta o esqueleto. Se a onda bloquear o caminho mais curto, o jogador precisa conseguir pesar o desvio contra o custo de enfrentar o tiro mais forte.

### Golem · ritmo e deslocamento

O golem dá dash. O jogador precisa acompanhar o deslocamento e sincronizar sua ação com o dash dele. Sua função é fazer o jogador ler uma cadência e mudar de posição na hora certa.

**Proposta visual.** Dar peso à preparação, deixar clara a direção do dash e marcar o fim do deslocamento com uma pose distinta. A animação ajuda a entender o instante da resposta.

**Decisão em aberto.** Definir em que trecho do dash começa a resposta e o que a sincronia concede, como ganhar ângulo ou aproveitar uma janela de ataque. A regra deve caber em uma frase antes de multiplicar variações do golem.

### Ratos e morcegos · pressão de bando

Eles se movem em grupo, podem fechar um cerco e fazer o jogador recuar. A jogada aparece na posição do bando e no espaço que está sumindo. O papel funciona mesmo que cada criatura tenha um comportamento individual simples.

**Proposta visual.** Dar leitura ao contorno e à direção do grupo, preservando os vãos entre massas. Poses, altura aparente e trajetória podem distinguir ratos de morcegos em movimento.

**Decisão em aberto.** Manter os dois como variações da mesma pressão já é válido. Se um deles ganhar papel próprio, diferenciar a rota que fecha ou a ação que incentiva. Por exemplo, um bando comprime o chão e outro corta a saída lateral. É uma hipótese de design.

### Tesoureiro · controle de rotas

O nome é provisório. Ele coloca raios que podem fechar uma rota. Atravessar os raios aplica um debuff. A intenção é que ele consiga posicioná-los para encurralar o jogador ou facilitar a aproximação de outra criatura.

**Proposta visual.** Separar o aviso da linha ativa e deixar visíveis a extensão do raio e o estado de quem cruzou. O jogador precisa perceber por onde ainda consegue sair e o custo de atravessar.

**Decisão em aberto.** Definir o debuff, a duração dos raios e a regra de posicionamento. Uma primeira regra possível é tentar fechar a rota mais direta, preservando uma saída visível. O jogador pode escolher o desvio ou cruzar aceitando o debuff.

## Combinação de inimigos

**Pressão principal + pressão complementar + saída legível.** Uma boa dupla muda a decisão de combate. A primeira pressão faz o jogador querer ir a algum lugar ou agir em certo momento. A segunda muda o custo dessa escolha. A saída pode ser uma rota, uma janela de tempo, um alvo prioritário ou uma concessão consciente.

| Combinação proposta | Decisão que cria | Regra a preservar |
| --- | --- | --- |
| Esqueleto rosa + bando | Pegar o osso agora ou abrir espaço antes de desviar | O osso e o caminho até ele continuam legíveis no meio do grupo |
| Golem + bando | Acompanhar o dash ou sair primeiro da formação que ameaça cercar | A cadência do golem continua clara durante a aproximação do grupo |
| Tesoureiro + bando | Usar a rota livre, atravessar com debuff ou abrir espaço antes que o bando feche | O cerco tem uma saída perceptível e tempo para reagir |
| Tesoureiro + esqueleto rosa | Dar a volta para pegar o osso ou aceitar o custo de cruzar o raio | A janela de coleta e a ativação do raio deixam a escolha executável |

Apresente o papel de cada criatura em uma situação simples antes de empilhá-los. Para aumentar a dificuldade, mude a combinação, o ângulo de chegada ou a sobreposição dos sinais. Use quantidade e vida para regular pressão depois que a decisão da onda estiver definida.

## Fórmula das armas

**Zona favorável → ação → compromisso → recompensa → reposicionamento.** Cada arma tem uma condição em que rende mais, uma ação pela qual o jogador busca essa condição e um custo que o faz escolher quando usá-la.

| Campo | O que definir |
| --- | --- |
| Posição | Perto, longe, alinhado, no flanco ou junto a uma passagem |
| Preparação | Abrir distância, conduzir inimigos para uma área, esperar uma janela ou criar espaço |
| Compromisso | Tempo de preparo, alcance limitado, direção escolhida ou área fixa |
| Recompensa | Acertar de um ângulo seguro, controlar uma rota, dispersar o bando ou aproveitar uma abertura |
| Saída | Para onde o jogador quer ir depois do golpe e o que o obriga a se mover |

### Arco · distância e linha de tiro

O arco aparece na build documentada. A proposta é fazer o posicionamento importar pelo ângulo e pela distância. O jogador abre espaço, acha uma linha de tiro e decide se usa a janela para disparar ou continua se movendo. Um bando que vem de lado ou um raio que corta a passagem muda onde vale ficar.

### Grimório · controle de uma área

Proposta de arma. O jogador marca um ponto e conduz criaturas para lá. O compromisso é escolher onde gastar o efeito antes de todos os inimigos chegarem. O ganho vem de prever a rota e concentrar ameaças na área marcada.

### Combinações de armas

**Uma arma cria a situação e a outra aproveita.** Com arco e grimório, uma rota possível seria marcar uma passagem, atrair o bando e se deslocar para um ângulo de tiro. Outra seria usar a distância oferecida pelo arco para ganhar tempo de preparar a marca. A ordem pode mudar com a onda.

Defina qual situação cada combinação resolve e qual problema continua exigindo movimento. Um par que cobre tudo com a mesma rota e o mesmo ritmo tende a apagar a identidade das duas armas. Os exemplos descrevem interações desejadas. A forma de equipar, alternar ou combinar efeitos ainda está em aberto.

## Fórmula da arena

**Marco → rotas diferentes → custo de cada rota → mudança durante a onda.** Um marco ajuda a localizar o jogador. As rotas dão escolhas se oferecem vantagens distintas. Os inimigos e as armas mudam o valor dessas rotas ao longo da luta.

Exemplo de layout. Uma ruína baixa divide um trecho aberto e uma passagem curta. O espaço aberto dá margem para desviar do golem, mas alonga o caminho até o osso. A passagem aproxima o jogador do objetivo e também dá ao Tesoureiro um ponto para pressionar. Para o arco, interessa onde existe uma linha de tiro. Para o grimório, interessa onde a passagem concentra o bando.

O upgrade completo do cenário pode ficar para o fim. Antes disso, basta decidir por onde dá para passar, desviar, atirar e escapar de um cerco. Quando o cenário ganhar arte, concentre detalhes nas bordas e nos marcos e mantenha as áreas de luta claras. [Diagnóstico da build local](diagnostico-build-local.md)

## Como a arte comunica as regras

| O jogador precisa ler | O que a arte e o som podem mostrar |
| --- | --- |
| Quem é a ameaça | Silhueta, proporção, movimento e cor dominante |
| O ataque vai acontecer | Pose de antecipação, direção, marca de chão ou som curto |
| Onde o ataque vale | Tamanho e contorno do efeito em relação à área que ele ocupa |
| O que aconteceu | Impacto distinto, mudança de estado, efeito de coleta ou feedback de debuff |
| Quando é minha vez | Recuperação, fim do raio, osso recolhido ou pausa no avanço |

Comece pelos sinais que mudam uma decisão. O rosa pode identificar a mecânica do osso, mas a forma e o movimento também precisam ajudar a reconhecê-lo. Separe brilho decorativo de aviso de ataque. A flecha com ponta clara, já observada na build, é uma referência interna de direção visível durante o combate. [Técnicas para estudo](tecnicas-para-estudo.md) · [Direção de arte](referencias-pinterest.md)

## Ordem das próximas decisões

1. **Mapear o elenco existente.** Escrever uma frase de papel e resposta por inimigo. Identificar quem já cria uma decisão, quem funciona como pressão de grupo e onde há papel repetido. Dar mecânica própria quando ela acrescentar uma decisão ao conjunto.
2. **Fechar as regras dos casos mais claros.** Especificar a coleta do osso, a janela de sincronia do golem, como o bando cerca e como o Tesoureiro escolhe uma rota para fechar. Definir sinais e consequências junto das regras.
3. **Desenhar as ondas por interação.** Começar com um problema claro e introduzir uma combinação em que a melhor resposta precise ser adaptada. Escrever a saída esperada ao lado de cada pressão.
4. **Definir o espaço de cada arma.** Começar pelo arco e por uma arma que favoreça outra posição. Registrar como os dois estilos lidam com a mesma onda e onde podem se complementar.
5. **Refinar o cenário depois.** Manter marcos e rotas em blocos simples enquanto as necessidades do combate se definem. Usar essas necessidades para orientar a repaginação visual, o relevo e os elementos de cada bioma.

Uma proposta nova entra no guia quando dá para explicar **o que ela faz o jogador perceber, decidir ou executar**. Para cada entrada, registrar também quais detalhes já existem no jogo, quais foram propostos e quais ainda precisam de decisão.

## Design e jogabilidade

Esta seção registra a proposta inicial e a leitura da build `3e7081c`. A ordem de trabalho acima incorpora as decisões discutidas depois, incluindo os inimigos que já foram descritos.

### Proposta e diferencial

**Proposta de trabalho.** Entrar rápido numa arena colorida e sobreviver a ondas em que dá para ler a ameaça, decidir como reagir e sentir o impacto da própria resposta. O combate ganha identidade quando a silhueta, a cor e o movimento de cada inimigo anunciam uma decisão diferente. O primeiro público imaginado é quem joga ação 2D no PC.

**Ciclo da primeira onda.** Mostrar uma ameaça com tempo suficiente para percebê-la. Dar ao jogador espaço para mudar de posição, contornar ou aproveitar a abertura para atacar. O acerto, o erro e a recuperação do inimigo devem ser distinguíveis mesmo com várias animações em tela.

### Crítica da build e decisões de design

Na build `3e7081c`, o chapéu azul ajudava a localizar o personagem, a flecha com ponta clara indicava direção, e o HUD escuro mantinha vida, experiência, onda e equipamento legíveis. O menu dava bastante espaço ao ranking offline vazio, enquanto os inimigos marrons se misturavam à grama. Estas são observações da versão registrada e pontos para conferir na build atual. [Diagnóstico da build local](diagnostico-build-local.md)

| Área | Decisão proposta | O que conferir no jogo |
| --- | --- | --- |
| Entrada | Manter Nova partida como ação dominante e dar menos peso ao ranking quando estiver vazio ou indisponível. Levar a tipografia, a cor e as formas da arena para o menu. | A ação principal aparece de imediato e a primeira tela já dá uma noção do jogo. |
| Inimigo | Começar com um inimigo original de aproximação curta. Definir uma silhueta reconhecível, uma pose de preparação e uma recuperação que abre espaço para responder. | Dá para reconhecer a criatura e interpretar o que ela fará mesmo em grupo. |
| Arma e impacto | Usar a flecha da build como referência interna de direção. Distinguir disparo, voo e acerto por forma e duração. | O jogador entende para onde o golpe foi e se acertou, mesmo durante uma onda. |
| Arena | Concentrar detalhe nas bordas e usar um marco de orientação. Usar piso mais calmo sob as criaturas e dar espaço para recuar e contornar. | O caminho permanece visível e o inimigo se separa do piso claro e escuro. |
| Variedade | Dar ao segundo inimigo uma função que mude a resposta, como controlar espaço enquanto o primeiro pressiona de perto. Usar cor e silhueta para comunicar a função. | A nova criatura pede uma escolha de posição ou de tempo diferente. |
| Polimento | Dar prioridade aos efeitos de preparação, voo e impacto. Reservar as cores e brilhos mais fortes para sinais que importam na luta. | Água, shaders e animações de cenário podem aparecer sem esconder ameaça, projétil ou pickup. |

### Ordem de trabalho

1. Escolher uma arena, uma arma e um inimigo. Usar a primeira onda para ajustar entrada, espaço de movimento e clareza do golpe.
2. Definir as poses e o timing de `idle`, `walk` e `attack`, com atenção à antecipação, ao impacto e à recuperação. Integrar os arquivos com a [sequência de produção](tecnologias.md#piloto-no-dungeon-for-fun).
3. Ajustar o piso e a interface com personagem, inimigo, projétil e efeitos juntos na câmera do jogo.
4. Adicionar um segundo inimigo com uma função própria. A partir dessa combinação, decidir quais variantes de bioma, equipamento e efeitos valem o próximo lote de arte.

[Direção de arte](referencias-pinterest.md) · [Guia de técnicas](tecnicas-para-estudo.md)

## Perguntas para a próxima rodada

Pode responder por assunto, em qualquer ordem, ou mandar tudo misturado. Ao registrar uma mudança, anote **o que existe hoje, o que você quer mudar e por quê**. Quando a ideia já virar regra, acrescente **o que o jogador vê, o que pode fazer e o que acontece depois**.

| Área | Pergunta para abrir a conversa |
| --- | --- |
| Proposta e loop | Qual momento de uma partida você mostraria para explicar a graça do Dungeon for Fun? O que deve acontecer entre entrar na arena, sobreviver a uma onda e querer continuar? |
| Jogador e movimento | O que você quer que seja gostoso de fazer mesmo sem inimigos na tela? Onde o controle atual parece pesado, escorregadio ou lento? |
| Inimigos e IA | Quais inimigos atuais você manteria como estão? Para cada um que mudar, que reação você quer provocar no jogador? |
| Ondas e dificuldade | Como a primeira onda deve ensinar a ler uma ameaça? Depois, a dificuldade deve crescer mais pelo ritmo, pelo cerco ou pelas combinações de inimigos? |
| Armas e equipamentos | Quais armas deveriam jogar de jeitos claramente diferentes? Qual combinação você quer que abra uma estratégia que nenhuma das duas oferece sozinha? |
| Progressão e recompensas | O que deve mudar dentro de uma partida e o que deve ficar para a próxima? Que recompensa faria você mudar de estratégia no meio da onda? |
| Arenas, biomas e mundo | Que decisão de rota você quer que a arena provoque mesmo com arte provisória? Que lugar, clima ou criatura faria um bioma ser lembrado? |
| Arte, animação e efeitos | O que deve marcar a cara do jogo à primeira vista? Entre as fichas 067, 080 e 132, que traço você puxaria de cada uma e em qual personagem, ataque ou cenário ele apareceria? |
| Trilha e sons | Que clima a música deve criar entre ondas e durante o combate? Quais eventos, como o osso rosa disponível ou a preparação do dash, você quer que o jogador reconheça pelo som? |
| HUD, menus e entrada | O que precisa estar sempre fácil de ler no meio da luta? Qual tela ou etapa entre abrir o jogo e começar a jogar mais te incomoda hoje? |
| Plataforma, controles e escopo | O foco continua sendo PC? Quais controles precisam estar bons desde o começo? Que três mudanças você faria primeiro e quais deixaria para depois, incluindo o upgrade do cenário? |

**Se quiser começar por uma só:** qual parte da partida atual você mais quer preservar e qual mudança deixaria essa parte ainda mais com a cara do Dungeon for Fun?
