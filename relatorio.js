'use strict'

const copia = window.relatorioInicial.documentos
const catalogo = 'fichas.md'
const guia = 'tecnicas-para-estudo.md'
const animacaoGuia = 'animacao-vfx.md'
const referencias = 'referencias-pinterest.md'
const tecnologias = 'tecnologias.md'
const jogabilidade = 'jogabilidade.md'
const abasJogo = {
  jogo: 'jogo.md',
  historia: 'historia.md',
  personagem: 'personagem.md',
  cavaleiro: 'cavaleiro.md',
  hud: 'hud.md',
  menus: 'menus.md',
  inimigos: 'inimigos.md',
  habilidades: 'habilidades.md',
  armas: 'armas.md',
  cartas: 'cartas.md',
  itens: 'itens.md',
  ondas: 'ondas.md',
  progressao: 'progressao.md',
  mundo: 'mundo.md',
  audio: 'audio.md',
}
const abasDocumentais = { jogabilidade, tecnicas: guia, animacao: animacaoGuia, referencias, tecnologias, ...abasJogo }
const abasEstudosNav = document.querySelector('#abas-estudos')
const abasJogoNav = document.querySelector('#abas-jogo')
const trocaModo = document.querySelector('#troca-modo')
const destinosModo = { estudos: '#fichas', jogo: '#jogo' }
const content = document.querySelector('#content')
const editor = document.querySelector('#editor')
const ampliacao = document.querySelector('#ampliacao')
const markdown = document.querySelector('#markdown')
const save = document.querySelector('#save')
const status = document.querySelector('#save-status')
const notification = document.querySelector('#notification')
let documentos = { ...copia }
let stylesheets = { ...(window.relatorioInicial.stylesheets ?? {}) }
let stylesheetConceitos = { ...(window.relatorioInicial.stylesheetConceitos ?? {}) }
let alteracao
let pesquisa = ''
let filtro = 'todos'
let avisoTimeout
let conectado = false
let retorno
let encerrarVisorMago
let encerrarVisoresSprite
let encerrarScrollSpy
const selecaoMago = { modelo: 0, acao: 'idle', direcao: 'down', arma: 'sword', pausado: null }

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char])

const safeImgPath = /^imagens\/(?!.*\.\.)[A-Za-z0-9_/-]+\.(?:png|jpg|jpeg|webp|gif|aseprite|json|zip)$/i

function hrefSeguro(value) {
  const link = value.trim().replace(/^<|>$/g, '')
  if (/^https?:\/\//i.test(link)) return escape(link)
  if (link.startsWith('../imagens/')) {
    const clean = link.slice(3)
    return safeImgPath.test(clean) ? escape(clean) : ''
  }
  const [arquivo, ancora] = link.split('#', 2)
  if (arquivo === catalogo || !arquivo) {
    if (/^ficha-\d{3}$/.test(ancora)) return '#' + ancora
    if (arquivo) return '#fichas'
  }
  const aba = Object.keys(abasDocumentais).find(nome => abasDocumentais[nome] === arquivo)
  const temPrefixo = nome => ancora === nome || ancora?.startsWith(nome + '-')
  if ((!arquivo || aba) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(ancora) &&
      (aba ? temPrefixo(aba) : Object.keys(abasDocumentais).some(temPrefixo))) return '#' + ancora
  if (aba) {
    const secao = normalize(ancora || '')
    return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(secao) ? '#' + aba + '-' + secao : '#' + aba
  }
  if (arquivo === 'diagnostico-build-local.md') return '#diagnostico'
  return ''
}

function classeBadge(texto) {
  const norm = normalize(texto)
  if (norm.startsWith('em aberto') || norm.startsWith('planejado') || norm.startsWith('proposta') || norm.startsWith('diagnostico pendente')) {
    return 'badge badge-aberto'
  }
  if (norm.startsWith('no codigo local') || norm.startsWith('selecao de personagem') || norm.startsWith('repaginacao')) {
    return 'badge badge-codigo'
  }
  if (norm.startsWith('direcao definida') || norm.startsWith('conceito visual') || norm.startsWith('aprovado') || norm.startsWith('regra definida')) {
    return 'badge badge-aprovado'
  }
  return ''
}

function inline(texto) {
  const tokens = /!\[([^\]]+)\]\(\.\.\/(imagens\/(?!.*\.\.)[A-Za-z0-9_/-]+\.(?:png|jpg|jpeg|webp|gif))\)|\[([^\]]+)\]\((<[^>]+>|[^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*\n]+)\*|\x60([^\x60]+)\x60/g
  let html = ''
  let inicio = 0
  for (const match of texto.matchAll(tokens)) {
    html += escape(texto.slice(inicio, match.index))
    if (match[1]) {
      const src = match[2]
      const isIcon = /^imagens\/catalogo-runtime\/(?!cena-)/.test(src)
      const isConceito = /\/conceito-final\.png$/.test(src)
      const classe = isIcon ? 'catalogo-icone' : isConceito ? 'conceito-retrato zoomavel' : 'catalogo-cena zoomavel'
      html += '<img class="' + classe + '" src="' + escape(src) + '" alt="' + escape(match[1]) + '" loading="lazy" decoding="async">'
    } else if (match[3]) {
      const href = hrefSeguro(match[4])
      html += href ? '<a href="' + href + '">' + escape(match[3]) + '</a>' : escape(match[3])
    } else if (match[5]) {
      const badge = classeBadge(match[5])
      html += badge
        ? '<strong class="' + badge + '">' + escape(match[5]) + '</strong>'
        : '<strong>' + escape(match[5]) + '</strong>'
    } else if (match[6]) {
      html += '<em>' + escape(match[6]) + '</em>'
    } else {
      const codeVal = match[7]
      if (/^#[0-9A-Fa-f]{6}$/.test(codeVal)) {
        html += '<button type="button" class="swatch-chip" data-cor="' + escape(codeVal) +
          '" title="Copiar ' + escape(codeVal) + '"><i style="background:' + escape(codeVal) +
          '"></i><code>' + escape(codeVal) + '</code></button>'
      } else {
        html += '<code>' + escape(codeVal) + '</code>'
      }
    }
    inicio = match.index + match[0].length
  }
  return html + escape(texto.slice(inicio))
}

