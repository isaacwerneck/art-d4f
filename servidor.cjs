const http = require('node:http')
const fs = require('node:fs/promises')
const path = require('node:path')
const { randomUUID } = require('node:crypto')

const port = Number(process.env.PORT) || 4178
const host = '127.0.0.1'
const origin = 'http://' + host + ':' + port
const docs = [
  'fichas.md', 'referencias-pinterest.md', 'tecnicas-para-estudo.md', 'animacao-vfx.md', 'diagnostico-build-local.md',
  'tecnologias.md', 'jogabilidade.md',
  'jogo.md', 'historia.md', 'personagem.md', 'cavaleiro.md', 'hud.md', 'menus.md', 'inimigos.md',
  'habilidades.md', 'armas.md', 'cartas.md', 'itens.md', 'ondas.md', 'progressao.md', 'mundo.md', 'audio.md',
]
const rootAssets = new Set(['index.html', 'estilos.css', 'relatorio.js', 'dados.js'])
const types = {
  '.aseprite': 'application/octet-stream',
  '.json': 'application/octet-stream',
  '.zip': 'application/zip',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
}
const allowedImageExts = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.aseprite', '.json', '.zip'])
const imagensRoot = path.resolve(__dirname, 'imagens')
const pending = new Set()

function reply(res, status, data, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' })
  res.end(type.startsWith('application/json') ? JSON.stringify(data) : data)
}

const docPath = name => path.join(__dirname, 'markdown', name)

async function lerDocumentos() {
  return Object.fromEntries(await Promise.all(docs.map(async name => [name, await fs.readFile(docPath(name), 'utf8')])))
}

async function detectarArquivosStylesheet(prefixo) {
  const dir = path.join(imagensRoot, 'personagens')
  const resultado = {}
  try {
    const pastas = await fs.readdir(dir, { withFileTypes: true })
    for (const pasta of pastas) {
      if (!pasta.isDirectory() || pasta.name === 'dupla') continue
      for (const ext of ['.png', '.jpg', '.webp']) {
        const arquivo = path.join(dir, pasta.name, prefixo + ext)
        try {
          await fs.access(arquivo)
          resultado[pasta.name] = 'imagens/personagens/' + pasta.name + '/' + prefixo + ext
          break
        } catch {}
      }
    }
  } catch {}
  return resultado
}

const detectarStylesheets = () => detectarArquivosStylesheet('stylesheet')
const detectarStylesheetsConceito = () => detectarArquivosStylesheet('stylesheet-conceito')

function resolverAssetSeguro(asset) {
  if (rootAssets.has(asset)) return path.join(__dirname, asset)
  if (!asset.startsWith('imagens/')) return null
  const ext = path.extname(asset).toLowerCase()
  if (!allowedImageExts.has(ext)) return null
  const resolved = path.resolve(__dirname, asset)
  const rel = path.relative(imagensRoot, resolved)
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return null
  return resolved
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.headers.host !== host + ':' + port) return reply(res, 403, { error: 'Endereço local inválido.' })
    const url = new URL(req.url, origin)
    if (req.method === 'GET' && url.pathname === '/api/documentos') {
      return reply(res, 200, {
        documentos: await lerDocumentos(),
        stylesheets: await detectarStylesheets(),
        stylesheetConceitos: await detectarStylesheetsConceito(),
      })
    }
    if (req.method === 'PUT' && url.pathname === '/api/documentos') {
      if (req.headers.origin !== origin) return reply(res, 403, { error: 'Origem inválida.' })
      const name = url.searchParams.get('nome')
      if (!docs.includes(name)) return reply(res, 404, { error: 'Arquivo desconhecido.' })
      let raw = ''
      for await (const chunk of req.setEncoding('utf8')) {
        raw += chunk
        if (raw.length > 1500000) return reply(res, 413, { error: 'Texto muito grande.' })
      }
      let data
      try { data = JSON.parse(raw) } catch { return reply(res, 400, { error: 'Dados inválidos.' }) }
      if (typeof data?.text !== 'string' || typeof data.before !== 'string' || !data.text.trim()) {
        return reply(res, 400, { error: 'Texto inválido.' })
      }
      if (pending.has(name)) return reply(res, 409, { error: 'Já existe um salvamento em andamento.' })
      pending.add(name)
      const target = docPath(name)
      const temp = target + '.' + randomUUID() + '.tmp'
      try {
        if (await fs.readFile(target, 'utf8') !== data.before) {
          return reply(res, 409, { error: 'O arquivo mudou desde que foi aberto. Copie seu texto e recarregue a página antes de tentar novamente.' })
        }
        await fs.writeFile(temp, data.text, { flag: 'wx' })
        await fs.rename(temp, target)
        return reply(res, 200, { ok: true })
      } finally {
        pending.delete(name)
        await fs.rm(temp, { force: true }).catch(() => {})
      }
    }
    if (req.method !== 'GET') return reply(res, 405, { error: 'Método inválido.' })
    const asset = decodeURIComponent(url.pathname === '/' ? 'index.html' : url.pathname.slice(1))
    const resolved = resolverAssetSeguro(asset)
    if (!resolved) return reply(res, 404, { error: 'Arquivo desconhecido.' })
    const content = await fs.readFile(resolved)
    return reply(res, 200, content, types[path.extname(asset).toLowerCase()])
  } catch (error) {
    const missing = error.code === 'ENOENT'
    reply(res, missing ? 404 : 500, { error: missing ? 'Arquivo não encontrado.' : 'Falha de leitura ou gravação.' })
  }
})

