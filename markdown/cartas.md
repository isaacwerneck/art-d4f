# Cartas

Ofertas de level-up definidas em `gameplay/cards/cardEngine.js`, `gameplay/cards/expansionCards.js` e `gameplay/levelup.js`, além de trocas com risco em `gameplay/merchantTrade.js`.

- **Em aberto:** separar quais cartas geram mudança real de estilo de jogo/sinergia e quais são apenas bônus numéricos que podem ser enxugados. Veja [Armas](armas.md) e [Habilidades](habilidades.md).

## Ofertas de level-up e Reroll

- **No código local (`gameplay/levelup.js`, `gameplay/cards/cardEngine.js`):** cada subida de nível abre `3` cartas elegíveis (limitadas pelos slots ativos e nível máximo de cada carta).
  - **Níveis múltiplos de 5:** oferecem cartas do conjunto de mobilidade; nos níveis `5` e `10`, se houver slot de mobilidade livre, a seleção garante ofertas de aquisição.
  - **Pactos (Maldições):** há `5%` de chance de a `3ª` carta ser uma Maldição elegível; escolher uma abre modal de confirmação obrigatório antes de aplicar.
  - **Recompensa de chefe (`openRareLevelUp`):** filtra cartas raras e épicas quando há ao menos `3` opções elegíveis.
