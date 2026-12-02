// Run with node atualizar-catalogo.cjs. Uses the sibling game's native renderer.
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const raiz = path.resolve(__dirname, '..')
const game = path.resolve(raiz, '../dungeon4fun')
const force = process.argv.includes('--force')
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'd4f-catalogo-'))
process.env.DUNGEON4FUN_DATA_DIR = path.join(work, 'saves')
if (process.cwd().toLowerCase() !== game.toLowerCase()) process.chdir(game)
const fromGame = name => require(path.join(game, name))
const ray = fromGame('runtime/raylib')
const { PNG } = fromGame('node_modules/pngjs')
const shots = fromGame('gameplay/shots')
const actor = fromGame('entities/player')
const enemy = fromGame('entities/enemy')
const combat = fromGame('gameplay/combatMotion')
const director = fromGame('gameplay/combatDirector')
const pinkBoneCurse = fromGame('entities/pinkBoneCurse')
const feedback = fromGame('gameplay/presentation')
const arcana = fromGame('gameplay/arcanaExpansion')
const { recordFlight } = fromGame('gameplay/projectileMotion')
const { drawWorld, findNearestWalkable } = fromGame('world/map')
const cards = fromGame('gameplay/levelup')
const mobility = fromGame('gameplay/mobility')
const { ABILITIES, WEAPON_PATHS } = fromGame('gameplay/specializations')
const { UPGRADES, WEAPONS, CHALLENGES, GAME_VERSION, BALANCE_VERSION } = fromGame('gameplay/metaProgression')
const drops = fromGame('gameplay/eliteDrops')
const encounters = fromGame('world/encounters')
const wave = fromGame('gameplay/wave')
const worldArt = fromGame('rendering/worldReworkArt')
const art = fromGame('rendering/artRegistry')
const uiArt = fromGame('rendering/uiArt')
const audio = fromGame('audioEffects')
audio.play = () => {}

