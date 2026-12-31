const nav = document.querySelector('#doc-nav')
const toggle = document.querySelector('.nav-switch')
const search = document.querySelector('#search')
const field = search.querySelector('input')
const results = search.querySelector('.matches')
const entries = [...nav.querySelectorAll('a')]

function menu(open) {
  toggle.setAttribute('aria-expanded', open)
  nav.classList.toggle('show', open)
  document.querySelector('main').inert = open
}

matchMedia('(width < 820px)').addEventListener('change', () => menu(false))
toggle.onclick = () => menu(!nav.classList.contains('show'))
document.addEventListener('click', event => {
  if (nav.classList.contains('show') && !toggle.contains(event.target) && !nav.contains(event.target)) menu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('show')) {
    menu(false)
    toggle.focus()
  }
  if (search.open || event.target.matches('input,textarea,select')) return
  if (event.key === '/' || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k')) {
    event.preventDefault()
    openSearch()
  }
})

function filter() {
  const terms = field.value.toLowerCase().trim().split(/\s+/)
  const found = entries.filter(link => {
    const text = (link.textContent + ' ' + link.dataset.keywords).toLowerCase()
    return terms.every(term => text.includes(term))
  })
  results.replaceChildren(...found.map(link => link.cloneNode(true)))
  search.querySelector('p').hidden = found.length > 0
}

function openSearch() {
  menu(false)
  field.value = ''
  filter()
  search.showModal()
  field.focus()
}

document.querySelector('.find').onclick = openSearch
field.oninput = filter
search.addEventListener('click', event => {
  if (event.target === search) search.close()
})
search.addEventListener('keydown', event => {
  if (event.key === 'Enter' && event.target === field) {
    event.preventDefault()
    results.firstElementChild?.click()
  }
  if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return
  event.preventDefault()
  const links = [field, ...results.children]
  const next = links.indexOf(document.activeElement) + (event.key === 'ArrowDown' ? 1 : -1)
  links[(next + links.length) % links.length].focus()
})

for (const button of document.querySelectorAll('.copy')) {
  let timer
  button.onclick = async () => {
    const code = button.closest('.source, .code-box').querySelector('code')
    const status = button.querySelector('span')
    try {
      await navigator.clipboard.writeText(code.textContent)
      status.textContent = 'Copied'
    } catch {
      const details = code.closest('details')
      if (details) details.open = true
      window.getSelection().selectAllChildren(code)
      status.textContent = 'Selected'
    }
    clearTimeout(timer)
    timer = setTimeout(() => status.textContent = 'Copy', 1800)
  }
}

const demo = document.querySelector('.playground')
if (demo) {
  const frame = demo.querySelector('iframe')
  const stage = demo.querySelector('.stage')
  const launch = demo.querySelector('.launch')
  const snippet = document.querySelector('.code-box code')
  const selected = name => demo.querySelector('input[name="' + name + '"]:checked').value
  const params = new URLSearchParams(location.search)
  for (const name of ['layout', 'palette', 'device']) {
    const initial = name === 'device' ? document.documentElement.dataset.device : params.get(name)
    for (const input of demo.querySelectorAll('input[name="' + name + '"]')) {
      if (input.value === initial) input.checked = true
    }
  }

  function resize() {
    document.documentElement.dataset.device = selected('device')
    const width = selected('device') === 'desktop' ? 1160 : 390
    const scale = Math.min(1, stage.clientWidth / width)
    frame.width = width
    frame.height = Math.round(stage.clientHeight / scale)
    frame.style.transform = 'scale(' + scale + ')'
    frame.style.left = (stage.clientWidth - width * scale) / 2 + 'px'
  }

  function paint() {
    if (!frame.contentDocument) return
    frame.contentDocument.documentElement.dataset.style = selected('palette')
    const path = frame.contentWindow.location.pathname
    if (path.startsWith(demo.dataset.preview)) launch.href = path + '?style=' + selected('palette')
  }

  function update() {
    const layout = selected('layout')
    const palette = selected('palette')
    const dir = demo.dataset.preview + layout + '/'
    const current = frame.getAttribute('src')
    if (!current.startsWith(dir)) {
      const page = frame.contentDocument?.location.pathname || ''
      const suffix = page.startsWith(demo.dataset.preview) ? page.slice(demo.dataset.preview.length).split('/').slice(1).join('/') : ''
      frame.src = dir + suffix
    }
    demo.querySelector('output').textContent = palette[0].toUpperCase() + palette.slice(1)
    snippet.textContent = '[params]\n  layoutStyle = "' + layout + '"\n  style = "' + palette + '"'
    paint()
    resize()
  }

  demo.addEventListener('change', () => {
    update()
    for (const name of ['layout', 'palette', 'device']) params.set(name, selected(name))
    history.replaceState(null, '', '?' + params + location.hash)
  })
  frame.addEventListener('load', paint)
  new ResizeObserver(resize).observe(stage)
  update()
}

const options = document.querySelector('.gallery-options')
if (options) {
  const example = options.closest('.example')
  const gallery = example.querySelector('.gallery')
  const code = example.querySelector('.source code')
  const { columns, mobile, crop } = options.elements
  columns.value = gallery.dataset.columns
  mobile.value = gallery.style.getPropertyValue('--gallery-mobile')
  crop.value = gallery.style.getPropertyValue('--gallery-ratio').replace('/', ':') || 'Natural'

  options.addEventListener('change', () => {
    const natural = crop.value === 'Natural'
    gallery.dataset.columns = columns.value
    gallery.dataset.layout = natural ? 'natural' : 'grid'
    gallery.style.setProperty('--gallery-columns', columns.value)
    gallery.style.setProperty('--gallery-mobile', mobile.value)
    gallery.style.setProperty('--gallery-ratio', natural ? '' : crop.value.replace(':', '/'))
    const layout = natural ? 'layout="natural"' : 'ratio="' + crop.value + '"'
    const args = 'columns=' + columns.value + ' mobile=' + mobile.value + ' ' + layout
    code.textContent = code.textContent.replace(/gallery [^>]+>/, 'gallery ' + args + ' >')
  })
}
