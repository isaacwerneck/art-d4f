const fs = require('node:fs')
const path = require('node:path')

const raiz = path.resolve(__dirname, '..')
const jogo = path.resolve(raiz, '../dungeon4fun')
const { readManifest } = require(path.join(jogo, 'rendering/manifest.js'))
const imagens = {}
const sprites = {}

function registrar(id, arquivo) {
  const { image, cell, drawSize, pivot, defaultState, states } =
    readManifest(path.join(jogo, 'assets/manifests', arquivo))
  imagens[image] ??= 'data:image/png;base64,' + fs.readFileSync(path.join(jogo, image)).toString('base64')
  const acaoInicial = ['walk', 'hover', defaultState].find(acao => Object.hasOwn(states, acao))
    ?? Object.keys(states)[0]
  sprites[id] = { image, cell, drawSize, pivot, acaoInicial, states }
}

const fontesInimigos = fs.readFileSync(path.join(jogo, 'rendering/enemyArt.js'), 'utf8')
for (const [, id, arquivo] of fontesInimigos.matchAll(/spriteId:\s*'enemy\.(\w+)',[\s\S]*?manifest:\s*'assets\/manifests\/(enemies\/[^']+)'/g)) {
  registrar('inimigos-' + id, arquivo)
}
const arteIconica = fs.readFileSync(path.join(jogo, 'rendering/iconicEnemyArt.js'), 'utf8')
const listaIconica = arteIconica.match(/const IDS = Object\.freeze\(\[([^\]]+)\]\)/)?.[1]
if (!listaIconica) throw new Error('Cadastro dos inimigos icônicos não encontrado.')
for (const [, id] of listaIconica.matchAll(/'(\w+)'/g)) {
  registrar('inimigos-' + id, 'expansion/' + (id === 'jailer' ? 'jailer-chain-v3' : id + '-v2') + '.json')
}

for (const [id, arquivo] of Object.entries({
  'armas-impactos': 'vfx/cartoon-pop-candidate-v1.json',
  'armas-impacto-fogo': 'vfx/fire-impact-v1.json',
  'armas-impacto-acerto': 'vfx/hit-impact-candidate-v1.json',
  'armas-impacto-critico': 'vfx/crit-impact-candidate-v1.json',
  'armas-estados-visuais': 'vfx/status-effects-candidate-v1.json',
  'armas-sino-ritual': 'vfx/ritual-bell-v4.json',
  'armas-cinzas-rituais': 'vfx/ritual-ash-v4.json',
  'armas-fio-ritual': 'vfx/ritual-seam-v4.json',
  'armas-selo-ritual': 'vfx/ritual-seal-v4.json',
  'armas-agulha-ritual': 'vfx/ritual-needle-v4.json',
  'itens-alma-xp': 'vfx/xp-soul-candidate-v1.json',
  'hud-sigilo-nivel': 'vfx/level-up-sigil-candidate-v1.json',
  'mundo-tocha': 'art-cohesion-v1/torch.json',
  'mundo-torreta': 'art-cohesion-v1/turret.json',
  'mundo-casulo': 'art-cohesion-v1/cocoon.json',
  'mundo-agua': 'art-cohesion-v1/water-64.json',
  'mundo-veneno': 'art-cohesion-v1/poison-72.json',
  'mundo-brasas': 'art-cohesion-v1/embers-96.json',
  'mundo-fio': 'art-cohesion-v1/thread.json',
  'mundo-selo': 'art-cohesion-v1/seal.json',
  'mundo-agulha': 'art-cohesion-v1/needle.json',
})) registrar(id, arquivo)

for (const arquivo of ['inimigos', 'armas', 'itens', 'hud', 'mundo']) {
  const doc = fs.readFileSync(path.join(raiz, 'markdown', arquivo + '.md'), 'utf8')
  for (const [, id] of doc.matchAll(/\[\[sprite ([\w-]+) [^\]]+\]\]/g)) {
    if (!Object.hasOwn(sprites, id)) throw new Error('Sprite ausente na documentação: ' + id)
  }
}
fs.writeFileSync(path.join(raiz, 'imagens/animacoes.json'), JSON.stringify({ sprites, imagens }) + '\n')
console.log(Object.keys(sprites).length + ' folhas de animação disponíveis.')
