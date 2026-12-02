const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')

const args = process.argv.slice(2)
const checkOnly = args.includes('--check')
const target = path.resolve(args.find(arg => arg !== '--check') || 'C:/Users/isazk/Documents/dungeon4fun')
const patch = path.join(__dirname, 'integrar-cavaleiro.patch')
const assets = [
    ['cavaleiro.png', 'assets/sprites/player/cavaleiro.png'],
    ['cavaleiro.json', 'assets/manifests/player/cavaleiro.json'],
]

function gitApply(...options) {
    const result = spawnSync('git', ['apply', ...options, patch], { cwd: target, encoding: 'utf8' })
    if (result.error) throw result.error
    return result
}

function install() {
    if (!fs.existsSync(path.join(target, 'main.js'))) throw new Error('Checkout do Dungeon for Fun não encontrado em ' + target)
    const missing = []
    for (const [name, relative] of assets) {
        const source = path.join(__dirname, name)
        const destination = path.join(target, relative)
        const data = fs.readFileSync(source)
        if (fs.existsSync(destination)) {
            if (!fs.readFileSync(destination).equals(data)) throw new Error('Já existe um asset diferente em ' + destination)
        } else {
            missing.push({ source, destination })
        }
    }

    const pending = gitApply('--check')
    const applied = pending.status !== 0 && gitApply('--reverse', '--check').status === 0
    if (pending.status !== 0 && !applied) throw new Error(pending.stderr.trim() || 'O patch não se encaixa neste checkout.')
    if (checkOnly) {
        console.log(applied ? 'Patch já presente.' : 'Patch compatível com ' + target)
        return
    }

    const copied = []
    try {
        for (const { source, destination } of missing) {
            fs.copyFileSync(source, destination, fs.constants.COPYFILE_EXCL)
            copied.push(destination)
        }
        if (!applied) {
            const result = gitApply()
            if (result.status !== 0) throw new Error(result.stderr.trim() || 'Falha ao aplicar o patch.')
        }
    } catch (error) {
        for (const destination of copied) fs.unlinkSync(destination)
        throw error
    }

    console.log('Cavaleiro disponível. Abra node main.js --cavaleiro na pasta do jogo e entre pelo modo offline.')
}

try {
    install()
} catch (error) {
    console.error(error.message)
    process.exitCode = 1
}