function renderStylesheetCard(id, nota) {
  const pronta = stylesheets[id]
  const conceito = stylesheetConceitos[id]
  if (pronta || conceito) {
    const bloco = (src, badge, rotulo) => '<div class="stylesheet-versao">' +
      '<div class="stylesheet-topo"><span class="badge badge-aprovado">' + escape(badge) + '</span>' +
      '<a href="' + escape(src) + '" target="_blank" rel="noopener">Abrir imagem original ↗</a></div>' +
      '<img class="zoomavel" src="' + escape(src) + '" alt="' + escape(rotulo + ' · ' + id) + '" loading="lazy">' +
      '</div>'
    return '<figure class="stylesheet-card stylesheet-pronto">' +
      '<div class="stylesheet-versoes">' +
      (pronta ? bloco(pronta, 'Versão B · Pixel art oficial', 'Stylesheet pixel art') : '') +
      (conceito ? bloco(conceito, 'Versão A · Conceito ilustrado', 'Stylesheet ilustrado') : '') +
      '</div>' +
      '<figcaption>' + escape(nota) + '</figcaption></figure>'
  }
  return '<div class="stylesheet-card stylesheet-pendente">' +
    '<div class="stylesheet-topo"><span class="badge badge-aberto">Stylesheet · Em preparação</span>' +
    '<code>imagens/personagens/' + escape(id) + '/stylesheet.png</code></div>' +
    '<p class="stylesheet-nota">' + escape(nota) + '</p>' +
    '<ul class="stylesheet-checklist">' +
      '<li><strong>Vistas:</strong> frente, costas, perfil esquerdo e perfil direito na mesma altura</li>' +
      '<li><strong>Peças e roupa:</strong> separação de camadas, silhueta sem acessórios e detalhes do equipamento</li>' +
      '<li><strong>Integração automática:</strong> ao salvar <code>stylesheet.png</code> na pasta do personagem, o site exibe a prancha aqui automaticamente</li>' +
    '</ul></div>'
}

function visorCavaleiro() {
  const sprite = window.relatorioInicial.animacoes?.sprites.cavaleiro
  if (!sprite) return ''
  const opcoes = Object.keys(sprite.states).map(acao => '<option value="' + escape(acao) + '"' +
    (acao === sprite.acaoInicial ? ' selected' : '') + '>' + escape(nomesAcoesSprite[acao] || acao) + '</option>').join('')
  return '<figure class="mago-visor visor-sprite" data-sprite="cavaleiro" aria-label="Visor de sprites do Cavaleiro">' +
    '<div class="mago-palco"><canvas width="' + sprite.cell.width + '" height="' + sprite.cell.width +
    '" role="img" aria-label="Sprite do Cavaleiro"></canvas></div>' +
    '<div class="mago-direcoes" data-direcoes aria-label="Direção do sprite">' +
    '<button type="button" data-passo="-1" aria-label="Direção anterior">←</button>' +
    '<output aria-live="polite"></output>' +
    '<button type="button" data-passo="1" aria-label="Próxima direção">→</button></div>' +
    '<div class="mago-acoes"><button type="button" data-acao-passo="-1" aria-label="Animação anterior">‹</button>' +
    '<label>Animação <select>' + opcoes + '</select></label>' +
    '<button type="button" data-acao-passo="1" aria-label="Próxima animação">›</button></div>' +
    '<button type="button" data-sprite-pausa aria-pressed="false">Pausar</button>' +
    '<figcaption>Animação quadro a quadro nas quatro direções (<code>cavaleiro.json</code>).</figcaption></figure>'
}

function visorCatalogo(tipo, id, nome) {
  if (tipo === 'sprite') {
    const sprite = window.relatorioInicial.animacoes?.sprites[id]
    if (!sprite) return ''
    const opcoes = Object.keys(sprite.states).map(acao => '<option value="' + escape(acao) + '"' +
      (acao === sprite.acaoInicial ? ' selected' : '') + '>' + escape(nomesAcoesSprite[acao] || acao) + '</option>').join('')
    const tamanho = id === 'cavaleiro' ? sprite.cell.width : 64
    return '<figure class="catalogo-visor visor-sprite" data-sprite="' + id + '"><canvas width="' + tamanho +
      '" height="' + tamanho + '" role="img" aria-label="' +
      escape(nome) + '"></canvas><div class="catalogo-controles"><div class="catalogo-acoes">' +
      (Object.keys(sprite.states).length > 1 ? '<button type="button" data-acao-passo="-1" aria-label="Animação anterior">‹</button>' : '') +
      '<label>Animação <select>' + opcoes + '</select></label>' +
      (Object.keys(sprite.states).length > 1 ? '<button type="button" data-acao-passo="1" aria-label="Próxima animação">›</button>' : '') +
      '</div><div class="mago-direcoes" data-direcoes hidden>' +
      '<button type="button" data-passo="-1" aria-label="Direção anterior">‹</button><output aria-live="polite"></output>' +
      '<button type="button" data-passo="1" aria-label="Próxima direção">›</button></div>' +
      '<button type="button" data-sprite-pausa aria-pressed="false">Pausar</button></div></figure>'
  }
  const possuiAlternativa = tipo === 'arma' && id !== 'sword'
  const modo = { arma: 'ataque', hostil: 'projetil', habilidade: 'habilidade' }[tipo]
  const imagem = caminho => 'imagens/catalogo-runtime/' + caminho + '-' + id + '.png'
  const botao = (rotulo, path, ativo) => '<button type="button" data-catalogo-imagem="' + imagem(path) +
    '" aria-pressed="' + ativo + '">' + rotulo + '</button>'
  return '<figure class="catalogo-visor"><div class="catalogo-quadros" role="img" aria-label="' +
    escape(nome) + '" style="background-image:url(' + imagem(modo) + ')"></div><div class="catalogo-controles">' +
    (possuiAlternativa ? botao('Ataque', 'ataque', true) + botao(
      ['lunar', 'bell'].includes(id) ? 'Efeito isolado' : 'Projétil', 'projetil', false) : '') +
    '<button type="button" data-catalogo-pausa aria-pressed="false">Pausar</button></div></figure>'
}

const nomesAcoesSprite = {
  attack: 'Giro de espada', hurt: 'Reação ao dano',
  idle: 'Em repouso', walk: 'Andar', hover: 'Pairar', throw: 'Arremessar', shoot: 'Disparar',
  cast: 'Conjurar', charge: 'Investida', warn: 'Preparar ataque', active: 'Ataque ativo', recover: 'Recuperação', spent: 'Encerramento',
  impact: 'Impacto', spark: 'Faísca', puff: 'Dissipação', burn: 'Queimadura', poison: 'Veneno',
  freeze: 'Congelamento', teleport: 'Teleporte', flight: 'Em voo', arrive: 'Chegada ao HUD', reveal: 'Aparecer',
}

