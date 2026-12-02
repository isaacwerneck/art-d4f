# Manual de Animação, Timing e VFX

Manual oficial de movimento, cadência de combate e efeitos visuais do **Dungeon for Fun**. Complementa o [Manual de Identidade Visual e Sprites](tecnicas-para-estudo.md).

---

## 1. Direção de Movimento: Elástico, Expressivo e Cartunesco

A pixel art nítida do Dungeon for Fun ganha vida com **movimento elástico, exagerado, expressivo e cheio de personalidade** (inspiração: *Sol Cesto*, *Terraria* e *Undertale/Deltarune*):

- **Exagero com leitura:** comprima antes de saltar ou investir (*squash*), estique no momento da soltura/impulso (*stretch*) e deixe pontas de chapéu, capas, tecidos e armas completarem o arco com atraso (*follow-through*).
- **Personalidade em todo estado:** mesmo em repouso (`idle`), cada personagem e inimigo deve transmitir atitude (respiração viva, olhar, balanço de arma ou tremor característico) — nunca parecer estátua rígida.
- **Proibição de recorte duro:** esticar/comprimir exige **redesenhar pixels e silhueta quadro a quadro** para conservar o volume total do corpo. Nunca distorça um sprite pronto por interpolação ou rotação automática.

---

## 2. Pipeline no Aseprite + Lua / MCP

1. **Arquivo-fonte único:** todo sprite animado nasce em `.aseprite` organizado por:
   - **Camadas por função e profundidade:** corpo, roupa/capa, cabeça/chapéu, mão/arma, e **VFX/rastro em camada separada** (para validar que a pose funciona mesmo com o brilho desligado).
   - **Tags obrigatórias:** nomeadas por `<estado>_<direcao>` ou seguindo o contrato do manifesto (`idle`, `walk`, `attack`/`cast`, `hurt`; para inimigos especiais também `warn`, `active`, `recover`, `spent`).
   - **Quatro direções completas (`down`, `left`, `up`, `right`):** obrigatórias para protagonistas e para todos os inimigos na repaginação v2.
2. **Automação consciente:** o MCP `aseprite-ai-artist` ou scripts Lua via CLI do Aseprite podem gerar bloqueios iniciais, espelhar referências ou exportar `--sheet` + `--data`, mas **toda pose-chave e transição deve ser revisada em grade `1×`**.
3. **Variante sem arma:** quando o jogo renderiza equipamentos sobrepostos (caso das armas extras do Mago), exportar também a variante com a camada de arma/magia oculta e a mão visível.

---

## 3. Regra de Ouro do Timing em Combate (60 Hz)

A simulação do `dungeon4fun` roda a **60 ticks/segundo** (`1 tick ≈ 16,67 ms`). Toda ação de combate deve dividir o tempo em **3 fases claras**:

1. **Antecipação (*Windup / Warn*):** pose ampla, recuo claro do corpo/arma, concentração de luz ou marca no chão. Precisa durar tempo suficiente para o olho ler **o que vai acontecer** antes de punir.
2. **Ação / Soltura (*Active / Strike / Release*):** **curta, rápida e explosiva** (1 a 3 quadros bem marcados, com arco amplo, *smear frame* quando ajudar e impacto instantâneo).
3. **Recuperação (*Recover*):** retorno com peso e acomodação secundária (*follow-through* de roupas e armas), abrindo uma janela visível de respiro ou contra-ataque.

