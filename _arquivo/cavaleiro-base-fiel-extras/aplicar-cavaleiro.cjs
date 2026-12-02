const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const { createHash } = require('node:crypto')

const args = process.argv.slice(2)
const checkOnly = args.includes('--check')
const target = path.resolve(args.find(arg => arg !== '--check') || 'C:/Users/isazk/Documents/dungeon4fun')
const patch = path.join(__dirname, 'integrar-cavaleiro.patch')
const assets = [
    ['cavaleiro.png', 'assets/sprites/player/cavaleiro.png', '3e6fa632720e7c106385f1080c9b1d4512c0ab85128b588227dd1bc979fdcbb4'],
    ['cavaleiro.json', 'assets/manifests/player/cavaleiro.json', '5be018d9bce76a2125d1a6f7c158aa9f25a0ba969d78add9d1367348a3cdc120'],
]

function gitApply(...options) {
    const result = spawnSync('git', ['apply', ...options, patch], { cwd: target, encoding: 'utf8' })
    if (result.error) throw result.error
    return result
}

function install() {
    if (!fs.existsSync(path.join(target, 'main.js'))) throw new Error('Checkout do Dungeon for Fun não encontrado em ' + target)
    const changes = []
    for (const [name, relative, previousHash] of assets) {
        const source = path.join(__dirname, name)
        const destination = path.join(target, relative)
        const data = fs.readFileSync(source)
        if (fs.existsSync(destination)) {
            const previous = fs.readFileSync(destination)
            if (previous.equals(data)) continue
            if (createHash('sha256').update(previous).digest('hex') !== previousHash) {
                throw new Error('Já existe um asset com alterações locais em ' + destination)
            }
            changes.push({ source, destination, previous })
        } else {
            changes.push({ source, destination })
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
        for (const change of changes) {
            const { source, destination, previous } = change
            if (previous && !fs.readFileSync(destination).equals(previous)) {
                throw new Error('O asset mudou durante a instalação: ' + destination)
            }
            fs.copyFileSync(source, destination, previous ? 0 : fs.constants.COPYFILE_EXCL)
            copied.push(change)
        }
        if (!applied) {
            const result = gitApply()
            if (result.status !== 0) throw new Error(result.stderr.trim() || 'Falha ao aplicar o patch.')
        }
    } catch (error) {
        for (const { destination, previous } of copied) {
            if (previous) fs.writeFileSync(destination, previous)
            else fs.unlinkSync(destination)
        }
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