const output = path.join(raiz, 'imagens/catalogo-runtime')
fs.mkdirSync(output, { recursive: true })
const prefix = '![Captura do jogo](../imagens/catalogo-runtime/'
const bg = { r: 22, g: 20, b: 33, a: 255 }
const width = 160
const height = 112
const samples = [0, 5, 10, 17, 23, 30, 40, 49]
const seconds = ticks => (ticks / 60).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' s'
const rarity = { common: 'Comum', rare: 'Rara', epic: 'Épica' }
const types = {
    'Corpo a corpo': ['sword'],
    'Linha de tiro e perfuração': ['bow', 'holy', 'rail'],
    'Impacto e efeitos contínuos': ['fireball', 'ice', 'poison', 'mortar', 'blood'],
    'Dispersão e trajetórias especiais': ['shuriken', 'fan', 'lightning', 'boomerang', 'wisp'],
    'Zonas no chão': ['lunar', 'bell'],
}
const weaponText = {
    sword: 'Ataque corpo a corpo de 360° do Cavaleiro com espada de duas mãos. O arco desenhado comunica o alcance do golpe.',
    bow: 'Dispara uma flecha que atravessa inimigos.',
    holy: 'Projétil amplo de luz que atravessa inimigos.',
    rail: 'Disparo veloz que perfura mantendo o dano entre acertos.',
    fireball: 'A bola de fogo causa dano direto e aplica queimadura.',
    ice: 'A lança de gelo causa dano e reduz em 60% a velocidade do alvo por 3,5 s.',
    poison: 'O orbe causa dano direto e aplica veneno com dano ao longo do tempo.',
    mortar: 'O projétil explode ao atingir um alvo e causa dano secundário aos inimigos próximos.',
    blood: 'A agulha causa dano e recupera 1 de vida se matar com o disparo.',
    shuriken: 'Lança quatro lâminas perfurantes distribuídas ao redor do personagem.',
    fan: 'Dispara cinco facas em cone.',
    lightning: 'Encadeia o acerto para até dois alvos próximos.',
    boomerang: 'Atravessa inimigos na ida e volta em direção ao jogador.',
    wisp: 'O projétil corrige a rota para seguir um alvo.',
    lunar: 'Fixa um ponto e estende um fio cortante até o Mago. Mover-se muda a linha atingida.',
    bell: 'Marca uma área e causa dano em pulso cerca de 0,7 s depois.',
}
const hostile = new Set(['bone', 'pinkBone', 'water', 'emerald', 'curse'])
const abilityText = {
    dash: 'Avança rapidamente com invulnerabilidade breve. Paredes bloqueiam o avanço.',
    teleport: 'Teleporta na direção do movimento, ou para onde olha se estiver parado, até terreno livre no alcance.',
    boost: 'Aumenta a velocidade em 50% por 3 s e remove lentidões atuais.',
    recall: 'Marca a posição e retorna a ela após 2 s.',
    repulse: 'Dá um passo à frente e empurra inimigos próximos.',
    phase: 'Permite atravessar inimigos e fios e romper correntes. Disparos e áreas ainda causam dano.',
}
const items = {
    heal: ['Cura de elite', 'Recupera 25% da vida máxima, arredondados para cima, com mínimo de 2 e limite na vida máxima. Continua no chão se a vida estiver cheia.'],
    xp: ['Experiência de elite', 'Concede 48 XP ao coletar.'],
    reroll: ['Nova rolagem', 'Acrescenta uma carga, até três. No limite, converte-se em XP.'],
    boss: ['Recompensa de chefe', 'Abre uma escolha rara ao coletar.'],
}
const potRewards = {
    heal: ['Cura', 'Recupera 3 de vida. Fica no chão se a vida estiver cheia.'],
    xp: ['Experiência', 'Concede 12 XP.'],
    echoes: ['Ecos', 'Concede até 2 ecos, limitados a 20 ecos de vasos na partida. Quando já está no limite, concede 12 XP.'],
    damage: ['Dano', 'Aumenta o dano causado em 30% por 10 s.'],
    speed: ['Velocidade', 'Aumenta a velocidade de movimento em 25% por 10 s.'],
    shots: ['Disparo', 'A recarga dos disparos avança 25% mais rápido por 10 s.'],
}
const enemyDescriptionsPt = {
    rat: 'Perseguidor rápido de contato (onda 1).',
    bat: 'Perseguidor aéreo que atravessa paredes (onda 2).',
    slime: 'Tanque lento de contato (onda 3).',
    skeleton: 'Flanqueador que arremessa ossos à distância (onda 4).',
    weaver: 'Tece fio que aplica 65% de lentidão; quebre uma âncora ou contorne (onda 5).',
    fish: 'Dispara projétil de água que aplica lentidão (onda 6).',
    boneSkeleton: 'Imune a ataques diretos; lança osso rosa coletável (onda 7).',
    pilgrim: 'Marca posição antiga e dispara pulso atrasado de 24 px (onda 7).',
    wraith: 'Teleporta e atira projétil esmeralda que desposiciona (onda 8).',
    golem: 'Bruto pesado com investida em linha reta (onda 9).',
    jailer: 'Guarda frontal; lança corrente que limita a 72 px até quebrar o cadeado (onda 9).',
    weaverDetonator: 'Fio marca explosão atrasada no ponto cruzado (onda 11).',
    weaverCutter: 'Fio cortante armado causa dano direto no contato (onda 13).',
    weaverPendular: 'Fio alterna entre fase azul (lentidão) e amarela (+25% vel.) (onda 15).',
    weaverCage: 'Elite: arena triangular de 300 px; quebrar âncora abre dois lados e dá drop (onda 17+).',
}
const enemyNames = {
    rat: 'Rato', bat: 'Morcego', slime: 'Slime', skeleton: 'Esqueleto', fish: 'Peixe',
    wraith: 'Espectro', golem: 'Golem', boneSkeleton: 'Esqueleto rosa', weaverCage: 'Tecelão do Cárcere',
}
const catalog = [...new Map([...cards.getCardCatalog(), ...mobility.cards(actor, { catalog: true })]
    .map(card => [card.id, card])).values()]
const icon = (id, alt = 'Ícone do jogo') => ' ![' + alt + '](../imagens/catalogo-runtime/' + id + '.png)'
const clip = (id, name, label) => '[[' + label + ' ' + id + ' ' + name + ']]'
const fileFor = name => path.join(output, name + '.png')

