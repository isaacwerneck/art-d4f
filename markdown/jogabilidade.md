# Jogabilidade do Dungeon for Fun

**Proposta de jogo.** Sobreviver a ondas de criaturas expressivas em arenas top-down. Ler o que cada inimigo anuncia, decidir onde se posicionar e transformar pressão em abertura usando movimento, ataque básico e armas adquiridas.

O inventário detalhado de cada sistema fica em [Visão geral do jogo](jogo.md).

## Pilares do combate

A identidade do combate nasce da relação entre três decisões simultâneas: **o inimigo pede uma resposta, a arma muda de onde e quando vale responder, e a arena define por onde essa resposta pode acontecer.**

| Pilar | Pergunta de design | O que muda na partida |
| :--- | :--- | :--- |
| **Inimigos** | O que esse inimigo me faz fazer? | Mover, interromper, buscar um objeto, sincronizar uma ação ou mudar prioridade |
| **Armas** | Onde e quando essa arma me favorece? | Distância, ângulo, ritmo, trajeto e compromisso antes da próxima abertura |
| **Ondas** | Que dois problemas preciso resolver juntos? | A prioridade muda quando papéis diferentes se sobrepõem |
| **Arena** | Que caminho posso escolher agora? | Linha de tiro, espaço de recuo, custo de desvio e risco de cerco |

