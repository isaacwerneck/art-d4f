'use strict'

const copia = window.relatorioInicial.documentos
const catalogo = 'fichas.md'
const guia = 'tecnicas-para-estudo.md'
const referencias = 'referencias-pinterest.md'
const tecnologias = 'tecnologias.md'
const jogabilidade = 'jogabilidade.md'
const abasJogo = {
  jogo: 'jogo.md',
  historia: 'historia.md',
  personagem: 'personagem.md',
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
const abasDocumentais = { jogabilidade, tecnicas: guia, referencias, tecnologias, ...abasJogo }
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
let alteracao
let pesquisa = ''
let filtro = 'todos'
let avisoTimeout
let conectado = false
let retorno
let encerrarVisorMago
const selecaoMago = { modelo: 0, acao: 'walk', direcao: 'down', arma: 'sword', pausado: null }

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
})[char])

function hrefSeguro(value) {
  const link = value.trim().replace(/^<|>$/g, '')
  if (/^https?:\/\//i.test(link)) return escape(link)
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

function inline(texto) {
  const tokens = /\[([^\]]+)\]\((<[^>]+>|[^)\s]+)\)|\*\*([^*]+)\*\*|\x60([^\x60]+)\x60/g
  let html = ''
  let inicio = 0
  for (const match of texto.matchAll(tokens)) {
    html += escape(texto.slice(inicio, match.index))
    if (match[1]) {
      const href = hrefSeguro(match[2])
      html += href ? '<a href="' + href + '">' + escape(match[1]) + '</a>' : escape(match[1])
    } else if (match[3]) html += '<strong>' + escape(match[3]) + '</strong>'
    else html += '<code>' + escape(match[4]) + '</code>'
    inicio = match.index + match[0].length
  }
  return html + escape(texto.slice(inicio))
}

