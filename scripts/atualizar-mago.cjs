const fs = require('node:fs')
const path = require('node:path')

const raiz = path.resolve(__dirname, '..')
const jogo = path.resolve(raiz, '../dungeon4fun')
const { readManifest } = require(path.join(jogo, 'rendering/manifest.js'))
const combate = require(path.join(jogo, 'gameplay/combatMotion.js'))
const cadastro = fs.readFileSync(path.join(jogo, 'rendering/uiSystem.js'), 'utf8')
const [, principal] = cadastro.match(/art\.register\('player\.tattermage', 'assets\/manifests\/player\/([^']+)'\)/) || []
if (!principal) throw new Error('Manifesto do Mago não encontrado no registro do jogo.')

const imagens = {}
function carregar(arquivo) {
  const manifesto = readManifest(path.join(jogo, 'assets/manifests', arquivo))
  const { image, pivot, cell, drawSize, defaultState, states, status } = manifesto
  imagens[image] ??= 'data:image/png;base64,' + fs.readFileSync(path.join(jogo, image)).toString('base64')
  return { image, pivot, cell, drawSize, defaultState, states, status }
}

const pasta = path.join(jogo, 'assets/manifests/player')
const arquivos = fs.readdirSync(pasta).filter(nome => /^(tattermage|arcane-adventurer)-.*\.json$/.test(nome))
const modelos = [principal, ...arquivos.filter(nome => nome !== principal)].map(nome => ({
  nome: nome.replace(/\.json$/, ''),
  ...carregar('player/' + nome),
}))
const equipamento = carregar('art-cohesion-v1/held.json')
const direcoes = { down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2, right: 0 }
const armas = Object.fromEntries(Object.entries(equipamento.states).map(([tipo, estado]) => {
  const def = combate.WEAPONS[tipo]
  const poses = Object.fromEntries(Object.entries(direcoes).map(([facing, angle]) => {
    const player = { facing, shotTypes: [tipo] }
    if (tipo === 'sword') combate.beginMelee(player)
    else combate.releaseShot(player, tipo, angle)
    const quadros = []
    for (let i = 0; i <= 18; i++) {
      const { x, y, rotation, rear, flash } = combate.weaponPose(player, tipo)
      quadros.push([x, y, Math.round(rotation), Number(rear), flash])
      combate.updateMotion(player)
    }
    return [facing, quadros]
  }))
  return [tipo, { frame: estado.directions.default[0], grip: def.grip, color: def.color, poses }]
}))

fs.writeFileSync(path.join(raiz, 'imagens/mago.json'),
  JSON.stringify({ modelos, imagens, equipamento: equipamento.image, armas }) + '\n')
