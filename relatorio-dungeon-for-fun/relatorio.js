'use strict'

const { imagens, documentos: copia } = window.relatorioInicial
const local = location.protocol !== 'file:'
const lotes = ['pins-001-040.md', 'pins-041-080.md', 'pins-081-120.md', 'pins-121-153.md']
const content = document.querySelector('#content')
const editor = document.querySelector('#editor')
const markdown = document.querySelector('#markdown')
const save = document.querySelector('#save')
const status = document.querySelector('#save-status')
const notification = document.querySelector('#notification')
let documentos = { ...copia }
let tab = ''
let alteracao
let pesquisa = ''
let filtro = 'todos'
let avisoTimeout
let conectado = false

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
})[char])

function hrefSeguro(value) {
  const link = value.trim().replace(/^<|>$/g, '')
  if (/^https?:\/\//i.test(link)) return escape(link)
  const pin = link.match(/^pins-\d{3}-\d{3}\.md#(\d{3})/)
  if (pin) return '#ficha-' + pin[1]
  if (lotes.includes(link)) return '#ficha-' + link.slice(5, 8)
  if (['README.md', 'referencias-pinterest.md'].includes(link)) return '#referencias'
  if (['tecnicas-para-estudo.md', 'diagnostico-build-local.md'].includes(link)) return '#tecnicas'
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
    if (heading) { blocos.push('<h3>' + inline(heading[1]) + '</h3>'); i++; continue }
    if (linha.startsWith('|') && /^\s*\|\s*:?---/.test(linhas[i+1] || '')) {
      const cells = (row, tag) => '<tr>' + row.trim().slice(1).replace(/\|$/, '').split('|').map(cell =>
        '<' + tag + '>' + inline(cell.trim()) + '</' + tag + '>').join('') + '</tr>'
      let table = '<div class="table-wrap"><table><thead>' + cells(linha,'th') + '</thead><tbody>'
      i += 2
      while (i < linhas.length && linhas[i].trim().startsWith('|')) table += cells(linhas[i++], 'td')
      blocos.push(table + '</tbody></table></div>')
      continue
    }
    if (/^[-*]\s/.test(linha)) {
      const items = []
      while (i < linhas.length && /^[-*]\s/.test(linhas[i].trim())) {
        items.push('<li>' + inline(linhas[i++].trim().slice(2)) + '</li>')
      }
      blocos.push('<ul>' + items.join('') + '</ul>')
      continue
    }
    blocos.push('<p>' + inline(linha) + '</p>')
    i++
  }
  return blocos.join('')
}

function lerFichas(arquivos = documentos) {
  return lotes.flatMap(arquivo => {
    const texto = arquivos[arquivo]
    return [...texto.matchAll(/^## (\d{3})\s+[—–-]\s+([^\r\n]+)\r?\n([\s\S]*?)(?=^## \d{3}\s+[—–-]\s+|(?![\s\S]))/gm)].map(match => {
      const conteudo = match[3]
      const rodape = conteudo.search(/^pinterest_[^\r\n]+\[Pin\]/m)
      const analise = (rodape === -1 ? conteudo : conteudo.slice(0, rodape)).trim()
      const metadata = rodape === -1 ? '' : conteudo.slice(rodape).trim()
      const selecao = Number(analise.match(/\*\*Seleção (\d{2}) ·/)?.[1]) || imagens[match[1]]?.selecao
      return {
        id: match[1], titulo: match[2], arquivo, selecao,
        texto: analise, metadata, inicio: match.index, fim: match.index + match[0].length,
      }
    })
  })
}

function aviso(mensagem) {
  notification.textContent = mensagem
  notification.hidden = false
  clearTimeout(avisoTimeout)
  avisoTimeout = setTimeout(() => { notification.hidden = true }, 3500)
}

function artigo(ficha) {
  const imagem = imagens[ficha.id]
  const numero = ficha.selecao ? 'Imagem ' + String(ficha.selecao).padStart(2, '0') : 'Ficha ' + ficha.id
  const visual = imagem ? '<figure><a href="' + imagem.src + '" target="_blank" rel="noopener"><img loading="lazy" src="' +
    imagem.src + '" alt="' + escape(ficha.titulo) + '"></a><small>' + escape(numero) +
    (ficha.selecao ? ' · ficha ' + ficha.id : '') + '</small></figure>' : ''
  return '<article class="ficha" id="ficha-' + ficha.id + '">' + visual +
    '<div><div class="card-head"><h2>' + escape(ficha.titulo) + '</h2><button data-ficha="' + ficha.id +
    '">Editar ficha</button></div>' + renderMarkdown(ficha.texto) +
    '<div class="pin-link">' + (ficha.metadata ? inline(ficha.metadata.slice(ficha.metadata.indexOf('[Pin]'))) : '') +
    '</div></div></article>'
}

const normalize = texto => texto.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')

function renderLista() {
  const query = normalize(pesquisa.trim())
  const fichas = lerFichas().filter(f => {
    const termos = normalize([f.id, f.titulo, f.texto, f.selecao, String(f.selecao || '').padStart(2, '0')].join(' '))
    return (filtro !== 'selecao' || f.selecao) && query.split(/\s+/).every(term => termos.includes(term))
  }).sort((a, b) => (a.selecao || 999) - (b.selecao || 999) || a.id.localeCompare(b.id))
  document.querySelector('#count').textContent = fichas.length + (fichas.length === 1 ? ' ficha' : ' fichas')
  document.querySelector('#lista').innerHTML = fichas.map(artigo).join('') ||
    '<p class="muted">Nenhuma ficha corresponde à busca.</p>'
}

function render() {
  const hash = location.hash.slice(1)
  tab = ['tecnicas', 'referencias'].includes(hash) ? hash : 'fichas'
  for (const link of document.querySelectorAll('[data-tab]')) {
    if (link.dataset.tab === tab) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
  const notice = conectado ? '' : '<p class="notice">Modo de consulta. Execute <strong>abrir-relatorio.cmd</strong> para editar e salvar os Markdown.</p>'
  if (tab === 'fichas') {
    content.innerHTML = notice + '<div class="toolbar"><input type="search" id="search" aria-label="Buscar fichas" placeholder="Buscar por número, título ou análise">' +
      '<select id="filter" aria-label="Filtrar fichas"><option value="todos">Todas as fichas</option><option value="selecao">Seleção 01–57</option></select>' +
      '<select id="arquivo" aria-label="Lote Markdown"><option value="">Editar um lote Markdown</option>' +
      lotes.map(lote => '<option>' + lote + '</option>').join('') + '</select></div><p class="muted" id="count" aria-live="polite"></p><div id="lista"></div>'
    const search = document.querySelector('#search')
    search.value = pesquisa
    const filter = document.querySelector('#filter')
    filter.value = filtro
    search.addEventListener('input', () => { pesquisa = search.value; renderLista() })
    filter.addEventListener('change', () => { filtro = filter.value; renderLista() })
    document.querySelector('#arquivo').addEventListener('change', event => {
      if (event.target.value) abrirEditor(event.target.value)
      event.target.value = ''
    })
    renderLista()
    if (/^ficha-\d{3}$/.test(hash)) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView())
    return
  }
  const nomes = tab === 'tecnicas'
    ? [['tecnicas-para-estudo.md', 'Guia de técnicas'], ['diagnostico-build-local.md', 'Diagnóstico da build']]
    : [['README.md', 'Visão geral'], ['referencias-pinterest.md', 'Caderno de referências']]
  content.innerHTML = notice + nomes.map(([nome, titulo]) =>
    '<section class="document"><div class="card-head"><h2>' + titulo + '</h2><button data-arquivo="' + nome +
    '">Editar</button></div>' + renderMarkdown(documentos[nome].replace(/^\uFEFF?# .+\r?\n/, '')) + '</section>').join('')
}

function abrirEditor(arquivo, ficha) {
  if (!conectado) { aviso('Abra o relatório pelo arquivo abrir-relatorio.cmd para editar.'); return }
  alteracao = { arquivo, ficha, original: documentos[arquivo] }
  document.querySelector('#editor-title').textContent = ficha ? 'Editar · ' + ficha.titulo : 'Editar · ' + arquivo
  markdown.value = ficha ? ficha.titulo + '\n\n' + ficha.texto : alteracao.original.replace(/^\uFEFF/, '')
  status.textContent = ficha ? 'A primeira linha é o título. O restante é a análise.' : ''
  editor.showModal()
}

function validarLote(arquivo, before, after) {
  if (!lotes.includes(arquivo)) return
  const ids = texto => lerFichas({ ...documentos, [arquivo]: texto })
    .filter(f => f.arquivo === arquivo).map(f => f.id).join(',')
  if (ids(before) !== ids(after)) throw new Error('Mantenha os títulos numerados das fichas e a ordem deles neste lote.')
}

document.addEventListener('click', event => {
  const btn = event.target.closest('button')
  if (!btn) return
  if (btn.dataset.ficha) {
    const ficha = lerFichas().find(item => item.id === btn.dataset.ficha)
    abrirEditor(ficha.arquivo, ficha)
  }
  if (btn.dataset.arquivo) abrirEditor(btn.dataset.arquivo)
  if (['cancel', 'cancel-top'].includes(btn.id) && !save.disabled) editor.close()
})
editor.addEventListener('cancel', event => { if (save.disabled) event.preventDefault() })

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
      novo = original.slice(0, ficha.inicio) + '## ' + ficha.id + ' — ' + titulo.trim() + '\n\n' +
        analise.join('\n').trim() + '\n\n' + (ficha.metadata ? ficha.metadata + '\n\n' : '') +
        original.slice(ficha.fim)
    }
    validarLote(arquivo, original, novo)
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
  if (location.hash.startsWith('#ficha-')) { pesquisa = ''; filtro = 'todos' }
  render()
  if (!location.hash.startsWith('#ficha-')) window.scrollTo(0,0)
})

async function iniciar() {
  if (local) {
    try {
      const response = await fetch('/api/documentos')
      if (!response.ok) throw new Error('Relatório indisponível')
      documentos = await response.json()
      conectado = true
    } catch { aviso('Não foi possível conectar ao editor. Mostrando a cópia de consulta.') }
  }
  render()
}
iniciar()