function capture(name, target, draw, frameWidth = width, frameHeight = height, count = 1) {
    if (!force && fs.existsSync(fileFor(name))) return
    const strip = new PNG({ width: frameWidth * count, height: frameHeight })
    const temporary = path.join(work, 'frame.png')
    for (let i = 0; i < count; i++) {
        ray.BeginDrawing()
        ray.BeginTextureMode(target)
        ray.ClearBackground(bg)
        draw(i)
        ray.EndTextureMode()
        ray.EndDrawing()
        const image = ray.LoadImageFromTexture(target.texture)
        try {
            ray.ImageFlipVertical(image)
            if (!ray.ExportImage(image, temporary)) throw new Error('Falha ao capturar ' + name)
        } finally { ray.UnloadImage(image) }
        const frame = PNG.sync.read(fs.readFileSync(temporary))
        PNG.bitblt(frame, strip, 0, 0, frameWidth, frameHeight, i * frameWidth, 0)
    }
    fs.writeFileSync(fileFor(name), PNG.sync.write(strip), { flag: 'wx' })
}

function section(name, body) {
    appendCatalog(name, 'catálogo-runtime', body)
}

function appendCatalog(name, tag, body) {
    const file = path.join(raiz, 'markdown', name + '.md')
    const previous = fs.readFileSync(file, 'utf8')
    const startMarker = '<!-- ' + tag + ' -->'
    const endMarker = '<!-- /' + tag + ' -->'
    const block = startMarker + '\n\n' + body.trim() + '\n\n' + endMarker
    const startIdx = previous.indexOf(startMarker)
    if (startIdx !== -1) {
        let endIdx = previous.indexOf(endMarker, startIdx)
        if (endIdx !== -1) {
            fs.writeFileSync(file, previous.slice(0, startIdx) + block + previous.slice(endIdx + endMarker.length))
            return
        }
        const nextMarker = previous.indexOf('\n<!-- ', startIdx + startMarker.length)
        const nextTail = nextMarker !== -1 ? previous.slice(nextMarker) : '\n'
        fs.writeFileSync(file, previous.slice(0, startIdx) + block + nextTail)
        return
    }
    fs.writeFileSync(file, previous.trimEnd() + '\n\n' + block + '\n')
}

function weaponScene(type, mode, target) {
    const name = mode + '-' + type
    if (!force && fs.existsSync(fileFor(name))) return
    const frameTicks = type === 'curse' ? [0, 5, 10, 17, 23, 29, 35, 42] : samples
    const point = findNearestWalkable(0, 0, 8)
    const zoom = 2
    const aim = type === 'sword' ? 13 : 39
    const camera = { target: { x: point.x + 13, y: point.y }, offset: { x: width / 2, y: height / 2 }, zoom, rotation: 0 }
    const opts = { zoom, continuousCameraTarget: camera.target, renderedCameraTarget: camera.target }
    let tick = -1
    shots.resetShots(); enemy.resetEnemies(); arcana.reset(); feedback.resetFeedback(); actor.reset()
    Object.assign(actor, point, { facing: 'right', shotTypes: type === 'sword' || hostile.has(type) ? [] : [type] })
    if (type === 'curse') {
        director.reset()
        const source = { id: 1, type: 'boneSkeleton', x: point.x - 18, y: point.y, curseCharges: 3 }
        pinkBoneCurse.update(source, actor, enemy.projectiles, 0)
        pinkBoneCurse.update(source, actor, enemy.projectiles, source.curseWarning)
        if (enemy.projectiles.length !== 3) throw new Error('O Esqueleto rosa deve lançar três projéteis na captura.')
        for (const projectile of enemy.projectiles) projectile.maxLife = projectile.life
    } else if (hostile.has(type)) {
        enemy.projectiles.push({ kind: type, x: point.x - 14, y: point.y, vx: 1.2, vy: 0, radius: 3, life: 150, maxLife: 150 })
    } else {
        const dummy = enemy.spawnAtPosition('slime', point.x + aim, point.y)
        if (dummy) { dummy.hp = 1000; dummy.maxHp = 1000 }
    }
    if (type === 'sword') combat.beginMelee(actor)
    capture(name, target, frame => {
        while (tick < frameTicks[frame]) {
            tick++
            combat.updateMotion(actor)
            if (hostile.has(type)) {
                for (const projectile of enemy.projectiles) {
                    const previous = { x: projectile.x, y: projectile.y }
                    projectile.x += projectile.vx
                    projectile.y += projectile.vy
                    projectile.life--
                    recordFlight(projectile, previous)
                }
            } else shots.updateShots(actor, () => {}, undefined, 1)
            feedback.updateFeedback(1)
        }
        ray.BeginMode2D(camera)
        if (type === 'curse') worldArt.beginFrame()
        if (mode === 'ataque') { drawWorld(tick, camera, width, height, { waveNumber: 1 }); enemy.drawEnemies(opts) }
        if (type === 'sword') feedback.drawMelee(actor, opts)
        if (mode === 'ataque') actor.playerDraw(opts)
        arcana.draw(actor, opts)
        shots.drawShots(opts)
        enemy.drawProjectiles(opts)
        feedback.drawWorldFeedback(opts)
        ray.EndMode2D()
    }, width, height, frameTicks.length)
}

