for (const link of document.querySelectorAll('a[data-pdf-preview]')) {
  const toggle = document.createElement('button')
  const preview = document.createElement('iframe')
  preview.title = decodeURIComponent(link.pathname.split('/').pop())
  preview.height = '600'
  preview.hidden = true
  toggle.textContent = 'Preview'
  toggle.setAttribute('aria-expanded', 'false')
  toggle.onclick = () => {
    if (!preview.src) preview.src = link.href
    preview.hidden = !preview.hidden
    toggle.setAttribute('aria-expanded', String(!preview.hidden))
  }
  link.after(toggle, preview)
}

for (const figure of document.querySelectorAll('.pdf-document[data-pages]')) {
  const pages = JSON.parse(figure.dataset.pages)
  const pager = figure.querySelector('.pdf-pager')
  const [previous, next] = pager.querySelectorAll('button')
  const page = figure.querySelector('.pdf-page')
  const image = page.querySelector('img')
  const open = figure.querySelector('.pdf-open')
  const url = new URL(page.href)
  let index = Number(url.hash.slice('#page='.length)) - 1

  function show(n) {
    if (n < 0 || n >= pages.length) return
    const focused = document.activeElement
    index = n
    image.src = pages[n]
    image.alt = 'Open ' + figure.getAttribute('aria-label') + ' PDF, page ' + (n + 1)
    url.hash = 'page=' + (n + 1)
    open.href = page.href = url.href
    pager.querySelector('span').textContent = (n + 1) + ' / ' + pages.length
    previous.disabled = n === 0
    next.disabled = n === pages.length - 1
    if (focused === previous && previous.disabled) next.focus({ preventScroll: true })
    if (focused === next && next.disabled) previous.focus({ preventScroll: true })
  }

  previous.onclick = () => show(index - 1)
  next.onclick = () => show(index + 1)
  pager.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(index - 1)
    if (event.key === 'ArrowRight') show(index + 1)
  }
  pager.hidden = false
}