| Tipo de ciclo | Regra prática de ritmo | O que precisa aparecer |
| :--- | :--- | :--- |
| **Repouso (`idle`)** | 4–8 quadros em loop assimétrico (pausa maior no topo/base da respiração) | Respiração no tronco, leve balanço de tecido/cajado, piscada curta (se tiver olhos visíveis). |
| **Caminhada (`walk`)** | 8–12 quadros simétricos (dois passos completos) | Contato claro do pé, descida do quadril no impacto, passagem nítida do joelho/bota e balanço oposto dos braços. |
| **Ataque do jogador** | Preparo curto e firme → soltura em ~45–65 ms → recuperação legível | A ponta da arma/cajado lidera o gesto; a câmera/arena sente o momento exato do disparo ou corte (`events.release` / `events.strike`). |
| **Ataque de inimigo** | Antecipação telegrafada → avanço/disparo claro → recuperação aberta | O jogador entende a direção e o alcance **mesmo sem partículas ou texto** (a pose sozinha já entrega o aviso). |
| **Dano (`hurt`)** | Reação imediata no 1º quadro (recuo de guarda + flash breve) | Deve ser lido em movimento sem deslocar o colisor físico nem prender o sprite por tempo demais. |

---

## 4. Benchmarks Aprovados no Projeto

Use estes dois modelos já integrados ao `../dungeon4fun` e visíveis nos visores deste site como referência de medidas e cadência:

### Mago (`mago-quatro-direcoes.aseprite`)
- **Grade:** célula `120 × 124 px` · folha `1440 × 1364 px` · `132` quadros · `12` tags · pivô `(60, 116)` · `36 × 37` unidades no jogo.
- **Tempos (vista frontal, 60 Hz):**
  - `idle` (8 quadros): `270, 145, 140, 185, 65, 65, 90, 230 ms`
  - `walk` (12 quadros): `85, 80, 60, 65, 75, 65` (repete por passo)
  - `cast` (13 quadros): preparo firme (`140 ms`), extensão rápida (`55 → 45 ms`, soltura no tick `42`) e assentamento do chapéu (`95 → 135 ms`).

### Cavaleiro (`cavaleiro.aseprite`)
- **Grade:** célula `320 × 240 px` *(margem ampla para o arco da espada)* · folha `2560 × 4560 px` · `152` quadros · `16` tags · pivô `(160, 195)` · `64 × 48` unidades no jogo.
- **Tempos:**
  - `idle`: `6` quadros · `walk`: `12` quadros · `hurt`: `6` quadros
  - `attack` (14 quadros): preparo rápido de 4 ticks → **impacto circular 360° no tick 4** (`attack.events.strike`) → giro amplo e recuperação nos 18 ticks seguintes.

---

## 5. Efeitos Visuais (VFX), Projéteis e Ambiente Animado

- **Fidelidade à hitbox:** o contorno do golpe, explosão, raio ou fio deve corresponder fielmente à área e direção reais de dano (nunca exagerar visualmente a ponto de enganar o jogador sobre onde acerta).
- **Três etapas do projétil:** nascimento claro junto à arma/inimigo → voo com ponta ou núcleo de alto contraste (como a flecha clara da build) → impacto curto e dissipação que limpa a tela rápido.
- **Poluição zero em ondas cheias:** efeitos decorativos (brasas, água, cáusticas) têm contraste menor que avisos de combate. No modo **Reduced Motion** (opções de acessibilidade do jogo), partículas decorativas reduzem, mas **todo aviso mecânico permanece 100% visível**.
- **Água e líquidos ([ficha 149](fichas.md#ficha-149)):** separar rampa de profundidade da malha luminosa de superfície, animando em poucos quadros com sincronização contínua nas bordas dos tiles.

---

## 6. Checklist de Aprovação em Movimento

- [ ] A animação conta a ação inteira mesmo com a camada de VFX/clarão desligada?
- [ ] O volume corporal permanece coerente quadro a quadro (sem "encolher" ou tremer o pivô no chão)?
- [ ] A troca de direção (`Frente, Costas, Esquerda, Direita`) preserva silhueta, mão da arma e linha dos pés?
- [ ] O loop de `idle` e `walk` emenda sem engasgo na velocidade real (`60 Hz`)?
- [ ] O quadro de impacto/soltura coincide exatamente com o evento de gameplay no manifesto JSON?
- [ ] Passou no visor do site e no teste em arena real sobre o piso dos biomas (inclusive à noite)?