function visuals() {
    ray.SetConfigFlags(ray.FLAG_WINDOW_HIDDEN | ray.FLAG_WINDOW_UNDECORATED)
    ray.InitWindow(width, height, 'Catálogo Dungeon for Fun')
    const target = ray.LoadRenderTexture(width, height)
    const tile = ray.LoadRenderTexture(72, 72)
    try {
        for (const card of catalog) capture('carta-' + card.id, tile, () => {
            const theme = cards.getCardTheme(card.id)
            cards.drawUpgradeIcon(card.id, 36, 10, 1, theme.accent || ray.WHITE)
        }, 72, 72)
        for (const id of Object.keys(UPGRADES)) capture('legado-' + id, tile, () => uiArt.drawLegacyIcon(id, 36, 36, 2), 72, 72)
        for (const id of Object.keys(items)) capture('item-' + id, tile, () => {
            drops.restore({ drops: [{ kind: id, x: 0, y: 0 }] })
            ray.BeginMode2D({ target: { x: 0, y: 0 }, offset: { x: 36, y: 26 }, zoom: 2, rotation: 0 })
            drops.draw(ray, { x: -70, y: 0 })
            ray.EndMode2D()
        }, 72, 72)
        for (const id of ['sword', ...Object.keys(shots.SHOT_DEFS)]) {
            weaponScene(id, 'ataque', target)
            if (id !== 'sword') weaponScene(id, 'projetil', target)
        }
        for (const id of hostile) weaponScene(id, 'projetil', target)
        capture('projetil-turret', target, frame => {
            const bolts = encounters.getBolts()
            bolts.splice(0, bolts.length, { x: 20 + frame * 15, y: 56, vx: 1.8, vy: 0, radius: 2 })
            encounters.drawBolts({ ray })
        }, width, height, samples.length)
        encounters.getBolts().length = 0
        for (const id of Object.keys(potRewards)) capture('vaso-' + id, tile, () => {
            ray.BeginMode2D({ target: { x: 0, y: 0 }, offset: { x: 36, y: 36 }, zoom: 3, rotation: 0 })
            worldArt.reward(id, 0, 0)
            ray.EndMode2D()
        }, 72, 72)
        feedback.resetFeedback()
        feedback.spawnXpSoul(36, 36)
        capture('item-enemy-xp', tile, () => {
            feedback.updateFeedback(3)
            feedback.drawScreenFeedback({ target: { x: 0, y: 0 }, offset: { x: 0, y: 0 }, zoom: 1, rotation: 0 }, 72, 72, 1)
        }, 72, 72)
        for (const id of Object.keys(enemy.TYPES)) {
            enemy.resetEnemies()
            enemy.spawnAtPosition(id, 0, 0)
            capture('inimigo-' + id, tile, () => {
                ray.BeginMode2D({ target: { x: 0, y: 0 }, offset: { x: 36, y: 42 }, zoom: 3, rotation: 0 })
                enemy.drawEnemies({ zoom: 3 })
                ray.EndMode2D()
            }, 72, 72)
        }
        for (const id of Object.keys(ABILITIES)) abilityScene(id, target)
        captureLevelUp()
    } finally {
        art.unloadAll()
        ray.UnloadRenderTexture(tile); ray.UnloadRenderTexture(target); ray.CloseWindow()
    }
}