function iniciarVisoresSprite() {
  const { sprites, imagens } = window.relatorioInicial.animacoes ?? {}
  if (!sprites || !imagens) return () => {}
  const nomesDirecao = { down: 'Frente', left: 'Esquerda', up: 'Costas', right: 'Direita' }
  const ordem = Object.keys(nomesDirecao)
  const ativos = new Map()
  const visiveis = new Set()
  let quadro
  const observer = new IntersectionObserver(entradas => {
    for (const entrada of entradas) {
      const player = ativos.get(entrada.target)
      if (entrada.isIntersecting) { visiveis.add(player); player.reiniciar() }
      else visiveis.delete(player)
    }
    agendar()
  })
  function agendar() {
    if (quadro === undefined && [...visiveis].some(player => player.animando())) {
      quadro = requestAnimationFrame(rodar)
    }
  }
  function rodar(agora) {
    quadro = undefined
    for (const player of visiveis) if (player.animando()) player.desenhar(agora)
    agendar()
  }
  for (const visor of content.querySelectorAll('[data-sprite]')) {
    const fonte = sprites[visor.dataset.sprite]
    if (!fonte) continue
    const canvas = visor.querySelector('canvas')
    const ctx = canvas.getContext('2d')
    ctx.imageSmoothingEnabled = false
    const acao = visor.querySelector('select')
    const controlesDirecao = visor.querySelector('[data-direcoes]')
    const rotulo = controlesDirecao.querySelector('output')
    const pausa = visor.querySelector('[data-sprite-pausa]')
    let direcao = 'down'
    let inicio
    let tick = 0
    let pausado = matchMedia('(prefers-reduced-motion: reduce)').matches
    const atlas = new Image()
    const { drawSize, pivot, cell } = fonte
    const tamanho = canvas.width
    const escala = visor.dataset.sprite === 'cavaleiro' ? cell.width / drawSize.width
      : Math.min(2, 48 / Math.max(drawSize.width, drawSize.height))
    const w = Math.max(1, Math.round(drawSize.width * escala))
    const h = Math.max(1, Math.round(drawSize.height * escala))
    const x = Math.round((tamanho - w) / 2)
    const y = Math.round((tamanho - h) / 2 + (pivot.y / cell.height - .5) * 8)

    const estado = () => fonte.states[acao.value]
    function direcoes() {
      const disponiveis = Object.keys(estado().directions)
      return [...ordem, ...disponiveis.filter(d => !ordem.includes(d))].filter(d => disponiveis.includes(d))
    }
    const frames = () => estado().directions[direcao] ?? estado().directions[direcoes()[0]]
    function desenhar(agora) {
      if (!atlas.complete || !atlas.naturalWidth) return
      if (!pausado && agora !== undefined) {
        inicio ??= agora - tick / .06
        tick = (agora - inicio) * .06
      }
      const { frameDurations, frameDuration, loop } = estado()
      const quadros = frames()
      const duracoes = frameDurations ?? quadros.map(() => frameDuration)
      const total = duracoes.reduce((soma, valor) => soma + valor, 0)
      let fase = Math.min(tick % (total + (loop ? 0 : 24)), total - .001)
      let i = 0
      while (fase >= duracoes[i]) fase -= duracoes[i++]
      const frame = quadros[i]
      ctx.clearRect(0, 0, tamanho, tamanho)
      ctx.drawImage(atlas, frame.x, frame.y, frame.width, frame.height, x, y, w, h)
    }
    function sincronizar(reset = true) {
      const opcoes = direcoes()
      if (!opcoes.includes(direcao)) direcao = opcoes[0]
      controlesDirecao.hidden = opcoes.length < 2
      rotulo.textContent = nomesDirecao[direcao] ?? ''
      pausa.setAttribute('aria-pressed', pausado)
      pausa.textContent = pausado ? 'Reproduzir' : 'Pausar'
      if (reset) tick = 0
      inicio = undefined
      desenhar()
      agendar()
    }
    acao.addEventListener('change', () => sincronizar())
    for (const botao of visor.querySelectorAll('[data-acao-passo]')) {
      botao.addEventListener('click', () => {
        const total = acao.options.length
        acao.selectedIndex = (acao.selectedIndex + Number(botao.dataset.acaoPasso) + total) % total
        sincronizar()
      })
    }
    for (const botao of controlesDirecao.querySelectorAll('[data-passo]')) {
      botao.addEventListener('click', () => {
        const opcoes = direcoes()
        const indice = Math.max(0, opcoes.indexOf(direcao))
        direcao = opcoes[(indice + Number(botao.dataset.passo) + opcoes.length) % opcoes.length]
        sincronizar()
      })
    }
    pausa.addEventListener('click', () => { pausado = !pausado; sincronizar(false) })
    atlas.onload = () => desenhar()
    atlas.src = imagens[fonte.image]
    ativos.set(visor, { desenhar, animando: () => !pausado && frames().length > 1, reiniciar: () => { inicio = undefined } })
    sincronizar()
    observer.observe(visor)
  }
  return () => { observer.disconnect(); cancelAnimationFrame(quadro) }
}

function renderMarkdown(texto) {
  const blocos = []
  const linhas = texto.trim().split(/\r?\n/)
  let i = 0
  while (i < linhas.length) {
    const linha = linhas[i].trim()
    const heading = linha.match(/^#{1,6}\s+(.+)/)
    if (!linha) { i++; continue }
    if (/^<!--[^>]*-->$/.test(linha)) { i++; continue }

    const sheet = linha.match(/^\[\[stylesheet ([A-Za-z0-9_-]+) ([^\]]+)\]\]$/)
    if (sheet) {
      blocos.push(renderStylesheetCard(sheet[1], sheet[2]))
      i++
      continue
    }

    const soloClip = linha.match(/^\[\[(arma|hostil|habilidade|sprite) ([A-Za-z0-9_-]+) ([^\]]+)\]\]$/)
    if (soloClip) {
      blocos.push('<div class="catalogo-ficha">' + visorCatalogo(...soloClip.slice(1)) + '<div></div></div>')
      i++
      continue
    }

    const imgSolo = linha.match(/^!\[([^\]]+)\]\(\.\.\/(imagens\/(?!.*\.\.)[A-Za-z0-9_/-]+\.(?:png|jpg|jpeg|webp|gif))\)$/)
    if (imgSolo && !/^imagens\/catalogo-runtime\/(?!cena-)/.test(imgSolo[2])) {
      const isConceito = /\/conceito-final\.png$/.test(imgSolo[2])
      blocos.push('<figure class="catalogo-captura' + (isConceito ? ' captura-conceito' : '') + '">' +
        inline(linha) + '<figcaption>' + escape(imgSolo[1]) + '</figcaption></figure>')
      i++
      continue
    }

    if (/^#{3,4} /.test(linha)) {
      let cursor = i + 1
      while (cursor < linhas.length && !linhas[cursor].trim()) cursor++
      const clip = linhas[cursor]?.match(/^\[\[(arma|hostil|habilidade|sprite) ([A-Za-z0-9_-]+) ([^\]]+)\]\]$/)
      if (clip) {
        const nivel = linha.startsWith('#### ') ? 4 : 3
        let fim = cursor + 1
        while (fim < linhas.length && !new RegExp('^#{1,' + nivel + '}\\s').test(linhas[fim])) fim++
        const [, tipo, id] = clip
        const ancora = (tipo === 'sprite' ? id : { habilidade: 'habilidades-habilidade-', hostil: 'inimigos-projetil-', arma: 'armas-arma-' }[tipo] + id).toLowerCase()
        blocos.push('<section class="catalogo-ficha" id="' + ancora + '" tabindex="-1">' + visorCatalogo(...clip.slice(1)) +
          '<div><h' + nivel + '>' + inline(heading[1]) + '</h' + nivel + '>' + renderMarkdown(linhas.slice(cursor + 1, fim).join('\n')) +
          '</div></section>')
        i = fim
        continue
      }
    }
    if (heading) {
      const nivel = Math.min(heading[0].indexOf(' ') + 1, 6)
      blocos.push('<h' + nivel + '>' + inline(heading[1]) + '</h' + nivel + '>')
      i++
      continue
    }
    if (linha.startsWith('>')) {
      const cita = []
      while (i < linhas.length && linhas[i].trim().startsWith('>')) {
        cita.push(linhas[i++].trim().replace(/^>\s?/, ''))
      }
      blocos.push('<blockquote>' + renderMarkdown(cita.join('\n')) + '</blockquote>')
      continue
    }
    if (linha.startsWith('|') && /^\s*\|\s*:?---/.test(linhas[i + 1] || '')) {
      const cells = (row, tag) => '<tr>' + row.trim().slice(1).replace(/\|$/, '').split('|').map(cell =>
        '<' + tag + '>' + inline(cell.trim()) + '</' + tag + '>').join('') + '</tr>'
      let table = '<div class="table-wrap"><table><thead>' + cells(linha, 'th') + '</thead><tbody>'
      i += 2
      while (i < linhas.length && linhas[i].trim().startsWith('|')) table += cells(linhas[i++], 'td')
      blocos.push(table + '</tbody></table></div>')
      continue
    }
    const lista = /^[-*]\s/.test(linha) ? /^[-*]\s+/ : /^\d+\.\s+/.test(linha) ? /^\d+\.\s+/ : null
    if (lista) {
      const tag = /^\d/.test(linha) ? 'ol' : 'ul'
      const items = []
      while (i < linhas.length && lista.test(linhas[i].trim())) {
        items.push('<li>' + inline(linhas[i++].trim().replace(lista, '')) + '</li>')
      }
      blocos.push('<' + tag + '>' + items.join('') + '</' + tag + '>')
      continue
    }
    blocos.push('<p>' + inline(linha) + '</p>')
    i++
  }
  return blocos.join('')
}