server.on('error', error => {
  console.error(error.code === 'EADDRINUSE' ? 'A porta 4178 está ocupada. Verifique se o servidor da documentação já está rodando.' : error.message)
  process.exitCode = 1
})

async function atualizarCopia() {
  const pastaMago = 'imagens/personagens/mago/'
  const pastaCavaleiro = 'imagens/personagens/cavaleiro/'
  const mago = JSON.parse(await fs.readFile(path.join(imagensRoot, 'mago.json'), 'utf8'))
  const conceito = JSON.parse(await fs.readFile(path.join(__dirname, pastaMago + 'mago-quatro-direcoes.json'), 'utf8'))
  const atlas = await fs.readFile(path.join(__dirname, conceito.image))
  mago.imagens[conceito.image] = 'data:image/png;base64,' + atlas.toString('base64')
  mago.modelos[0].noJogo = true
  mago.modelos.unshift({ ...conceito, nome: 'Mago · quatro direções', conceito: true })

  const animacoes = JSON.parse(await fs.readFile(path.join(imagensRoot, 'animacoes.json'), 'utf8'))
  const cavaleiro = JSON.parse(await fs.readFile(path.join(__dirname, pastaCavaleiro + 'cavaleiro.json'), 'utf8'))
  const folhaCavaleiro = pastaCavaleiro + 'cavaleiro.png'
  const atlasCavaleiro = await fs.readFile(path.join(__dirname, folhaCavaleiro))
  animacoes.sprites.cavaleiro = { ...cavaleiro, image: folhaCavaleiro, acaoInicial: 'idle' }
  animacoes.imagens[folhaCavaleiro] = 'data:image/png;base64,' + atlasCavaleiro.toString('base64')

  const stylesheets = await detectarStylesheets()
  const stylesheetConceitos = await detectarStylesheetsConceito()
  const dados = JSON.stringify({ documentos: await lerDocumentos(), mago, animacoes, stylesheets, stylesheetConceitos })
  await fs.writeFile(path.join(__dirname, 'dados.js'), 'window.relatorioInicial = ' + dados + ';\n')
  console.log('Cópia de consulta atualizada em dados.js.')
}

if (process.argv.includes('--atualizar-copia')) {
  atualizarCopia().catch(error => {
    console.error(error.message)
    process.exitCode = 1
  })
} else server.listen(port, host, () => {
  console.log('Documentação do jogo aberta em ' + origin + '/')
  console.log('Mantenha esta janela aberta enquanto estiver editando.')
  if (process.argv.includes('--abrir') && process.platform === 'win32') {
    require('node:child_process').spawn('explorer.exe', [origin + '/'], { stdio: 'ignore' }).on('error', () => {})
  }
})