function abilityScene(id, target) {
    if (!force && fs.existsSync(fileFor('habilidade-' + id))) return
    const map = fromGame('world/map')
    const start = findNearestWalkable(0, 0, 8)
    const camera = { target: { x: start.x + 45, y: start.y }, offset: { x: width / 2, y: height / 2 }, zoom: 1.2, rotation: 0 }
    actor.reset()
    Object.assign(actor, start, { facing: 'right' })
    mobility.reset(actor, { unlockedMobility: [id] })
    if (!mobility.equip(actor, id)) throw new Error('Não foi possível equipar ' + id)
    const context = { walkable: map.isCircleWalkable, enemies: [] }
    let elapsed = 0
    const times = id === 'recall' ? [0, 10, 25, 45, 65, 95, 120, 136] : samples
    capture('habilidade-' + id, target, frame => {
        if (frame === 1 && !mobility.activate(actor, { x: start.x + 80, y: start.y }, { x: 1, y: 0 }, context)) {
            throw new Error('Não foi possível ativar ' + id)
        }
        while (elapsed < times[frame]) {
            elapsed++
            mobility.update(actor, 1, context)
            if (['boost', 'recall', 'phase'].includes(id)) {
                const step = 0.45 * mobility.speedMultiplier(actor)
                if (context.walkable(actor.x + step, actor.y, actor.radius)) actor.x += step
                actor.moving = true
                actor.animationTick = elapsed
            }
        }
        ray.BeginMode2D(camera)
        drawWorld(elapsed, camera, width, height, { waveNumber: 1 })
        mobility.drawWorld(actor, ray)
        actor.playerDraw({ zoom: camera.zoom, continuousCameraTarget: camera.target, renderedCameraTarget: camera.target })
        ray.EndMode2D()
    }, width, height, samples.length)
}

function captureLevelUp() {
    const w = 800, h = 450
    const target = ray.LoadRenderTexture(w, h)
    ray.SetWindowSize(w, h)
    try {
        cards.restore({ cards: ['shot_bow', 'maxLife', 'curse_stride'], active: true, pendingLevelUps: 0 })
        capture('cena-level-up-oferta-800x450', target, () => cards.drawLevelUp(), w, h)
    } finally {
        cards.resetLevelUp()
        ray.UnloadRenderTexture(target)
    }
}