content.addEventListener('click', event => {
  const corBtn = event.target.closest('[data-cor]')
  if (corBtn) {
    const hex = corBtn.dataset.cor
    navigator.clipboard?.writeText(hex).then(() => aviso('Cor copiada: ' + hex)).catch(() => aviso(hex))
    return
  }
  const zoomImg = event.target.closest('img.zoomavel')
  if (zoomImg) {
    const imagem = ampliacao.querySelector('img')
    imagem.alt = zoomImg.alt || 'Imagem ampliada'
    imagem.src = zoomImg.src
    ampliacao.querySelector('#ampliacao-titulo').textContent = zoomImg.alt || 'Visualização'
    ampliacao.showModal()
    return
  }
  const comparaBtn = event.target.closest('[data-comparar-dupla]')
  if (comparaBtn) {
    const imagem = ampliacao.querySelector('img')
    imagem.alt = 'Dupla final aprovada · Mago e Cavaleiro'
    imagem.src = 'imagens/personagens/dupla/mago-e-cavaleiro-final.jpg'
    ampliacao.querySelector('#ampliacao-titulo').textContent = 'Escala comparativa · Mago e Cavaleiro'
    ampliacao.showModal()
    return
  }
  const botao = event.target.closest('[data-catalogo-imagem], [data-catalogo-pausa]')
  if (!botao) return
  const visor = botao.closest('.catalogo-visor')
  const quadros = visor.querySelector('.catalogo-quadros')
  if (botao.hasAttribute('data-catalogo-pausa')) {
    const pausado = botao.getAttribute('aria-pressed') !== 'true'
    botao.setAttribute('aria-pressed', pausado)
    botao.textContent = pausado ? 'Reproduzir' : 'Pausar'
    quadros.classList.toggle('catalogo-pausado', pausado)
    return
  }
  quadros.style.backgroundImage = 'url(' + botao.dataset.catalogoImagem + ')'
  for (const opcao of visor.querySelectorAll('[data-catalogo-imagem]')) {
    opcao.setAttribute('aria-pressed', opcao === botao)
  }
})

function lerFichas(arquivos = documentos) {
  const secoes = /^<a name="ficha-(\d{3})"><\/a>\r?\n\r?\n## \1 [—–-] ([^\r\n]+)\r?\n\r?\n\[Imagem\]\(\.\.\/(imagens\/(?:fichas\/)?\1\.(?:jpg|png|gif|webp))\)\r?\n([\s\S]*?)(?=^<a name="ficha-\d{3}"><\/a>|(?![\s\S]))/gm
  return Array.from(arquivos[catalogo].matchAll(secoes), match => {
    const [, id, titulo, src, conteudo] = match
    const rodape = conteudo.search(/^pinterest_[^\r\n]+\[Pin\]/m)
    const texto = (rodape === -1 ? conteudo : conteudo.slice(0, rodape)).trim()
    const metadata = rodape === -1 ? '' : conteudo.slice(rodape).trim()
    return {
      id, titulo, src, texto, metadata,
      selecao: Number(texto.match(/\*\*Seleção (\d{2}) ·/)?.[1]) || null,
      inicio: match.index + match[0].indexOf('## '),
      fim: match.index + match[0].length,
    }
  })
}

function aviso(mensagem) {
  notification.textContent = mensagem
  notification.hidden = false
  clearTimeout(avisoTimeout)
  avisoTimeout = setTimeout(() => { notification.hidden = true }, 3500)
}

function identificacao(ficha) {
  const grupo = ficha.selecao ? ' · Seleção ' + String(ficha.selecao).padStart(2, '0')
    : ficha.id >= '154' ? ' · Enviada ao projeto' : ''
  return 'Ficha ' + ficha.id + grupo
}

function miniatura(ficha, descricao = '') {
  return '<li><a class="miniatura" href="#ficha-' + ficha.id + '" data-abrir="' + ficha.id +
    '"><span class="preview"><img loading="lazy" decoding="async" src="' + ficha.src +
    '" alt=""><span class="image-fallback" hidden>Imagem indisponível</span></span>' +
    '<span class="miniatura-texto"><small>' + identificacao(ficha) + '</small><strong>' +
    escape(ficha.titulo) + '</strong>' +
    (descricao ? '<span class="miniatura-descricao">' + escape(descricao) + '</span>' : '') + '</span></a></li>'
}