- **Reroll (`R` ou botão `Reroll`):** sorteia `3` novas ofertas sem consumir nível (até `16` tentativas para evitar cartas idênticas às atuais; bloqueado durante a confirmação de pactos). O jogador acumula até `3` cargas por partida, obtidas via *Fate Knot* no [Legado](progressao.md#catalogo-do-legado) ou via [coletável de elite](itens.md#coletaveis-de-elite-e-chefe).

## Mercador em run (The Quiet Bargainer)

- **No código local (`gameplay/merchantTrade.js`, `menu/merchant.js`):** o surgimento e o posicionamento na arena seguem [Mundo](mundo.md#mercador-em-partida-the-quiet-bargainer). Cada visita apresenta `3` ofertas fixas com confirmação explícita e permite no máximo **1 compra por visita** (sem uso de ecos/moedas):
  1. **Vitality:** concede uma carta normal elegível em troca de `15%` da vida máxima atual (mínimo `2`, exigindo que a vida máxima restante seja maior que `0`).
  2. **Memory:** concede uma carta normal elegível sacrificando `1` nível de uma carta já adquirida na partida (`cardLedger`, excluindo maldições e aquisições de armas). Se não houver carta removível elegível, cobra `20%` da vida máxima (mínimo `3`).
  3. **Pact:** concede uma Maldição elegível em troca de aceitar permanentemente sua penalidade naquela run.


<!-- catálogo-runtime -->

## Catálogo de ofertas

Inventário do código local do jogo 1.6.0, balanceamento 6. As capturas foram feitas no renderizador do jogo em cenas preparadas. São 110 entradas. Os títulos e IDs acompanham a interface do jogo, com efeitos traduzidos para o GDD.

## Aquisições de armas

| Ícone | Carta e ID | Raridade | Níveis | Efeito cadastrado |
| --- | --- | --- | --- | --- |
|  ![BOW](../imagens/catalogo-runtime/carta-shot_bow.png) | BOW · [Abrir arma](armas.md#armas-arma-bow) · `shot_bow` | Comum | Uma aquisição | Perfura todos / Dano: 5 |
|  ![EMBER MORTAR](../imagens/catalogo-runtime/carta-shot_mortar.png) | EMBER MORTAR · [Abrir arma](armas.md#armas-arma-mortar) · `shot_mortar` | Rara | Uma aquisição | Explode ao atingir / 5 de dano |
|  ![FAN OF KNIVES](../imagens/catalogo-runtime/carta-shot_fan.png) | FAN OF KNIVES · [Abrir arma](armas.md#armas-arma-fan) · `shot_fan` | Rara | Uma aquisição | Cone de cinco lâminas / 2 de dano cada |
|  ![FIREBALL](../imagens/catalogo-runtime/carta-shot_fireball.png) | FIREBALL · [Abrir arma](armas.md#armas-arma-fireball) · `shot_fireball` | Rara | Uma aquisição | Queima ao atingir / 2+8 de dano |
|  ![HOLLOW BELL](../imagens/catalogo-runtime/carta-shot_bell.png) | HOLLOW BELL · [Abrir arma](armas.md#armas-arma-bell) · `shot_bell` | Rara | 1 | Marca uma posição; explode após 0,7 s. |
|  ![ICE LANCE](../imagens/catalogo-runtime/carta-shot_ice.png) | ICE LANCE · [Abrir arma](armas.md#armas-arma-ice) · `shot_ice` | Rara | Uma aquisição | Reduz movimento em 60% por 3,5 s / Dano: 2 |
|  ![LUNAR THREAD](../imagens/catalogo-runtime/carta-shot_lunar.png) | LUNAR THREAD · [Abrir arma](armas.md#armas-arma-lunar) · `shot_lunar` | Rara | 1 | Fixa um fio cortante. Mova-se para varrer inimigos. |
|  ![POISON ORB](../imagens/catalogo-runtime/carta-shot_poison.png) | POISON ORB · [Abrir arma](armas.md#armas-arma-poison) · `shot_poison` | Rara | Uma aquisição | Envenena / 1+6 de dano |
|  ![SEEKER WISP](../imagens/catalogo-runtime/carta-shot_wisp.png) | SEEKER WISP · [Abrir arma](armas.md#armas-arma-wisp) · `shot_wisp` | Rara | Uma aquisição | Persegue alvos / 3 de dano |
|  ![SHURIKEN](../imagens/catalogo-runtime/carta-shot_shuriken.png) | SHURIKEN · [Abrir arma](armas.md#armas-arma-shuriken) · `shot_shuriken` | Rara | Uma aquisição | 4 direções simultâneas / Dano: 2 |
|  ![BLOOD NEEDLE](../imagens/catalogo-runtime/carta-shot_blood.png) | BLOOD NEEDLE · [Abrir arma](armas.md#armas-arma-blood) · `shot_blood` | Épica | Uma aquisição | Abates recuperam 1 de vida / 4 de dano |
|  ![BOOMERANG](../imagens/catalogo-runtime/carta-shot_boomerang.png) | BOOMERANG · [Abrir arma](armas.md#armas-arma-boomerang) · `shot_boomerang` | Épica | Uma aquisição | Retorna + perfura / Dano: 3 |
|  ![HOLY LIGHT](../imagens/catalogo-runtime/carta-shot_holy.png) | HOLY LIGHT · [Abrir arma](armas.md#armas-arma-holy) · `shot_holy` | Épica | Uma aquisição | Perfura / Dano: 7 |
|  ![LIGHTNING](../imagens/catalogo-runtime/carta-shot_lightning.png) | LIGHTNING · [Abrir arma](armas.md#armas-arma-lightning) · `shot_lightning` | Épica | Uma aquisição | Encadeia ×2 próximos / Dano: 2 |
|  ![VOID RAIL](../imagens/catalogo-runtime/carta-shot_rail.png) | VOID RAIL · [Abrir arma](armas.md#armas-arma-rail) · `shot_rail` | Épica | Uma aquisição | Perfura sem perder força / 6 de dano |

## Melhorias de armas durante a partida

**Might** acrescenta 1 de dano por nível. **Rhythm** reduz o intervalo em 16% por nível, com redução total limitada a 60%. **Split** acrescenta um disparo por nível. Cada variante vale para a arma indicada na carta.

| Ícone | Carta e ID | Raridade | Níveis | Efeito cadastrado |
| --- | --- | --- | --- | --- |
|  ![BLOOD NEEDLE MIGHT](../imagens/catalogo-runtime/carta-wup_blood_dmg.png) | BLOOD NEEDLE MIGHT · `wup_blood_dmg` | Comum | 6 | +1 de dano para BLOOD NEEDLE (0/6) |
|  ![BOOMERANG MIGHT](../imagens/catalogo-runtime/carta-wup_boomerang_dmg.png) | BOOMERANG MIGHT · `wup_boomerang_dmg` | Comum | 6 | +1 de dano para BOOMERANG (0/6) |
|  ![BOW MIGHT](../imagens/catalogo-runtime/carta-wup_bow_dmg.png) | BOW MIGHT · `wup_bow_dmg` | Comum | 6 | +1 de dano para BOW (0/6) |
|  ![EMBER MORTAR MIGHT](../imagens/catalogo-runtime/carta-wup_mortar_dmg.png) | EMBER MORTAR MIGHT · `wup_mortar_dmg` | Comum | 6 | +1 de dano para EMBER MORTAR (0/6) |
|  ![FAN OF KNIVES MIGHT](../imagens/catalogo-runtime/carta-wup_fan_dmg.png) | FAN OF KNIVES MIGHT · `wup_fan_dmg` | Comum | 6 | +1 de dano para FAN OF KNIVES (0/6) |
|  ![FIREBALL MIGHT](../imagens/catalogo-runtime/carta-wup_fireball_dmg.png) | FIREBALL MIGHT · `wup_fireball_dmg` | Comum | 6 | +1 de dano para FIREBALL (0/6) |
|  ![HOLLOW BELL MIGHT](../imagens/catalogo-runtime/carta-wup_bell_dmg.png) | HOLLOW BELL MIGHT · `wup_bell_dmg` | Comum | 6 | +1 de dano para HOLLOW BELL (0/6) |
|  ![HOLY LIGHT MIGHT](../imagens/catalogo-runtime/carta-wup_holy_dmg.png) | HOLY LIGHT MIGHT · `wup_holy_dmg` | Comum | 6 | +1 de dano para HOLY LIGHT (0/6) |
|  ![ICE LANCE MIGHT](../imagens/catalogo-runtime/carta-wup_ice_dmg.png) | ICE LANCE MIGHT · `wup_ice_dmg` | Comum | 6 | +1 de dano para ICE LANCE (0/6) |
|  ![LIGHTNING MIGHT](../imagens/catalogo-runtime/carta-wup_lightning_dmg.png) | LIGHTNING MIGHT · `wup_lightning_dmg` | Comum | 6 | +1 de dano para LIGHTNING (0/6) |
|  ![LUNAR THREAD MIGHT](../imagens/catalogo-runtime/carta-wup_lunar_dmg.png) | LUNAR THREAD MIGHT · `wup_lunar_dmg` | Comum | 6 | +1 de dano para LUNAR THREAD (0/6) |
|  ![POISON ORB MIGHT](../imagens/catalogo-runtime/carta-wup_poison_dmg.png) | POISON ORB MIGHT · `wup_poison_dmg` | Comum | 6 | +1 de dano para POISON ORB (0/6) |
|  ![SEEKER WISP MIGHT](../imagens/catalogo-runtime/carta-wup_wisp_dmg.png) | SEEKER WISP MIGHT · `wup_wisp_dmg` | Comum | 6 | +1 de dano para SEEKER WISP (0/6) |
|  ![SHURIKEN MIGHT](../imagens/catalogo-runtime/carta-wup_shuriken_dmg.png) | SHURIKEN MIGHT · `wup_shuriken_dmg` | Comum | 6 | +1 de dano para SHURIKEN (0/6) |
|  ![VOID RAIL MIGHT](../imagens/catalogo-runtime/carta-wup_rail_dmg.png) | VOID RAIL MIGHT · `wup_rail_dmg` | Comum | 6 | +1 de dano para VOID RAIL (0/6) |
|  ![BLOOD NEEDLE RHYTHM](../imagens/catalogo-runtime/carta-wup_blood_cdr.png) | BLOOD NEEDLE RHYTHM · `wup_blood_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para BLOOD NEEDLE (0/4) |
|  ![BOOMERANG RHYTHM](../imagens/catalogo-runtime/carta-wup_boomerang_cdr.png) | BOOMERANG RHYTHM · `wup_boomerang_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para BOOMERANG (0/4) |
|  ![BOW RHYTHM](../imagens/catalogo-runtime/carta-wup_bow_cdr.png) | BOW RHYTHM · `wup_bow_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para BOW (0/4) |
|  ![EMBER MORTAR RHYTHM](../imagens/catalogo-runtime/carta-wup_mortar_cdr.png) | EMBER MORTAR RHYTHM · `wup_mortar_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para EMBER MORTAR (0/4) |
|  ![FAN OF KNIVES RHYTHM](../imagens/catalogo-runtime/carta-wup_fan_cdr.png) | FAN OF KNIVES RHYTHM · `wup_fan_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para FAN OF KNIVES (0/4) |
|  ![FIREBALL RHYTHM](../imagens/catalogo-runtime/carta-wup_fireball_cdr.png) | FIREBALL RHYTHM · `wup_fireball_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para FIREBALL (0/4) |
|  ![HOLLOW BELL RHYTHM](../imagens/catalogo-runtime/carta-wup_bell_cdr.png) | HOLLOW BELL RHYTHM · `wup_bell_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para HOLLOW BELL (0/4) |
|  ![HOLY LIGHT RHYTHM](../imagens/catalogo-runtime/carta-wup_holy_cdr.png) | HOLY LIGHT RHYTHM · `wup_holy_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para HOLY LIGHT (0/4) |
|  ![ICE LANCE RHYTHM](../imagens/catalogo-runtime/carta-wup_ice_cdr.png) | ICE LANCE RHYTHM · `wup_ice_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para ICE LANCE (0/4) |
|  ![LIGHTNING RHYTHM](../imagens/catalogo-runtime/carta-wup_lightning_cdr.png) | LIGHTNING RHYTHM · `wup_lightning_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para LIGHTNING (0/4) |
|  ![LUNAR THREAD RHYTHM](../imagens/catalogo-runtime/carta-wup_lunar_cdr.png) | LUNAR THREAD RHYTHM · `wup_lunar_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para LUNAR THREAD (0/4) |
|  ![POISON ORB RHYTHM](../imagens/catalogo-runtime/carta-wup_poison_cdr.png) | POISON ORB RHYTHM · `wup_poison_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para POISON ORB (0/4) |
|  ![SEEKER WISP RHYTHM](../imagens/catalogo-runtime/carta-wup_wisp_cdr.png) | SEEKER WISP RHYTHM · `wup_wisp_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para SEEKER WISP (0/4) |
|  ![SHURIKEN RHYTHM](../imagens/catalogo-runtime/carta-wup_shuriken_cdr.png) | SHURIKEN RHYTHM · `wup_shuriken_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para SHURIKEN (0/4) |
|  ![VOID RAIL RHYTHM](../imagens/catalogo-runtime/carta-wup_rail_cdr.png) | VOID RAIL RHYTHM · `wup_rail_cdr` | Rara | 4 | -16% de recarga (teto total de 60%) para VOID RAIL (0/4) |
|  ![BLOOD NEEDLE SPLIT](../imagens/catalogo-runtime/carta-wup_blood_multi.png) | BLOOD NEEDLE SPLIT · `wup_blood_multi` | Épica | 3 | +1 projétil para BLOOD NEEDLE (0/3) |
|  ![BOOMERANG SPLIT](../imagens/catalogo-runtime/carta-wup_boomerang_multi.png) | BOOMERANG SPLIT · `wup_boomerang_multi` | Épica | 3 | +1 projétil para BOOMERANG (0/3) |
|  ![BOW SPLIT](../imagens/catalogo-runtime/carta-wup_bow_multi.png) | BOW SPLIT · `wup_bow_multi` | Épica | 3 | +1 projétil para BOW (0/3) |
|  ![EMBER MORTAR SPLIT](../imagens/catalogo-runtime/carta-wup_mortar_multi.png) | EMBER MORTAR SPLIT · `wup_mortar_multi` | Épica | 3 | +1 projétil para EMBER MORTAR (0/3) |
|  ![FAN OF KNIVES SPLIT](../imagens/catalogo-runtime/carta-wup_fan_multi.png) | FAN OF KNIVES SPLIT · `wup_fan_multi` | Épica | 3 | +1 projétil para FAN OF KNIVES (0/3) |
|  ![FIREBALL SPLIT](../imagens/catalogo-runtime/carta-wup_fireball_multi.png) | FIREBALL SPLIT · `wup_fireball_multi` | Épica | 3 | +1 projétil para FIREBALL (0/3) |
|  ![HOLLOW BELL SPLIT](../imagens/catalogo-runtime/carta-wup_bell_multi.png) | HOLLOW BELL SPLIT · `wup_bell_multi` | Épica | 3 | +1 projétil para HOLLOW BELL (0/3) |
|  ![HOLY LIGHT SPLIT](../imagens/catalogo-runtime/carta-wup_holy_multi.png) | HOLY LIGHT SPLIT · `wup_holy_multi` | Épica | 3 | +1 projétil para HOLY LIGHT (0/3) |
|  ![ICE LANCE SPLIT](../imagens/catalogo-runtime/carta-wup_ice_multi.png) | ICE LANCE SPLIT · `wup_ice_multi` | Épica | 3 | +1 projétil para ICE LANCE (0/3) |
|  ![LIGHTNING SPLIT](../imagens/catalogo-runtime/carta-wup_lightning_multi.png) | LIGHTNING SPLIT · `wup_lightning_multi` | Épica | 3 | +1 projétil para LIGHTNING (0/3) |
|  ![LUNAR THREAD SPLIT](../imagens/catalogo-runtime/carta-wup_lunar_multi.png) | LUNAR THREAD SPLIT · `wup_lunar_multi` | Épica | 3 | +1 projétil para LUNAR THREAD (0/3) |
|  ![POISON ORB SPLIT](../imagens/catalogo-runtime/carta-wup_poison_multi.png) | POISON ORB SPLIT · `wup_poison_multi` | Épica | 3 | +1 projétil para POISON ORB (0/3) |
|  ![SEEKER WISP SPLIT](../imagens/catalogo-runtime/carta-wup_wisp_multi.png) | SEEKER WISP SPLIT · `wup_wisp_multi` | Épica | 3 | +1 projétil para SEEKER WISP (0/3) |
|  ![SHURIKEN SPLIT](../imagens/catalogo-runtime/carta-wup_shuriken_multi.png) | SHURIKEN SPLIT · `wup_shuriken_multi` | Épica | 3 | +1 projétil para SHURIKEN (0/3) |
|  ![VOID RAIL SPLIT](../imagens/catalogo-runtime/carta-wup_rail_multi.png) | VOID RAIL SPLIT · `wup_rail_multi` | Épica | 3 | +1 projétil para VOID RAIL (0/3) |

## Cartas de mobilidade

| Ícone | Carta e ID | Raridade | Níveis | Efeito cadastrado |
| --- | --- | --- | --- | --- |
|  ![DASH REACH](../imagens/catalogo-runtime/carta-mobility_dash_power.png) | DASH REACH · `mobility_dash_power` | Comum | 3 | +10% de distância ou raio de pulso por nível. |
|  ![DASH RECOVERY](../imagens/catalogo-runtime/carta-mobility_dash_cooldown.png) | DASH RECOVERY · `mobility_dash_cooldown` | Comum | 3 | -8% de recarga por nível (redução total limitada a 25%). |
|  ![ECHO RECALL RECOVERY](../imagens/catalogo-runtime/carta-mobility_recall_cooldown.png) | ECHO RECALL RECOVERY · `mobility_recall_cooldown` | Comum | 3 | -8% de recarga por nível (redução total limitada a 25%). |
|  ![ECHO RECALL TIMING](../imagens/catalogo-runtime/carta-mobility_recall_duration.png) | ECHO RECALL TIMING · `mobility_recall_duration` | Comum | 3 | Retorna 0,2 s mais cedo por nível. |
|  ![PHASE WALK DURATION](../imagens/catalogo-runtime/carta-mobility_phase_duration.png) | PHASE WALK DURATION · `mobility_phase_duration` | Comum | 3 | +10% de duração do efeito por nível; a invulnerabilidade do dash não aumenta. |
|  ![PHASE WALK RECOVERY](../imagens/catalogo-runtime/carta-mobility_phase_cooldown.png) | PHASE WALK RECOVERY · `mobility_phase_cooldown` | Comum | 3 | -8% de recarga por nível (redução total limitada a 25%). |
|  ![REPULSE REACH](../imagens/catalogo-runtime/carta-mobility_repulse_power.png) | REPULSE REACH · `mobility_repulse_power` | Comum | 3 | +10% de distância ou raio de pulso por nível. |
|  ![REPULSE RECOVERY](../imagens/catalogo-runtime/carta-mobility_repulse_cooldown.png) | REPULSE RECOVERY · `mobility_repulse_cooldown` | Comum | 3 | -8% de recarga por nível (redução total limitada a 25%). |
|  ![SPEED BOOST DURATION](../imagens/catalogo-runtime/carta-mobility_boost_duration.png) | SPEED BOOST DURATION · `mobility_boost_duration` | Comum | 3 | +10% de duração do efeito por nível; a invulnerabilidade do dash não aumenta. |
|  ![SPEED BOOST REACH](../imagens/catalogo-runtime/carta-mobility_boost_power.png) | SPEED BOOST REACH · `mobility_boost_power` | Comum | 3 | +5 pontos percentuais de velocidade bônus por nível. |
|  ![SPEED BOOST RECOVERY](../imagens/catalogo-runtime/carta-mobility_boost_cooldown.png) | SPEED BOOST RECOVERY · `mobility_boost_cooldown` | Comum | 3 | -8% de recarga por nível (redução total limitada a 25%). |
|  ![TELEPORT REACH](../imagens/catalogo-runtime/carta-mobility_teleport_power.png) | TELEPORT REACH · `mobility_teleport_power` | Comum | 3 | +10% de distância ou raio de pulso por nível. |
|  ![TELEPORT RECOVERY](../imagens/catalogo-runtime/carta-mobility_teleport_cooldown.png) | TELEPORT RECOVERY · `mobility_teleport_cooldown` | Comum | 3 | -8% de recarga por nível (redução total limitada a 25%). |
|  ![DASH](../imagens/catalogo-runtime/carta-mobility_dash.png) | DASH · `mobility_dash` | Rara | 1 | Avanço curto bloqueado por paredes com invulnerabilidade breve. |
|  ![ECHO RECALL](../imagens/catalogo-runtime/carta-mobility_recall.png) | ECHO RECALL · `mobility_recall` | Rara | 1 | Marca sua posição e retorna após 2 s. Sem invulnerabilidade. |
|  ![PHASE WALK](../imagens/catalogo-runtime/carta-mobility_phase.png) | PHASE WALK · `mobility_phase` | Rara | 1 | Atravessa inimigos e fios; rompe correntes. Disparos e áreas ainda causam dano. |
|  ![REPULSE](../imagens/catalogo-runtime/carta-mobility_repulse.png) | REPULSE · `mobility_repulse` | Rara | 1 | Empurra inimigos próximos para longe e dá um pequeno passo à frente. |
|  ![SPEED BOOST](../imagens/catalogo-runtime/carta-mobility_boost.png) | SPEED BOOST · `mobility_boost` | Rara | 1 | Ganha +50% de velocidade por 3 s e remove lentidões atuais. |
|  ![TELEPORT](../imagens/catalogo-runtime/carta-mobility_teleport.png) | TELEPORT · `mobility_teleport` | Rara | 1 | Teleporta na direção do movimento (para onde olha se parado), dentro do alcance e em terreno livre. |

## Maldições

| Ícone | Carta e ID | Raridade | Níveis | Efeito cadastrado |
| --- | --- | --- | --- | --- |
|  ![BROKEN ECHO](../imagens/catalogo-runtime/carta-curse_echo.png) | BROKEN ECHO · `curse_echo` | Épica | 1 | Armas repetem o disparo com 35% do dano. CUSTO: +25% de intervalo entre disparos. Apenas nesta run. |
|  ![HUNGRY GLASS](../imagens/catalogo-runtime/carta-curse_glass.png) | HUNGRY GLASS · `curse_glass` | Épica | 1 | +25% de dano causado. CUSTO: +25% de dano sofrido. Apenas nesta run. |
|  ![STRIPPED STEP](../imagens/catalogo-runtime/carta-curse_stride.png) | STRIPPED STEP · `curse_stride` | Épica | 1 | +20% de velocidade de movimento. CUSTO: -20% de vida máxima. Apenas nesta run. |

## Passivas, sustentação e sinergias

| Ícone | Carta e ID | Raridade | Níveis | Efeito cadastrado |
| --- | --- | --- | --- | --- |
|  ![AGILITY](../imagens/catalogo-runtime/carta-speed.png) | AGILITY · `speed` | Comum | Sem limite cadastrado | +0,18 de velocidade de movimento |
|  ![DEXTERITY](../imagens/catalogo-runtime/carta-attackCooldown.png) | DEXTERITY · `attackCooldown` | Comum | 7 | Intervalo do ataque básico -0,083 s (Lv 0/7) |
|  ![STRENGTH](../imagens/catalogo-runtime/carta-attackDmg.png) | STRENGTH · `attackDmg` | Comum | Sem limite cadastrado | +0,75 de dano corpo a corpo |
|  ![VITALITY](../imagens/catalogo-runtime/carta-maxLife.png) | VITALITY · `maxLife` | Comum | Sem limite cadastrado | +5 de vida máxima e +5 de cura |
|  ![BATTLE TRANCE](../imagens/catalogo-runtime/carta-battle_trance.png) | BATTLE TRANCE · `battle_trance` | Rara | 3 | A cada 15 abates: +0,1 de velocidade por 10 s (Lv 0/3 → 1 acúmulo) |
|  ![COLD STITCH](../imagens/catalogo-runtime/carta-cold_stitch.png) | COLD STITCH · `cold_stitch` | Rara | 3 | Ataque corpo a corpo estilhaça inimigos lentos: consome a lentidão e causa dano em área de 35% do dano corpo a corpo por nível. |
|  ![EMBER BLADE](../imagens/catalogo-runtime/carta-melee_burn.png) | EMBER BLADE · `melee_burn` | Rara | 6 | Ataque básico incendeia inimigos (Lv 0/6 → queimadura de 2,6 s) |
|  ![FIREPOWER](../imagens/catalogo-runtime/carta-shot_damage.png) | FIREPOWER · `shot_damage` | Rara | Sem limite cadastrado | +2 de dano em todos os projéteis |
|  ![FORTUNE](../imagens/catalogo-runtime/carta-fortune.png) | FORTUNE · `fortune` | Rara | Sem limite cadastrado | +40% de ganho de XP (cumulativo) |
|  ![GLASS STEP](../imagens/catalogo-runtime/carta-glass_step.png) | GLASS STEP · `glass_step` | Rara | 3 | Percorra 120 px para carregar o próximo golpe corpo a corpo: um arco frontal causa 50% do dano corpo a corpo por nível. |
|  ![GUARD RHYTHM](../imagens/catalogo-runtime/carta-parry_cooldown.png) | GUARD RHYTHM · `parry_cooldown` | Rara | 3 | Recarga do Parry -1 s por nível. Próximo: 5 s (mínimo 3 s) |
|  ![IMPACT](../imagens/catalogo-runtime/carta-big_shots.png) | IMPACT · `big_shots` | Rara | 6 | +0,75 de tamanho e raio de colisão dos projéteis (teto de bônus 5) |
|  ![LIVING ASH](../imagens/catalogo-runtime/carta-living_ash.png) | LIVING ASH · `living_ash` | Rara | 3 | Inimigos em chamas deixam brasas aliadas ao morrer: 1 de dano por nível a cada 0,5 s por 2 s. Máx. 4. |
|  ![NEEDLE GUARD](../imagens/catalogo-runtime/carta-parry.png) | NEEDLE GUARD · `parry` | Rara | 1 | Ataque básico bloqueia projéteis hostis por 0,2 s (recarga de 6 s; ossos rosa coletáveis não são afetados). Veja [Parry](jogabilidade.md#mecanica-de-parry-needle-guard). |
|  ![REGENERATION](../imagens/catalogo-runtime/carta-regen.png) | REGENERATION · `regen` | Rara | Sem limite cadastrado | +1 HP a cada 4 segundos |
|  ![RESONANCE](../imagens/catalogo-runtime/carta-resonance.png) | RESONANCE · `resonance` | Rara | 3 | Disparos marcam inimigos por 3 s. Golpe corpo a corpo consome a marca: dano em área de 40% do dano corpo a corpo por nível. |
|  ![RUPTURE WAVE](../imagens/catalogo-runtime/carta-melee_range_plus.png) | RUPTURE WAVE · `melee_range_plus` | Rara | 6 | +8 de raio extra no ataque corpo a corpo (Lv 0/6) |
|  ![SHOCK IMPACT](../imagens/catalogo-runtime/carta-melee_knockback.png) | SHOCK IMPACT · `melee_knockback` | Rara | 6 | Ataque básico empurra inimigos para longe (Lv 0/6 → +1,5 de repulsão) |
|  ![THORNS](../imagens/catalogo-runtime/carta-thorns.png) | THORNS · `thorns` | Rara | 4 | Reflete 20% do dano de contato sofrido por nível (Lv 0/4) |
|  ![VAMPIRISM](../imagens/catalogo-runtime/carta-lifesteal.png) | VAMPIRISM · `lifesteal` | Rara | 3 | Cura 1 HP a cada 4 abates no nível 1, reduzindo até 2 abates no nível 3 (Lv 0/3) |
|  ![VOLATILE ROUNDS](../imagens/catalogo-runtime/carta-volatile_rounds.png) | VOLATILE ROUNDS · `volatile_rounds` | Rara | 3 | Disparos explodem em área ao atingir (raio 28, +12 por nível; Lv 0/3) |
|  ![BERSERKER](../imagens/catalogo-runtime/carta-berserker.png) | BERSERKER · `berserker` | Épica | Sem limite cadastrado | +1,0 de dano corpo a corpo / -0,20 de velocidade |
|  ![CRITICAL STRIKE](../imagens/catalogo-runtime/carta-crit_strike.png) | CRITICAL STRIKE · `crit_strike` | Épica | 5 | 8% de chance por nível de causar 2× de dano (Lv 0/5; corpo a corpo + disparos) |
|  ![IRON SKIN](../imagens/catalogo-runtime/carta-armor.png) | IRON SKIN · `armor` | Épica | 4 | +1 de armadura por nível (mínimo 1 de dano por golpe) |
|  ![LAST STAND](../imagens/catalogo-runtime/carta-last_stand.png) | LAST STAND · `last_stand` | Épica | 1 | Abaixo de 25% de vida: +50% na velocidade de recuperação do ataque básico |
|  ![MULTI SHOT](../imagens/catalogo-runtime/carta-multi_shot.png) | MULTI SHOT · `multi_shot` | Épica | 2 | Dispara +1 projétil extra por arma por nível (Lv 0/2 → 1 disparo bônus) |
|  ![SOUL DRAIN](../imagens/catalogo-runtime/carta-soul_drain.png) | SOUL DRAIN · `soul_drain` | Épica | 1 | Ganha +1 de vida máxima a cada 10 abates (nesta run) |
|  ![TWIN STRIKE](../imagens/catalogo-runtime/carta-melee_double.png) | TWIN STRIKE · `melee_double` | Épica | 4 | 25% de chance por nível de golpe duplo no ataque básico com 65% do dano no golpe extra, mín. 1 (Lv 0/4) |

<!-- /catálogo-runtime -->


<!-- captura-oferta -->

## Oferta no jogo

Inventário do código local do jogo 1.6.0, balanceamento 6. As capturas foram feitas no renderizador do jogo em cenas preparadas.

![Oferta de cartas · arma, melhoria de vida e pacto](../imagens/catalogo-runtime/cena-level-up-oferta-800x450.png)
