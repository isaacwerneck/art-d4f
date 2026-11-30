// Run with node atualizar-catalogo.cjs. Uses the sibling game's native renderer.
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const game = path.resolve(__dirname, '../dungeon4fun')
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'd4f-catalogo-'))
process.env.DUNGEON4FUN_DATA_DIR = path.join(work, 'saves')
process.chdir(game)
const fromGame = name => require(path.join(game, name))
const ray = fromGame('runtime/raylib')
const { PNG } = fromGame('node_modules/pngjs')
const shots = fromGame('gameplay/shots')
const actor = fromGame('entities/player')
const enemy = fromGame('entities/enemy')
const combat = fromGame('gameplay/combatMotion')
const feedback = fromGame('gameplay/presentation')
const arcana = fromGame('gameplay/arcanaExpansion')
const { recordFlight } = fromGame('gameplay/projectileMotion')
const { drawWorld, findNearestWalkable } = fromGame('world/map')
const cards = fromGame('gameplay/levelup')
const { cards: mobilityCards } = fromGame('gameplay/mobility')
const { ABILITIES, WEAPON_PATHS } = fromGame('gameplay/specializations')
const { UPGRADES, WEAPONS, CHALLENGES, GAME_VERSION, BALANCE_VERSION } = fromGame('gameplay/metaProgression')
const drops = fromGame('gameplay/eliteDrops')
const art = fromGame('rendering/artRegistry')
const uiArt = fromGame('rendering/uiArt')
const audio = fromGame('audioEffects')
audio.play = () => {}

const output = path.join(__dirname, 'imagens/catalogo-runtime')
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
    sword: 'Ataque corpo a corpo no arco à frente do Mago. A pose mostra a preparação e o golpe.',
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
const hostile = {
    bone: ['Osso', 'Arremesso do esqueleto.'],
    pinkBone: ['Osso rosa', 'Objeto do desafio do esqueleto rosa. Confira a regra de coleta em [Inimigos](inimigos.md).'],
    water: ['Projétil de água', 'Disparo do peixe. O acerto aplica o estado molhado.'],
    emerald: ['Projétil esmeralda', 'Disparo mágico do espectro.'],
}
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
const catalog = [...new Map([...cards.getCardCatalog(), ...mobilityCards(actor, { catalog: true })]
    .map(card => [card.id, card])).values()]
const icon = (id, alt = 'Ícone do jogo') => ' ![' + alt + '](../imagens/catalogo-runtime/' + id + '.png)'
const clip = (id, name, label) => '[[' + label + ' ' + id + ' ' + name + ']]'
const fileFor = name => path.join(output, name + '.png')

function capture(name, target, draw, frameWidth = width, frameHeight = height, count = 1) {
    if (fs.existsSync(fileFor(name))) return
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
    const file = path.join(__dirname, 'markdown', name + '.md')
    const previous = fs.readFileSync(file, 'utf8')
    const marker = '<!-- catálogo-runtime -->'
    if (previous.includes(marker)) throw new Error('Catálogo já incorporado em ' + file)
    fs.appendFileSync(file, '\n\n' + marker + '\n\n' + body.trim() + '\n')
}