function renderFicha(ficha, fichas) {
  const filtradas = filtrarFichas(fichas)
  const percurso = filtradas.some(item => item.id === ficha.id) ? filtradas : fichas
  const indice = percurso.indexOf(ficha)
  const vizinho = (item, legenda, classe) => item ? '<a class="botao ' + classe + '" href="#ficha-' + item.id +
    '" aria-label="' + legenda + ' · ' + escape(item.titulo) + '">' + legenda + '</a>' : ''
  content.innerHTML = '<nav class="ficha-nav" aria-label="Navegação entre fichas">' +
    '<a class="botao voltar" href="#fichas">← Galeria</a><div class="passos">' +
    vizinho(percurso[indice - 1], 'Anterior', 'anterior') +
    '<span class="muted">' + (indice + 1) + ' de ' + percurso.length + '</span>' +
    vizinho(percurso[indice + 1], 'Próxima', 'proxima') + '</div></nav>' +
    '<article class="ficha" id="ficha-' + ficha.id + '"><header class="ficha-cabecalho">' +
    '<div><p class="ficha-numero">' + identificacao(ficha) + '</p><h2 tabindex="-1">' + escape(ficha.titulo) +
    '</h2></div>' + botaoEditar('data-ficha', ficha.id, 'Editar ficha') + '</header>' +
    '<div class="ficha-corpo"><figure><button class="imagem-detalhe" type="button" data-ampliar="' + ficha.id +
    '" aria-label="Ampliar imagem"><img src="' + ficha.src + '" alt="' + escape(ficha.titulo) +
    '"><span class="image-fallback" hidden>Imagem indisponível</span></button>' +
    '<figcaption><button type="button" data-ampliar="' + ficha.id + '">Ampliar</button>' +
    '<a href="' + ficha.src + '" target="_blank" rel="noopener">Abrir original ↗</a></figcaption></figure>' +
    '<div class="ficha-analise">' + renderMarkdown(ficha.texto) +
    (ficha.metadata ? '<details class="pin-link"><summary>Imagem e fontes</summary>' + renderMarkdown(ficha.metadata) +
      '</details>' : '') + '</div></div></article>'
}

function botaoEditar(atributo, valor, label) {
  return conectado ? '<button type="button" ' + atributo + '="' + valor + '">' + label + '</button>' : ''
}

const normalize = texto => texto.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')

function filtrarFichas(fichas) {
  const query = normalize(pesquisa.trim()).split(/\s+/)
  return fichas.filter(f => {
    if (filtro === 'selecao' && !f.selecao) return false
    if (filtro === 'adicionais' && f.id < '154') return false
    const selecao = f.selecao ? 'seleção ' + String(f.selecao).padStart(2, '0') : ''
    const termos = normalize([f.id, f.titulo, f.texto, selecao].join(' '))
    return query.every(term => /^\d{3}$/.test(term) ? f.id === term : termos.includes(term))
  })
}

function renderLista() {
  const fichas = filtrarFichas(listarFichas())
  document.querySelector('#count').textContent = fichas.length + (fichas.length === 1 ? ' ficha' : ' fichas')
  document.querySelector('#lista').innerHTML = fichas.length ?
    '<ul class="galeria" role="list">' + fichas.map(ficha => miniatura(ficha)).join('') + '</ul>' :
    '<div class="vazio"><p>Nenhuma ficha corresponde à busca.</p><button type="button" id="limpar">Limpar filtros</button></div>'
}

function listarFichas() {
  return lerFichas().sort((a, b) => (a.selecao || 999) - (b.selecao || 999) || a.id.localeCompare(b.id))
}

function lerDocumento(nome) {
  const [, titulo, corpo] = /^\uFEFF?# ([^\r\n]+)\r?\n([\s\S]*)/.exec(documentos[nome]) ||
    ['', nome, documentos[nome]]
  return { titulo, corpo }
}

function cabecalhoDocumento(nome, titulo) {
  return '<div class="card-head"><h2>' + escape(titulo) + '</h2>' +
    botaoEditar('data-arquivo', nome, 'Editar') + '</div>'
}

function renderDocumento(nome, id) {
  const { titulo, corpo } = lerDocumento(nome)
  return '<section class="document" id="' + id + '" tabindex="-1">' +
    cabecalhoDocumento(nome, titulo) + renderMarkdown(corpo) + '</section>'
}