function renderMarkdown(texto) {
  const blocos = []
  const linhas = texto.trim().split(/\r?\n/)
  let i = 0
  while (i < linhas.length) {
    const linha = linhas[i].trim()
    const heading = linha.match(/^#{1,6}\s+(.+)/)
    if (!linha) { i++; continue }
    if (heading) {
      const nivel = Math.min(heading[0].indexOf(' ') + 1, 6)
      blocos.push('<h' + nivel + '>' + inline(heading[1]) + '</h' + nivel + '>')
      i++
      continue
    }
    if (linha.startsWith('|') && /^\s*\|\s*:?---/.test(linhas[i+1] || '')) {
      const cells = (row, tag) => '<tr>' + row.trim().slice(1).replace(/\|$/, '').split('|').map(cell =>
        '<' + tag + '>' + inline(cell.trim()) + '</' + tag + '>').join('') + '</tr>'
      let table = '<div class="table-wrap"><table><thead>' + cells(linha,'th') + '</thead><tbody>'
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

function lerFichas(arquivos = documentos) {
  const secoes = /^<a name="ficha-(\d{3})"><\/a>\r?\n\r?\n## \1 [—–-] ([^\r\n]+)\r?\n\r?\n\[Imagem\]\(\.\.\/(imagens\/\1\.(?:jpg|png|gif|webp))\)\r?\n([\s\S]*?)(?=^<a name="ficha-\d{3}"><\/a>|(?![\s\S]))/gm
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
    '<div class="mago-palco"><canvas width="48" height="64" role="img" aria-label="Sprite do Mago"></canvas></div>' +
    '<div class="mago-direcoes" aria-label="Direção do sprite">' +
    '<button type="button" data-girar="-1" aria-label="Girar à esquerda">←</button>' +
    '<span id="mago-direcao" aria-live="polite"></span>' +
    '<button type="button" data-girar="1" aria-label="Girar à direita">→</button></div>' +
    '<label>Animação <select id="mago-acao"></select></label>' +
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
  const nomes = { idle:'Idle', walk:'Andando', run:'Correndo', attack:'Atacando', hurt:'Tomando dano' }
  const nomesDirecao = { down:'Frente', left:'Esquerda', up:'Costas', right:'Direita', default:'Frente' }
  const nomesArmas = { sword:'Espada', bow:'Arco', fireball:'Bola de fogo', ice:'Gelo', lightning:'Raio', poison:'Veneno',
    boomerang:'Bumerangue', shuriken:'Shuriken', holy:'Sagrado', lunar:'Fio lunar', bell:'Sino', mortar:'Morteiro',
    wisp:'Wisp', fan:'Leque de facas', rail:'Rail', blood:'Sangue' }
  const opcoes = (elemento, itens) => {
    elemento.replaceChildren(...itens.map(([valor, legenda]) => new Option(legenda, valor)))
  }
  opcoes(modelo, modelos.map(({ nome }, i) => {
    const legenda = nome.replace('arcane-adventurer-walk-candidate-', 'Adventurer · ')
      .replace('tattermage-locomotion-candidate-', 'Locomoção · ')
      .replace('tattermage-walk-candidate-', 'Caminhada · ')
      .replace('tattermage-reference-', 'Referência · ')
    return [i, i ? legenda : 'No jogo · ' + (nome.match(/v\d+$/)?.[0] ?? legenda)]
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
      img.onerror = () => { if (canvas.isConnected) {
        erroImagem = true
        nota.textContent = 'Não foi possível carregar a folha do sprite.'
      } }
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
    const px = 24 - Math.round(pivot.x * drawSize.width / cell.width)
    const py = 47 - Math.round(pivot.y * drawSize.height / cell.height)
    const faseEfeito = Math.floor(tick % 60)
    const equipada = escolha.acao === 'attack' ? armas[escolha.arma] : null
    const pose = equipada?.poses[escolha.direcao]?.[Math.min(faseEfeito, 18)]
    const desenharArma = () => {
      const atlas = figura(equipamento)
      if (!atlas || !pose) return
      const [ax, ay, rotacao, , flash] = pose
      const { x, y, width, height } = equipada.frame
      ctx.save()
      ctx.translate(24 + ax, 42 + ay)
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
    const acoes = Object.keys(fonte.states)
    if (fonte.states.walk) acoes.push('run')
    if (escolha.modelo === 0) acoes.push('attack', 'hurt')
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
    const detalhes = { run:'Prévia em velocidade maior com os quadros da caminhada.',
      attack:'Pose da arma e sprite em repouso.', hurt:'Flash de dano sobre o sprite em repouso.' }
    const detalhe = detalhes[escolha.acao] ?? (escolha.modelo === 0 ? 'Atlas registrado no jogo · candidato.' : 'Sprite de arquivo.')
    nota.textContent = erroImagem ? 'Não foi possível carregar a folha do sprite.' : detalhe
    canvas.setAttribute('aria-label', 'Mago · ' + (nomes[escolha.acao] ?? escolha.acao) + ' · ' + direcao.textContent)
    inicio = undefined
    tempo = 0
    desenhar(tempo)
  }

  acao.addEventListener('change', () => { escolha.acao = acao.value; atualizar() })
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
    jogabilidade: renderRecursos,
    referencias: texto => renderColecao(texto, fichas),
    tecnicas: renderMarkdown,
    tecnologias: renderRecursos,
  }[aba] ?? renderMarkdown
  const temVisor = aba === 'personagem' && window.relatorioInicial.mago
  const abertura = '<section class="document documento-abertura">' +
    cabecalhoDocumento(arquivo, titulo) + renderMarkdown(introducao) + '</section>'
  const corpoDocumento = secoes.map(({ nome, id, texto }) => '<section class="document documento-tema" id="' + id +
      '" tabindex="-1"><h2>' + escape(nome) + '</h2>' +
      renderTema(texto) + '</section>').join('') +
    (emTecnicas ? renderDocumento('diagnostico-build-local.md', 'diagnostico') : '')
  const artigo = temVisor
    ? '<article class="mago-ficha">' + abertura + visorMago() + '<div>' + corpoDocumento + '</div></article>'
    : '<article>' + abertura + corpoDocumento + '</article>'
  content.innerHTML = '<div class="documentos-layout"><nav class="documentos-indice" aria-label="Tópicos da aba">' +
    '<h2>Nesta aba</h2>' + atalhos.map(({ nome, id }) =>
      '<a href="#' + id + '"' + (id === hash ? ' aria-current="location"' : '') + '>' + escape(nome) + '</a>').join('') +
    '</nav>' + artigo + '</div>'
  if (temVisor) encerrarVisorMago = iniciarVisorMago()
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
  for (const link of document.querySelectorAll('[data-tab]')) {
    if (link.dataset.tab === tab) link.setAttribute('aria-current', 'page')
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
      method:'PUT', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ before:original, text:novo }),
    })
    const result = await response.json()
    if (!response.ok) throw new Error(result.error)
    documentos[arquivo] = novo
    editor.close()
    render()
    if (ficha) document.querySelector('[data-ficha="' + ficha.id + '"]')?.focus({preventScroll:true})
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
  if (tema?.matches('.document')) {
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
}

async function iniciar() {
  if (location.hostname === '127.0.0.1' && location.port === '4178') {
    try {
      const response = await fetch('/api/documentos')
      if (!response.ok) throw new Error('Documentação indisponível')
      const atualizados = await response.json()
      if (Object.keys(copia).every(nome => typeof atualizados[nome] === 'string')) {
        documentos = atualizados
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