function weaponScene(type, mode, target) {
    const name = mode + '-' + type
    if (fs.existsSync(fileFor(name))) return
    const point = findNearestWalkable(0, 0, 8)
    const zoom = 2
    const aim = type === 'sword' ? 13 : 39
    const camera = { target: { x: point.x + 13, y: point.y }, offset: { x: width / 2, y: height / 2 }, zoom, rotation: 0 }
    const opts = { zoom, continuousCameraTarget: camera.target, renderedCameraTarget: camera.target }
    let tick = -1
    let projectile
    shots.resetShots(); enemy.resetEnemies(); arcana.reset(); feedback.resetFeedback(); actor.reset()
    Object.assign(actor, point, { facing: 'right', shotTypes: type === 'sword' || hostile[type] ? [] : [type] })
    if (hostile[type]) {
        projectile = { kind: type, x: point.x - 14, y: point.y, vx: 1.2, vy: 0, radius: 3, life: 150, maxLife: 150 }
        enemy.projectiles.push(projectile)
    } else {
        const dummy = enemy.spawnAtPosition('slime', point.x + aim, point.y)
        if (dummy) { dummy.hp = 1000; dummy.maxHp = 1000 }
    }
    if (type === 'sword') combat.beginMelee(actor)
    capture(name, target, frame => {
        while (tick < samples[frame]) {
            tick++
            combat.updateMotion(actor)
            if (projectile) {
                const previous = { x: projectile.x, y: projectile.y }
                projectile.x += projectile.vx
                recordFlight(projectile, previous)
            } else shots.updateShots(actor, () => {}, undefined, 1)
            feedback.updateFeedback(1)
        }
        ray.BeginMode2D(camera)
        if (mode === 'ataque') { drawWorld(tick, camera, width, height, { waveNumber: 1 }); enemy.drawEnemies(opts) }
        if (type === 'sword') feedback.drawMelee(actor, opts)
        if (mode === 'ataque') actor.playerDraw(opts)
        arcana.draw(actor, opts)
        shots.drawShots(opts)
        enemy.drawProjectiles(opts)
        feedback.drawWorldFeedback(opts)
        ray.EndMode2D()
    }, width, height, samples.length)
}