function renderRecursos(texto) {
  const [introducao, ...recursos] = texto.split(/(?=^###[ \t])/m)
  return renderMarkdown(introducao) + (recursos.length
    ? '<div class="recursos-grid">' + recursos.map(recurso =>
      '<div class="recurso">' + renderMarkdown(recurso) + '</div>').join('') + '</div>'
    : '')
}

function visorMago() {
  return '<figure class="mago-visor" aria-label="Visor de sprites do Mago">' +
    '<div class="mago-palco"><canvas width="64" height="64" role="img" aria-label="Sprite do Mago"></canvas></div>' +
    '<div class="mago-direcoes" aria-label="Direção do sprite">' +
    '<button type="button" data-girar="-1" aria-label="Girar à esquerda">←</button>' +
    '<span id="mago-direcao" aria-live="polite"></span>' +
    '<button type="button" data-girar="1" aria-label="Girar à direita">→</button></div>' +
    '<div class="mago-acoes"><button type="button" data-mago-acao="-1" aria-label="Animação anterior">‹</button>' +
    '<label>Animação <select id="mago-acao"></select></label>' +
    '<button type="button" data-mago-acao="1" aria-label="Próxima animação">›</button></div>' +
    '<label id="mago-armas" hidden>Arma <select id="mago-arma"></select></label>' +
    '<label>Sprite <select id="mago-modelo"></select></label>' +
    '<button type="button" id="mago-reproducao">Pausar</button>' +
    '<figcaption id="mago-nota"></figcaption></figure>'
}

function iniciarVisorMago() {
  const { modelos, imagens, equipamento, armas } = window.relatorioInicial.mago
  const escolha = selecaoMago
  escolha.pausado ??= window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const visor = content.querySelector('.mago-visor')
  const canvas = visor.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const tint = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  const acao = visor.querySelector('#mago-acao')
  const modelo = visor.querySelector('#mago-modelo')
  const arma = visor.querySelector('#mago-arma')
  const direcao = visor.querySelector('#mago-direcao')
  const nota = visor.querySelector('#mago-nota')
  const reproducao = visor.querySelector('#mago-reproducao')
  const nomes = { idle: 'Em repouso', walk: 'Andando', cast: 'Disparo básico', run: 'Correndo', attack: 'Atacando', hurt: 'Tomando dano' }
  const nomesDirecao = { down: 'Frente', left: 'Esquerda', up: 'Costas', right: 'Direita', default: 'Frente' }
  const nomesArmas = {
    sword: 'Espada', bow: 'Arco', fireball: 'Bola de fogo', ice: 'Gelo', lightning: 'Raio', poison: 'Veneno',
    boomerang: 'Bumerangue', shuriken: 'Shuriken', holy: 'Sagrado', lunar: 'Fio lunar', bell: 'Sino', mortar: 'Morteiro',
    wisp: 'Wisp', fan: 'Leque de facas', rail: 'Rail', blood: 'Sangue',
  }
  const opcoes = (elemento, itens) => {
    elemento.replaceChildren(...itens.map(([valor, legenda]) => new Option(legenda, valor)))
  }
  opcoes(modelo, modelos.map(({ nome, noJogo }, i) => {
    const legenda = nome.replace('arcane-adventurer-walk-candidate-', 'Adventurer · ')
      .replace('tattermage-locomotion-candidate-', 'Locomoção · ')
      .replace('tattermage-walk-candidate-', 'Caminhada · ')
      .replace('tattermage-reference-', 'Referência · ')
    return [i, noJogo ? 'No jogo · ' + (nome.match(/v\d+$/)?.[0] ?? legenda) : legenda]
  }))
  opcoes(arma, Object.keys(armas).map(tipo => [tipo, nomesArmas[tipo] ?? tipo]))
  modelo.value = escolha.modelo
  arma.value = escolha.arma
  const figuras = new Map()
  const botoesGirar = visor.querySelectorAll('[data-girar]')
  let fonte, estado, direcoes, inicio, quadro, tempo = 0
  let erroImagem = false
  ctx.imageSmoothingEnabled = false

  function figura(caminho) {
    if (!figuras.has(caminho)) {
      const img = new Image()
      img.onload = () => { if (canvas.isConnected) desenhar(tempo) }
      img.onerror = () => {
        if (canvas.isConnected) {
          erroImagem = true
          nota.textContent = 'Não foi possível carregar a folha do sprite.'
        }
      }
      figuras.set(caminho, img)
      img.src = imagens[caminho]
    }
    const img = figuras.get(caminho)
    return img.complete && img.naturalWidth ? img : null
  }

  function desenhar(tick) {
    const imagem = figura(fonte.image)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (!imagem) return
    const { frameDuration, frameDurations, loop } = estado
    const quadros = estado.directions[escolha.direcao]
    const duracoes = frameDurations ?? quadros.map(() => frameDuration)
    const total = duracoes.reduce((soma, duracao) => soma + duracao, 0)
    let fase = escolha.acao === 'run' ? tick * 1.65 : tick
    fase = loop ? fase % total : Math.min(fase, total - 1)
    let i = 0
    while (fase >= duracoes[i]) fase -= duracoes[i++]
    const { x, y, width, height } = quadros[i]
    const { cell, pivot, drawSize } = fonte
    const centro = canvas.width / 2
    const px = fonte.conceito ? 0 : centro - Math.round(pivot.x * drawSize.width / cell.width)
    const py = fonte.conceito ? 0 : 47 - Math.round(pivot.y * drawSize.height / cell.height)
    const faseEfeito = Math.floor(tick % 60)
    const equipada = escolha.acao === 'attack' ? armas[escolha.arma] : null
    const pose = equipada?.poses[escolha.direcao]?.[Math.min(faseEfeito, 18)]
    const desenharArma = () => {
      const atlas = figura(equipamento)
      if (!atlas || !pose) return
      const [ax, ay, rotacao, , flash] = pose
      const { x, y, width, height } = equipada.frame
      ctx.save()
      ctx.translate(centro + ax, 42 + ay)
      ctx.rotate(rotacao * Math.PI / 180)
      ctx.drawImage(atlas, x, y, width, height, -equipada.grip[0], -equipada.grip[1], width, height)
      if (flash > 0) {
        ctx.strokeStyle = 'rgba(' + equipada.color.join(',') + ',' + flash + ')'
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(0, -6)
        ctx.stroke()
      }
      ctx.restore()
    }
    if (pose?.[3]) desenharArma()
    if (escolha.acao === 'hurt' && faseEfeito < 4) {
      tint.canvas.width = width
      tint.canvas.height = height
      tint.drawImage(imagem, x, y, width, height, 0, 0, width, height)
      const pixels = tint.getImageData(0, 0, width, height)
      for (let j = 0; j < pixels.data.length; j += 4) {
        pixels.data[j + 1] *= 160 / 255
        pixels.data[j + 2] *= 160 / 255
      }
      tint.putImageData(pixels, 0, 0)
      ctx.drawImage(tint.canvas, px, py, drawSize.width, drawSize.height)
    } else ctx.drawImage(imagem, x, y, width, height, px, py, drawSize.width, drawSize.height)
    if (pose && !pose[3]) desenharArma()
  }

  function animar(agora) {
    inicio ??= agora - tempo * 1000 / 60
    tempo = (agora - inicio) * 60 / 1000
    desenhar(tempo)
    quadro = requestAnimationFrame(animar)
  }

  function atualizar() {
    fonte = modelos[escolha.modelo]
    const { width, height } = fonte.conceito ? fonte.cell : { width: 64, height: 64 }
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
      ctx.imageSmoothingEnabled = false
    }
    canvas.classList.toggle('mago-conceito', Boolean(fonte.conceito))
    const acoes = Object.keys(fonte.states)
    if (!fonte.conceito && fonte.states.walk) acoes.push('run')
    if (fonte.noJogo) acoes.push('attack', 'hurt')
    if (!acoes.includes(escolha.acao)) escolha.acao = fonte.defaultState
    opcoes(acao, acoes.map(id => [id, nomes[id] ?? id]))
    acao.value = escolha.acao
    estado = fonte.states[escolha.acao] ?? fonte.states[escolha.acao === 'run' ? 'walk' : 'idle']
    direcoes = Object.keys(nomesDirecao).filter(id => Object.hasOwn(estado.directions, id))
    if (direcoes.length === 0) direcoes = Object.keys(estado.directions)
    if (!direcoes.includes(escolha.direcao)) escolha.direcao = direcoes[0]
    direcao.textContent = nomesDirecao[escolha.direcao] ?? escolha.direcao
    for (const botao of botoesGirar) botao.disabled = direcoes.length < 2
    visor.querySelector('#mago-armas').hidden = escolha.acao !== 'attack'
    const detalhes = {
      cast: 'O Mago puxa o cajado, concentra a luz e estende o braço para soltar a esfera azul.',
      run: 'Prévia em velocidade maior com os quadros da caminhada.',
      attack: 'Pose da arma e sprite em repouso.',
      hurt: 'Flash de dano sobre o sprite em repouso.',
    }
    const detalhe = detalhes[escolha.acao] ?? (fonte.conceito ? 'Animação quadro a quadro nas quatro direções.' :
      fonte.noJogo ? 'Atlas registrado no jogo · candidato.' : 'Sprite de arquivo.')
    nota.textContent = erroImagem ? 'Não foi possível carregar a folha do sprite.' : detalhe
    canvas.setAttribute('aria-label', 'Mago · ' + (nomes[escolha.acao] ?? escolha.acao) + ' · ' + direcao.textContent)
    inicio = undefined
    tempo = 0
    desenhar(tempo)
  }

  acao.addEventListener('change', () => { escolha.acao = acao.value; atualizar() })
  for (const botao of visor.querySelectorAll('[data-mago-acao]')) botao.addEventListener('click', () => {
    const total = acao.options.length
    const indice = (acao.selectedIndex + Number(botao.dataset.magoAcao) + total) % total
    escolha.acao = acao.options[indice].value
    atualizar()
  })
  modelo.addEventListener('change', () => { escolha.modelo = Number(modelo.value); erroImagem = false; atualizar() })
  arma.addEventListener('change', () => { escolha.arma = arma.value; atualizar() })
  for (const botao of botoesGirar) botao.addEventListener('click', () => {
    const indice = direcoes.indexOf(escolha.direcao) + Number(botao.dataset.girar) + direcoes.length
    escolha.direcao = direcoes[indice % direcoes.length]
    atualizar()
  })
  function sincronizarReproducao() {
    reproducao.textContent = escolha.pausado ? 'Reproduzir' : 'Pausar'
    cancelAnimationFrame(quadro)
    inicio = undefined
    if (!escolha.pausado) quadro = requestAnimationFrame(animar)
  }
  reproducao.addEventListener('click', () => { escolha.pausado = !escolha.pausado; sincronizarReproducao() })
  atualizar()
  sincronizarReproducao()
  return () => cancelAnimationFrame(quadro)
}

function seletorPersonagens(aba) {
  if (aba !== 'personagem' && aba !== 'cavaleiro') return ''
  const elenco = [
    { id: 'personagem', nome: 'Mago', thumb: 'imagens/personagens/mago/conceito-final.png', nota: 'Cajado · Luz azul' },
    { id: 'cavaleiro', nome: 'Cavaleiro', thumb: 'imagens/personagens/cavaleiro/conceito-final.png', nota: 'Greatsword · 360°' },
  ]
  return '<div class="personagens-barra"><nav class="seletor-personagem" aria-label="Personagens jogáveis">' +
    elenco.map(p => '<a class="personagem-pill" href="#' + p.id + '"' + (p.id === aba ? ' aria-current="page"' : '') + '>' +
      '<img src="' + p.thumb + '" alt=""><span><strong>' + p.nome + '</strong><small>' + p.nota + '</small></span></a>').join('') +
    '<span class="personagem-pill personagem-slot" aria-disabled="true"><span><strong>+ Novo herói</strong><small>Espaço para futuros stylesheets</small></span></span>' +
    '</nav><button type="button" class="botao-dupla" data-comparar-dupla>Comparar dupla final</button></div>'
}

function iniciarScrollSpy() {
  const links = [...content.querySelectorAll('.documentos-indice a')]
  const secoes = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean)
  if (!links.length || !secoes.length) return () => {}
  const observer = new IntersectionObserver(entries => {
    const visivel = entries.find(e => e.isIntersecting)
    if (!visivel) return
    const alvo = '#' + visivel.target.id
    for (const link of links) {
      if (link.getAttribute('href') === alvo) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
  }, { rootMargin: '-15% 0px -70% 0px' })
  for (const s of secoes) observer.observe(s)
  return () => observer.disconnect()
}

function renderGrupoDocumental(arquivo, aba, hash) {
  const { titulo, corpo } = lerDocumento(arquivo)
  const [introducao, ...temas] = corpo.split(/(?=^##[ \t])/m)
  const secoes = temas.map(tema => {
    const [heading, ...linhas] = tema.split(/\r?\n/)
    const nome = heading.slice(3).trim()
    const id = aba + '-' + normalize(nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    return { nome, id, texto: linhas.join('\n') }
  })
  const emTecnicas = aba === 'tecnicas'
  const atalhos = emTecnicas ? [...secoes, { nome: 'Diagnóstico da build', id: 'diagnostico' }] : secoes
  const fichas = aba === 'referencias' ? new Map(lerFichas().map(ficha => [ficha.id, ficha])) : null
  const renderTema = {
    jogabilidade: renderMarkdown,
    referencias: texto => renderColecao(texto, fichas),
    tecnicas: renderMarkdown,
    tecnologias: renderMarkdown,
  }[aba] ?? renderMarkdown
  const ehPersonagem = aba === 'personagem' || aba === 'cavaleiro'
  const visorLateral = aba === 'personagem' && window.relatorioInicial.mago
    ? visorMago()
    : aba === 'cavaleiro' && window.relatorioInicial.animacoes?.sprites?.cavaleiro
      ? visorCavaleiro()
      : ''
  const abertura = '<section class="document documento-abertura">' +
    cabecalhoDocumento(arquivo, titulo) + renderMarkdown(introducao) + '</section>'
  const corpoDocumento = secoes.map(({ nome, id, texto }) => '<section class="document documento-tema" id="' + id +
      '" tabindex="-1"><h2>' + escape(nome) + '</h2>' +
      renderTema(texto) + '</section>').join('') +
    (emTecnicas ? renderDocumento('diagnostico-build-local.md', 'diagnostico') : '')
  const miolo = visorLateral
    ? '<div class="mago-ficha">' + abertura + visorLateral + '<div>' + corpoDocumento + '</div></div>'
    : abertura + corpoDocumento
  const artigo = '<article>' + (ehPersonagem ? seletorPersonagens(aba) : '') + miolo + '</article>'
  content.innerHTML = '<div class="documentos-layout"><nav class="documentos-indice" aria-label="Tópicos da aba">' +
    '<h2>Nesta aba</h2>' + atalhos.map(({ nome, id }) =>
      '<a href="#' + id + '"' + (id === hash ? ' aria-current="location"' : '') + '>' + escape(nome) + '</a>').join('') +
    '</nav>' + artigo + '</div>'
  if (aba === 'personagem' && window.relatorioInicial.mago) encerrarVisorMago = iniciarVisorMago()
  if (content.querySelector('[data-sprite]')) encerrarVisoresSprite = iniciarVisoresSprite()
  encerrarScrollSpy = iniciarScrollSpy()
}

function renderColecao(texto, fichas) {
  const itens = texto.trim().split(/\r?\n/).map(linha =>
    /^- \[[^\]]+\]\(fichas\.md#ficha-(\d{3})\) — (.+)$/.exec(linha))
  if (!itens.every(item => item && fichas.has(item[1]))) return renderMarkdown(texto)

  return '<ul class="galeria galeria-referencias" role="list">' +
    itens.map(([, id, descricao]) => miniatura(fichas.get(id), descricao)).join('') + '</ul>'
}

function render() {
  encerrarVisorMago?.()
  encerrarVisorMago = undefined
  encerrarVisoresSprite?.()
  encerrarVisoresSprite = undefined
  encerrarScrollSpy?.()
  encerrarScrollSpy = undefined
  const hash = location.hash.slice(1)
  const tab = hash === 'diagnostico' ? 'tecnicas'
    : Object.keys(abasDocumentais).find(aba => hash === aba || hash.startsWith(aba + '-')) ?? 'fichas'
  const emJogo = Object.hasOwn(abasJogo, tab)
  const modo = emJogo ? 'jogo' : 'estudos'
  destinosModo[modo] = location.hash || '#fichas'
  document.body.dataset.modo = modo
  abasEstudosNav.hidden = emJogo
  abasJogoNav.hidden = !emJogo
  trocaModo.href = destinosModo[emJogo ? 'estudos' : 'jogo']
  trocaModo.firstChild.textContent = emJogo ? 'Ver estudos de arte' : 'Ver documentação do jogo'
  const abaPrincipal = tab === 'cavaleiro' ? 'personagem' : tab
  for (const link of document.querySelectorAll('[data-tab]')) {
    if (link.dataset.tab === abaPrincipal) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
  if (tab === 'fichas') {
    if (/^ficha-\d{3}$/.test(hash)) {
      const fichas = listarFichas()
      const ficha = fichas.find(item => 'ficha-' + item.id === hash)
      if (ficha) renderFicha(ficha, fichas)
      else content.innerHTML = '<div class="vazio"><h2>Ficha não encontrada</h2><a href="#fichas">Voltar à galeria</a></div>'
      return
    }
    content.innerHTML = '<div class="catalogo-cabecalho"><h2>Fichas de referência</h2>' +
      botaoEditar('data-arquivo', catalogo, 'Editar catálogo') + '</div>' +
      '<div class="toolbar"><label for="search">Buscar fichas</label><input type="search" id="search" placeholder="Ex. 067, grimórios ou animação">' +
      '<label for="filter">Coleção</label><select id="filter"><option value="todos">Todas as fichas</option>' +
      '<option value="selecao">Seleção original</option><option value="adicionais">Enviadas ao projeto</option></select></div>' +
      '<p class="muted" id="count" aria-live="polite"></p><div id="lista"></div>'
    const search = document.querySelector('#search')
    search.value = pesquisa
    const filter = document.querySelector('#filter')
    filter.value = filtro
    search.addEventListener('input', () => { pesquisa = search.value; renderLista() })
    filter.addEventListener('change', () => { filtro = filter.value; renderLista() })
    renderLista()
    return
  }
  renderGrupoDocumental(abasDocumentais[tab], tab, hash)
}

function abrirEditor(arquivo, ficha) {
  if (!conectado) { aviso('Abra a documentação pelo arquivo abrir-relatorio.cmd para editar.'); return }
  alteracao = { arquivo, ficha, original: documentos[arquivo] }
  document.querySelector('#editor-title').textContent = ficha ? 'Editar · ' + ficha.titulo : 'Editar · ' + arquivo
  markdown.value = ficha ? ficha.titulo + '\n\n' + ficha.texto : alteracao.original.replace(/^\uFEFF/, '')
  status.textContent = ficha ? 'A primeira linha é o título. O restante é a análise.' : ''
  editor.showModal()
}

function validarCatalogo(arquivo, before, after) {
  if (arquivo !== catalogo) return
  const estrutura = texto => lerFichas({ [catalogo]: texto }).map(f => f.id + ':' + f.src).join(',')
  if (estrutura(before) !== estrutura(after)) {
    throw new Error('Mantenha os IDs, as âncoras, os caminhos das imagens e a ordem das fichas.')
  }
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[data-abrir]')
  if (link?.closest('#lista') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    retorno = { id: link.dataset.abrir, scroll: window.scrollY }
  }
  const btn = event.target.closest('button')
  if (!btn) return
  if (btn.dataset.ficha) {
    const ficha = lerFichas().find(item => item.id === btn.dataset.ficha)
    abrirEditor(catalogo, ficha)
  }
  if (btn.dataset.ampliar) {
    const ficha = lerFichas().find(item => item.id === btn.dataset.ampliar)
    const imagem = ampliacao.querySelector('img')
    imagem.alt = ficha.titulo
    imagem.src = ficha.src
    ampliacao.querySelector('#ampliacao-titulo').textContent = ficha.titulo
    ampliacao.showModal()
  }
  if (btn.id === 'limpar') {
    pesquisa = ''
    filtro = 'todos'
    render()
    document.querySelector('#search').focus()
  }
  if (btn.dataset.arquivo) abrirEditor(btn.dataset.arquivo)
  if (['cancel', 'cancel-top'].includes(btn.id) && !save.disabled) editor.close()
})
editor.addEventListener('cancel', event => { if (save.disabled) event.preventDefault() })

content.addEventListener('error', event => {
  if (event.target.tagName !== 'IMG') return
  if (!event.target.nextElementSibling?.classList.contains('image-fallback')) return
  event.target.hidden = true
  event.target.nextElementSibling.hidden = false
  const figura = event.target.closest('figure')
  if (figura) for (const botao of figura.querySelectorAll('[data-ampliar]')) botao.disabled = true
}, true)

document.querySelector('#editor-form').addEventListener('submit', async event => {
  event.preventDefault()
  const { arquivo, ficha, original } = alteracao
  const texto = markdown.value.trim()
  save.disabled = true
  status.textContent = 'Salvando…'
  try {
    let novo = texto + '\n'
    if (ficha) {
      const [titulo, ...analise] = texto.split('\n')
      if (!titulo.trim() || !analise.join('\n').trim()) throw new Error('Preencha o título e a análise.')
      const secao = ['## ' + ficha.id + ' — ' + titulo.trim(), '[Imagem](../' + ficha.src + ')',
        analise.join('\n').trim(), ficha.metadata].filter(Boolean).join('\n\n')
      const restante = original.slice(ficha.fim)
      novo = original.slice(0, ficha.inicio) + secao + (restante ? '\n\n' + restante : '\n')
    }
    validarCatalogo(arquivo, original, novo)
    const response = await fetch('/api/documentos?nome=' + encodeURIComponent(arquivo), {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ before: original, text: novo }),
    })
    const result = await response.json()
    if (!response.ok) throw new Error(result.error)
    documentos[arquivo] = novo
    editor.close()
    render()
    if (ficha) document.querySelector('[data-ficha="' + ficha.id + '"]')?.focus({ preventScroll: true })
    aviso('Salvo em markdown/' + arquivo)
  } catch (error) {
    status.textContent = error.message || 'Falha no salvamento.'
  } finally {
    save.disabled = false
  }
})

window.addEventListener('hashchange', () => {
  render()
  posicionarPagina(location.hash.startsWith('#ficha-'))
})

function posicionarPagina(focarFicha = false) {
  const hash = location.hash
  const tema = document.getElementById(hash.slice(1))
  if (tema?.matches('.document, .catalogo-ficha')) {
    tema.focus({ preventScroll: true })
    tema.scrollIntoView()
    return
  }
  if ((!hash || hash === '#fichas') && retorno) {
    window.scrollTo(0, retorno.scroll)
    document.querySelector('[data-abrir="' + retorno.id + '"]')?.focus({ preventScroll: true })
    return
  }
  window.scrollTo(0, 0)
  if (focarFicha) content.querySelector('.ficha h2')?.focus({ preventScroll: true })
  if (hash === '#personagem' || hash === '#cavaleiro') {
    content.querySelector('.seletor-personagem [aria-current]')?.focus({ preventScroll: true })
  }
}

async function iniciar() {
  if (location.hostname === '127.0.0.1' && location.port === '4178') {
    try {
      const response = await fetch('/api/documentos')
      if (!response.ok) throw new Error('Documentação indisponível')
      const payload = await response.json()
      const atualizados = payload.documentos ?? payload
      if (Object.keys(copia).every(nome => typeof atualizados[nome] === 'string')) {
        documentos = atualizados
        if (payload.stylesheets) stylesheets = payload.stylesheets
        if (payload.stylesheetConceitos) stylesheetConceitos = payload.stylesheetConceitos
        conectado = true
      } else {
        aviso('Reinicie o servidor local para editar o catálogo.')
      }
    } catch { aviso('Não foi possível conectar ao editor. Mostrando a cópia de consulta.') }
  }
  render()
  posicionarPagina()
}
iniciar()