function writeDocs() {
    const code = value => '\x60' + value + '\x60'
    const source = 'Inventário do código local do jogo ' + GAME_VERSION + ', balanceamento ' + BALANCE_VERSION + '. As capturas foram feitas no renderizador do jogo em cenas preparadas.'
    const heading = (name, text) => '## ' + name + '\n\n' + text + '\n\n'
    const cardLink = '[Cartas](cartas.md#cartas-aquisicoes-de-armas)'
    const paths = branches => branches ? '\n\n' + Object.entries(branches).map(([name, levels]) => '- **' + name + '** — ' + levels.map((effect, i) => 'N' + (i + 1) + ' ' + effect).join(' · ')).join('\n') : ''
    const title = id => id === 'sword' ? 'Espada' : WEAPONS[id]?.name || shots.SHOT_DEFS[id].title
    const byType = Object.entries(types).map(([name, ids]) => heading(name, ids.map(id => {
        const d = shots.SHOT_DEFS[id]
        const intro = '### ' + title(id) + '\n\n' + clip(id, title(id), 'arma') + '\n\n' + weaponText[id]
        if (!d) return intro + ' Consulte o [Cavaleiro](cavaleiro.md#combate-e-ataque-basico) para a regra do golpe básico.'
        const initial = WEAPONS[id]?.cost
        return intro + '\n\n- Dano base ' + d.damage + ' · Intervalo base ' + seconds(d.cooldown) +
            '\n- ' + (d.special ? 'Zona ativa por ' : 'Vida máxima do projétil ') + seconds(d.maxLife) +
            '\n- Arma inicial no Legado: ' + (initial === 0 ? 'desbloqueada por padrão' : initial + ' ecos') + ' · ' +
            cardLink + '\n- ID ' + code(id) + paths(WEAPON_PATHS[id])
    }).join('\n\n'))).join('')
    const declared = Object.values(types).flat().filter(id => id !== 'sword')
    if (new Set(declared).size !== Object.keys(shots.SHOT_DEFS).length || declared.some(id => !shots.SHOT_DEFS[id])) throw new Error('Classificação de armas incompleta')
    section('armas', heading('Catálogo de armas', source + ' As animações mostram amostras do ataque em cenário e do efeito isolado.') + byType +
        heading('A definir', 'Raridade própria para armas. As raridades das cartas de obtenção e de upgrade estão em [Cartas](cartas.md).'))
    const tables = [
        ['Aquisições de armas', c => c.shotType],
        ['Melhorias de armas durante a partida', c => c.id.startsWith('wup_')],
        ['Cartas de mobilidade', c => c.mobility],
        ['Maldições', c => c.curse],
        ['Passivas, sustentação e sinergias', c => !c.shotType && !c.id.startsWith('wup_') && !c.mobility && !c.curse],
    ]
    const clean = value => String(value ?? '').replaceAll('|', ' / ').replaceAll('\n', ' ')
    const rendered = new Set()
    section('cartas', heading('Catálogo de ofertas', source + ' São ' + catalog.length + ' entradas. Os nomes e os textos de efeito acompanham a interface do jogo.') +
        tables.map(([name, predicate]) => heading(name, '| Ícone | Carta e ID | Raridade | Níveis | Efeito cadastrado |\n| --- | --- | --- | --- | --- |\n' +
            catalog.filter(predicate).sort((a, b) => ['common', 'rare', 'epic'].indexOf(a.rarity) - ['common', 'rare', 'epic'].indexOf(b.rarity) ||
                a.title.localeCompare(b.title)).map(c => {
                if (rendered.has(c.id)) throw new Error('Carta duplicada: ' + c.id)
                rendered.add(c.id)
                return '| ' + icon('carta-' + c.id, c.title) + ' | ' + clean(c.title) + ' · ' + code(c.id) +
                    ' | ' + rarity[c.rarity] + ' | ' + (c.maxLevel || (c.shotType ? 'Uma aquisição' : 'Sem limite cadastrado')) + ' | ' + clean(cards.cardDesc(c)) + ' |'
            }).join('\n'))).join(''))
    if (rendered.size !== catalog.length) throw new Error('Classificação de cartas incompleta')
    section('habilidades', heading('Catálogo de mobilidade', source + '\n\nAs melhorias durante a partida estão em [Cartas](cartas.md#cartas-cartas-de-mobilidade).') +
        Object.entries(ABILITIES).map(([id, a]) => '### ' + a.name + '\n\n' + clip(id, a.name, 'habilidade') + '\n\n' +
            icon('carta-mobility_' + id, a.name) + '\n\n' + abilityText[id] +
            '\n\n- Recarga base ' + seconds(a.cooldown) + (a.range ? ' · Alcance base ' + a.range + ' px' : '') +
            (a.duration ? ' · Duração ou atraso ' + seconds(a.duration) : '') + ' · Desbloqueio ' + a.cost + ' ecos' +
            '\n- ID ' + code(id) + paths(a.paths)).join('\n\n'))
    section('itens', heading('Coletáveis de elite e chefe', source + '\n\n| Ícone | Coletável | Regra |\n| --- | --- | --- |\n' +
        Object.entries(items).map(([id, [name, text]]) => '| ' + icon('item-' + id, name) + ' | ' + name + ' | ' + text + ' |').join('\n') +
        '\n\nPara o osso rosa em voo, consulte a [ficha do Esqueleto rosa](inimigos.md#inimigos-projetil-pinkbone).'))
    section('progressao', heading('Catálogo do Legado', source + '\n\n| Ícone | Melhoria | Custos por nível em ecos | Efeito cadastrado |\n| --- | --- | --- | --- |\n' +
        Object.entries(UPGRADES).map(([id, u]) => '| ' + icon('legado-' + id, u.name) + ' | ' + u.name + ' · ' + code(id) + ' | ' +
            u.costs.join(' / ') + ' | ' + u.effect + ' |').join('\n') +
        '\n\nO segundo slot de mobilidade custa **60 ecos**. Cada ramo de especialização tem dois níveis, de **20 e 40 ecos**. Consulte [Habilidades](habilidades.md) e [Armas](armas.md) para os ramos.') +
        heading('Desafios de partida', '| Desafio | Multiplicador de recompensa | Regra cadastrada |\n| --- | --- | --- |\n' +
            Object.values(CHALLENGES).map(c => '| ' + c.name + ' | ×' + c.rewardMult + ' | ' + c.effect + ' |').join('\n')))
    for (const [doc, title, pattern] of [
        ['mundo', 'Cenas dos biomas', /^cena-(?:dusk|mist|arcane)/],
        ['menus', 'Telas capturadas', /^cena-(?:login|menu|profile|options|pause|run-ended|book|archive|mobility-tree|weapon-tree)/],
        ['inimigos', 'Quadros de ataques', /^cena-down-/],
    ]) {
        const images = fs.readdirSync(output).filter(name => pattern.test(name))
        if (images.length) section(doc, heading(title, source + '\n\n' + images.map(name => prefix + name + ')').join('\n\n')))
    }
    appendCatalog('cartas', 'captura-oferta', heading('Oferta no jogo', source + '\n\n' + prefix + 'cena-level-up-oferta-800x450.png)'))
    appendCatalog('progressao', 'capturas-legado', heading('Telas do Legado', ['legacy', 'legacy-hover', 'legacy-confirm'].map(id =>
        prefix + 'cena-' + id + '-800x450.png)').join('\n\n')))
    appendCatalog('itens', 'recompensas-de-vasos', heading('Recompensas de vasos', 'No código local, o vaso tem 2 de vida e a coleta exige chegar a até 14 px do vaso quebrado.\n\n' +
        '| Ícone | Recompensa | Efeito |\n| --- | --- | --- |\n' + Object.entries(potRewards).map(([id, [name, text]]) =>
            '| ' + icon('vaso-' + id, name) + ' | ' + name + ' | ' + text + ' |').join('\n')) +
        heading('Experiência de inimigos', icon('item-enemy-xp', 'Partícula de XP') + '\n\nOs inimigos concedem XP conforme o [elenco](inimigos.md#inimigos-elenco-do-runtime). A partícula de XP é o efeito dessa recompensa.'))
    appendCatalog('inimigos', 'elenco-runtime', heading('Elenco do runtime', source + '\n\n' +
        '| Sprite | Inimigo e ID | Vida base | Dano base | XP | Comportamento cadastrado |\n| --- | --- | --- | --- | --- | --- |\n' +
        Object.entries(enemy.TYPES).map(([id, d]) => {
            const name = enemyNames[id] || d.name || id
            return '| ' + icon('inimigo-' + id, name) + ' | [' + name + '](inimigos.md#inimigos-' + id.toLowerCase() + ') · ' + code(id) +
                ' | ' + d.maxHp + ' | ' + d.damage + ' | ' + d.xpReward + ' | ' + (enemyDescriptionsPt[id] || d.description || 'Consulte a ficha acima.') + ' |'
        }).join('\n')))
    appendCatalog('ondas', 'composicao-runtime', heading('Composição de referência', 'Exemplos da composição base calculada no código local em ' + code('gameplay/wave.js') + '. Eventos de arena, elites e chefes podem acrescentar ameaças durante a partida.\n\n' +
        '| Onda | Ritmo | Inimigos da fila base |\n| --- | --- | --- |\n' + Array.from({ length: 20 }, (_, i) => {
            const number = i + 1
            const composition = Object.entries(wave.waveComposition(number)).filter(([, total]) => total > 0)
                .map(([id, total]) => (enemyNames[id] || enemy.TYPES[id]?.name || id) + ' ×' + total).join(', ')
            return '| ' + number + ' | ' + wave.getWaveRhythm(number).label + ' | ' + composition + ' |'
        }).join('\n')))
}

visuals()
if (process.argv.includes('--documentar')) writeDocs()
console.log(JSON.stringify({ weapons: Object.keys(shots.SHOT_DEFS).length + 1, cards: catalog.length, abilities: Object.keys(ABILITIES).length, upgrades: Object.keys(UPGRADES).length }))