function visuals() {
    ray.SetConfigFlags(ray.FLAG_WINDOW_HIDDEN | ray.FLAG_WINDOW_UNDECORATED)
    ray.InitWindow(width, height, 'Catálogo Dungeon for Fun')
    const target = ray.LoadRenderTexture(width, height)
    const tile = ray.LoadRenderTexture(72, 72)
    try {
        for (const card of catalog) capture('carta-' + card.id, tile, () => {
            const theme = cards.getCardTheme(card.rarity)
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
        for (const id of Object.keys(hostile)) weaponScene(id, 'projetil', target)
    } finally {
        art.unloadAll()
        ray.UnloadRenderTexture(tile); ray.UnloadRenderTexture(target); ray.CloseWindow()
    }
}

function writeDocs() {
    const code = value => '\x60' + value + '\x60'
    const source = 'Inventário do código local do jogo ' + GAME_VERSION + ', balanceamento ' + BALANCE_VERSION + '. As capturas foram feitas no renderizador do jogo em cenas preparadas.'
    const heading = (name, text) => '## ' + name + '\n\n' + text + '\n\n'
    const cardLink = id => '[Cartas](cartas.md#cartas-aquisicoes-de-armas)'
    const paths = branches => branches ? '\n\n' + Object.entries(branches).map(([name, levels]) => '- **' + name + '** — ' + levels.map((effect, i) => 'N' + (i + 1) + ' ' + effect).join(' · ')).join('\n') : ''
    const title = id => id === 'sword' ? 'Espada' : WEAPONS[id]?.name || shots.SHOT_DEFS[id].title
    const byType = Object.entries(types).map(([name, ids]) => heading(name, ids.map(id => {
        const d = shots.SHOT_DEFS[id]
        const intro = '### ' + title(id) + '\n\n' + clip(id, title(id), 'arma') + '\n\n' + weaponText[id]
        if (!d) return intro + ' Consulte [Personagem](personagem.md) para o ataque básico.'
        const initial = WEAPONS[id]?.cost
        return intro + '\n\n- Dano base ' + d.damage + ' · Intervalo base ' + seconds(d.cooldown) +
            '\n- ' + (d.special ? 'Zona ativa por ' : 'Vida máxima do projétil ') + seconds(d.maxLife) +
            '\n- Arma inicial no Legado: ' + (initial === 0 ? 'desbloqueada por padrão' : initial + ' ecos') + ' · ' +
            cardLink(id) + '\n- ID ' + code(id) + paths(WEAPON_PATHS[id])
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
                    ' | ' + rarity[c.rarity] + ' | ' + (c.maxLevel || 'Sem limite cadastrado') + ' | ' + clean(cards.cardDesc(c)) + ' |'
            }).join('\n'))).join(''))
    if (rendered.size !== catalog.length) throw new Error('Classificação de cartas incompleta')
    section('habilidades', heading('Catálogo de mobilidade', source + '\n\nAs melhorias durante a partida estão em [Cartas](cartas.md#cartas-cartas-de-mobilidade).') +
        Object.entries(ABILITIES).map(([id, a]) => '### ' + a.name + '\n\n' + icon('carta-mobility_' + id, a.name) + '\n\n' + abilityText[id] +
            '\n\n- Recarga base ' + seconds(a.cooldown) + (a.range ? ' · Alcance base ' + a.range + ' px' : '') +
            (a.duration ? ' · Duração ou atraso ' + seconds(a.duration) : '') + ' · Desbloqueio ' + a.cost + ' ecos' +
            '\n- ID ' + code(id) + paths(a.paths)).join('\n\n'))
    section('itens', heading('Coletáveis de elite e chefe', source + '\n\n| Ícone | Coletável | Regra |\n| --- | --- | --- |\n' +
        Object.entries(items).map(([id, [name, text]]) => '| ' + icon('item-' + id, name) + ' | ' + name + ' | ' + text + ' |').join('\n') +
        '\n\nPara o osso rosa em voo, consulte [Projéteis hostis](armas.md#armas-projeteis-hostis).'))
    section('progressao', heading('Catálogo do Legado', source + '\n\n| Ícone | Melhoria | Custos por nível em ecos | Efeito cadastrado |\n| --- | --- | --- | --- |\n' +
        Object.entries(UPGRADES).map(([id, u]) => '| ' + icon('legado-' + id, u.name) + ' | ' + u.name + ' · ' + code(id) + ' | ' +
            u.costs.join(' / ') + ' | ' + u.effect + ' |').join('\n') +
        '\n\nO segundo slot de mobilidade custa **60 ecos**. Cada ramo de especialização tem dois níveis, de **20 e 40 ecos**. Consulte [Habilidades](habilidades.md) e [Armas](armas.md) para os ramos.') +
        heading('Desafios de partida', '| Desafio | Multiplicador de recompensa | Regra cadastrada |\n| --- | --- | --- |\n' +
            Object.values(CHALLENGES).map(c => '| ' + c.name + ' | ×' + c.rewardMult + ' | ' + c.effect + ' |').join('\n')))
    const hostileText = heading('Projéteis hostis', Object.entries(hostile).map(([id, [name, text]]) =>
        '### ' + name + '\n\n' + clip(id, name, 'hostil') + '\n\n' + text + ' ID ' + code(id) + '.').join('\n\n'))
    const armas = path.join(__dirname, 'markdown/armas.md')
    const done = fs.readFileSync(armas, 'utf8')
    fs.writeFileSync(armas, done.replace('## A definir\n', hostileText + '## A definir\n'))
    for (const [doc, title, pattern] of [
        ['mundo', 'Cenas dos biomas', /^cena-(?:dusk|mist|arcane)/],
        ['menus', 'Telas capturadas', /^cena-(?:login|menu|profile|options|pause|run-ended|book|archive|mobility-tree|weapon-tree)/],
        ['inimigos', 'Quadros de ataques', /^cena-down-/],
        ['hud', 'HUD nas arenas', /^cena-(?:dusk|mist|arcane)/],
        ['ondas', 'Arenas por faixa de ondas', /^cena-(?:dusk|mist|arcane)/],
    ]) {
        const images = fs.readdirSync(output).filter(name => pattern.test(name))
        if (images.length) section(doc, heading(title, source + '\n\n' + images.map(name => prefix + name + ')').join('\n\n')))
    }
}

visuals()
if (process.argv.includes('--documentar')) writeDocs()
console.log(JSON.stringify({ weapons: Object.keys(shots.SHOT_DEFS).length + 1, cards: catalog.length, abilities: Object.keys(ABILITIES).length, upgrades: Object.keys(UPGRADES).length }))