- **Loop de troca:** `perceber → decidir → agir → aproveitar a abertura`.
- **Controles básicos (padrão offline/remapeável):** movimentação em `WASD`/setas; **Espaço** executa o ataque básico do personagem escolhido (um toque por ataque, sem repetição automática ao segurar); **Q** ativa a habilidade de mobilidade equipada; **E** interage (ex.: mercador em partida). Veja [Mago](personagem.md#combate-e-ataque-basico), [Cavaleiro](cavaleiro.md#combate-e-ataque-basico) e [Menus → Opções](menus.md#opcoes-acessibilidade-e-controles).

## Mecânica de Parry (Needle Guard)

- **No código local (`gameplay/parry.js`, `gameplay/levelup.js`):** habilitada ao adquirir a carta **Needle Guard** (disponível para personagens com ataque básico radial, atualmente o [Cavaleiro](cavaleiro.md#combate-e-ataque-basico)).
- **Janela defensiva:** ao iniciar o ataque básico, abre uma janela de `12` ticks (`0,2 s`) no raio corpo a corpo (limitado ao teto de `40` px) que intercepta projéteis hostis em trajetória — incluindo disparos de maldição rosa (`curse`) e tiros de torreta — preservando ossos rosa coletáveis (`pinkBone`).
- **Recarga e feedback:** recarga base de `6 s` (`360` ticks), reduzível em `1 s` por nível da carta **Guard Rhythm** até o mínimo de `3 s`; emite VFX dourado e texto flutuante `PARRY` no ponto de interceptação.

## Diretor de Combate

- **No código local (`gameplay/combatDirector.js`):** controle determinístico de admissão que evita sobreposições impossíveis e preserva espaço de resposta sem alterar atributos do jogador nem remover perigos de terreno.
- **Limites de densidade:** teto de inimigos vivos por onda de `min(72, 20 + 4 × onda)` (também limita eclosões de casulo) e limite local na região de `240` px ao redor do jogador de `24` projéteis hostis e `3` coletáveis (`pinkBone`).
- **Slots e cadência de preparo:** limita ataques simultâneos em preparação por onda (`1` nas ondas `1–4`, `2` nas ondas `5–10` e `3` da onda `11` em diante) e impõe intervalo mínimo de `21` ticks (`0,35 s`) entre emissões.
- **Corredor de fuga (`escapeRoute`) e compatibilidade:** antes de liberar ataques territoriais (*Costureiros*, *Carcereiro*, *Peregrino*), investidas (*Golem*) ou projéteis, valida se há uma rota de fuga livre em `60–180` ticks (com até uma mudança de direção). Evita empilhar territórios incompatíveis (a arena do *Tecelão do Cárcere* e a corrente ativa do *Carcereiro* bloqueiam outros ataques territoriais) e coordena combos pontuais a partir da onda `5` (`thread-charge`, `chain-shot`, `mark-shot`, `pursuit-shot`).

## Ensino contextual em run

- **No código local (`gameplay/guidance.js`):** exibe avisos únicos por run (com relógio pausado durante menus/pausa) na primeira aparição próxima (`< 180` px em estado de aviso) de ameaças especiais — `weaver`, `weaverDetonator`, `weaverCutter`, `weaverPendular`, `weaverCage`, `jailer` e `pilgrim` — além da primeira aquisição de *Lunar Thread* e da chegada do [mercador](mundo.md#mercador-em-partida-the-quiet-bargainer).

## Efeitos de estado

Consolidado das regras ativas em `gameplay/statusEffects.js`, `entities/enemy.js`, `gameplay/shots.js`, `entities/weaverFamily.js`, `entities/jailerChain.js`, `gameplay/playing.js` e `gameplay/weaponSpecializations.js`:

### Nos inimigos

- **Regra comum de dano contínuo (`applyDot`):** reaplicar `burn`, `poison` ou `bleed` nunca atrasa nem reinicia o próximo tick pendente e preserva a maior duração/dano e o menor intervalo.
- **Queimadura (`burn`):** dano periódico padrão a cada `30` ticks (`0,5 s`), aplicado por *Fireball*, *Ember Blade* (`120 + nível × 36` ticks; `1 + floor(nível / 2)` de dano), *Echo Recall (ember)* e ramos *Inferno* / *Embers*. Com *Living Ash*, inimigos derrotados queimando deixam até `4` brasas aliadas (`2 s`, `1` de dano por nível a cada `0,5 s`).
- **Veneno (`poison`):** dano periódico padrão a cada `30` ticks (`0,5 s`), aplicado por *Poison Orb*, nuvem de veneno (*Ember Mortar* + *Poison Orb*) e ramos *Toxin* / *Venom*.
- **Sangramento (`bleed`):** dano periódico padrão de `1` a cada `30` ticks (`0,5 s`), aplicado pelos ramos físicos *Bleed*, *Wound*, *Rupture*, *Edge* N2 e *Razor* N2 (*Fan of Knives*).
- **Lentidão (`slowTimer`):** reduz a velocidade de movimento do inimigo para `40%` (`-60%`). Aplicada por *Ice Lance* (`3,5 s`), *Teleport (arrival)*, *Echo Recall (frost)* e ramos *Winter*, *Frost*, *Shock* e *Silence*. Pode ser consumida por *Cold Stitch* (golpe corpo a corpo) ou *Void Rail* (estilhaço em raio de `24` px).
- **Atordoamento / Congelamento (`freezeTimer`):** imobiliza inimigos comuns (não afeta `boss`/elites e interrompe canalizações como a corrente do *Carcereiro*). Aplicado por *Repulse (shockwave)* N2 (`24` ticks) e ramos N2 de *Winter*, *Shock* e *Silence* (`12` ticks).
- **Repulsão (`knockback`):** empurra inimigos com decaimento de `×0,72` por tick e colisão com paredes (exceto inimigos `phasing`, como o *Morcego*). Fontes: *Shock Impact*, *Repulse*, *Dash (impact)* N2, onda defensiva ao sofrer dano (`58` px) e ramos N2 de *Blast*, *Judgment* e *Resonance*.

### No jogador

- **Água rasa (`terrainSlow`):** poças na arena reduzem a velocidade de movimento para `70%` (`-30%`).
- **Molhado (`wetTimer`):** projétil de água do *Peixe* aplica `150` ticks (`2,5 s`), reduzindo a velocidade de movimento para `50%` e a velocidade de recuperação do ataque básico pela metade (`0,5×`).
- **Fios e pêndulo (`threadSlowTimer`, `pendularSlowTimer`, `threadBoostTimer`):** fios do *Costureiro* e fase azul do *Costureiro Pendular* reduzem a velocidade para `65%` (`18` ticks); a fase amarela do *Pendular* concede `+25%` de velocidade por `90` ticks (`1,5 s`). *Speed Boost* e *Phase Walk (purification)* removem lentidões (N2 de *Purification* limpa também efeitos contínuos nocivos).
- **Prisão por corrente (`chainBinding`):** o gancho do *Carcereiro* prende o jogador em raio de `72` px por `150` ticks (`2,5 s`, exibido como `BOUND` no HUD). Solta-se destruindo o cadeado (`3` HP), congelando/interrompendo o *Carcereiro*, usando *Phase Walk* ou aguardando o término (concede `240` ticks / `4 s` de imunidade).
- **Armadura, Espinhos e Invulnerabilidade:** *Iron Skin* reduz o dano recebido (mínimo `1` por golpe, aplicado após multiplicadores de maldição e desafio); *Thorns* reflete `20%` por nível (até `80%`) do dano de contato sofrido; *Dash* e pós-dano concedem `invulnerability` breve (`GUARDED`).
- **Buffs temporários de vasos (`worldBoosts`):** duram `10 s` (`600` ticks) — `+30%` de dano (`damage`), `+25%` de velocidade (`speed`) ou `+25%` de avanço na recarga das armas (`shots`). Veja [Itens](itens.md#recompensas-de-vasos).

## Fórmula dos inimigos

Use a sequência **`Papel → Sinal → Problema → Resposta → Consequência → Abertura`** para projetar ou revisar qualquer criatura:

1. **Papel:** que pressão exerce (ocupar espaço, perseguir, cortar rota, impor timing, criar objetivo no chão).
2. **Sinal:** pose, movimento, objeto, marca de chão ou som que anuncia o perigo antes do impacto.
3. **Problema:** o que muda na luta enquanto a pressão está ativa.
4. **Resposta:** ação concreta do jogador (verbo + momento certo).
5. **Consequência:** ganho claro ao responder ou penalidade visível ao ignorar.
6. **Abertura:** espaço, tempo ou vantagem conquistada depois de lidar com a ameaça.

## Inimigos já descritos em design

| Inimigo | Papel | Mecânica e regra | Decisões em aberto |
| :--- | :--- | :--- | :--- |
| **Esqueleto rosa** (`boneSkeleton`) | Objetivo temporário | Lança um osso rosa no chão; coletar o osso evita um disparo de maldição mais forte, criando motivo para sair da rota segura. | Ajustar janela de coleta e risco quando o bando bloqueia o caminho. |
| **Golem** (`golem`) | Ritmo e deslocamento | Dá dash telegrafado; o jogador lê a cadência e muda de posição na hora certa para ganhar ângulo. | Fechar a janela exata de resposta e a recompensa de contra-ataque. |
| **Ratos e morcegos** (`rat`, `bat`) | Pressão de bando | Avançam em grupo para fechar rotas e comprimir espaço, elevando o custo de ficar parado. | Avaliar diferenciação de rota entre o bando terrestre (ratos) e o aéreo (morcegos). |
| **Tesoureiro** *(provisório)* | Controle de rotas | Posiciona raios que fecham passagens; atravessar aplica debuff, forçando escolha entre desviar ou aceitar o custo. | Definir debuff, duração dos raios e regra de posicionamento. |

## Combinação de inimigos

**Pressão principal + pressão complementar + saída legível.** Uma boa onda cruza papéis que disputam a mesma escolha do jogador sem remover toda saída:

| Combinação | Decisão criada | Regra a preservar |
| :--- | :--- | :--- |
| **Esqueleto rosa + bando** | Arriscar pegar o osso agora ou abrir espaço antes | O osso e o caminho até ele seguem legíveis no meio do grupo |
| **Golem + bando** | Acompanhar o dash ou sair antes que o bando feche | A preparação do golem continua visível durante a aproximação |
| **Tesoureiro + bando** | Contornar pela rota livre, cruzar o raio com debuff ou limpar passagem | Sempre existe uma saída perceptível com tempo de reação |
| **Tesoureiro + esqueleto rosa** | Dar a volta até o osso ou pagar o debuff para encurtar caminho | Janela de coleta e ativação do raio permitem executar a escolha |

## Fórmula das armas

Cada arma precisa responder a **`Zona favorável → Ação → Compromisso → Recompensa → Reposicionamento`**:

- **Arco (`bow`) — linha de tiro e distância:** rende quando o jogador abre espaço e alinha vários alvos na mesma reta; um bando lateral ou um raio muda onde vale parar.
- **Grimório *(proposta)* — controle de área:** o jogador marca um ponto e atrai criaturas até lá; o compromisso é investir a marca prevendo a rota do grupo.
- **Regra de sinergia:** duas armas só combinam bem quando *uma cria a situação e a outra aproveita* (ex.: marcar uma passagem com o grimório e punir o alinhamento com o arco). Pares que funcionam exatamente da mesma forma apagam sua identidade.

## Fórmula da arena

**Marco de orientação → Rotas diferentes → Custo variável durante a onda.**

- O cenário precisa oferecer pontos claros de referência para o jogador se localizar no movimento.
- Espaços abertos favorecem desvio de investidas e linhas de tiro; passagens estreitas concentram bandos e valorizam controle de área, mas aumentam o risco de cerco.
- O detalhamento visual de biomas deve concentrar contraste em bordas e marcos, mantendo o piso de luta calmo para não competir com inimigos e projéteis.

## Como a arte comunica as regras

| O jogador precisa ler | Sinal visual / sonoro |
| :--- | :--- |
| **Quem é a ameaça** | Silhueta, proporção, cor dominante e movimento próprio |
| **O ataque vai acontecer** | Pose de antecipação, direção apontada, marca no chão ou som curto |
| **Onde o ataque vale** | Contorno e tamanho do efeito fiéis à área real de colisão |
| **O que aconteceu** | Impacto distinto, estado visual no alvo, efeito de coleta ou feedback de erro |
| **Quando é minha vez** | Pose de recuperação do inimigo, fim do risco ou pausa no avanço |

## Ordem das próximas decisões

1. **Consolidar personagens e combate básico:** fechar balanceamento e feel de [Mago](personagem.md) e [Cavaleiro](cavaleiro.md) no offline (e preparar futuros personagens).
2. **Revisar elenco e armas:** escrever a regra de decisão para cada criatura e arma do [catálogo](armas.md) que permanecer no jogo.
3. **Desenhar ondas por interação:** estruturar o ritmo das ondas em [Ondas](ondas.md) pela combinação de papéis, ajustando quantidade e vida só depois.
4. **Definir biomas e arenas:** fechar necessidades espaciais de cada mapa em [Mundo](mundo.md) antes de produzir arte final de cenário.
5. **Fechar áudio, desafios e online:** definir sinais sonoros prioritários ([Áudio](audio.md)), metas de desbloqueio ([Progressão](progressao.md)) e sincronização com o servidor (`db-d4f`).
