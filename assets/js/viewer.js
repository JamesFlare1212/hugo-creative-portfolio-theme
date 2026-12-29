const dialog = document.querySelector('.viewer')
const canvas = dialog.querySelector('.canvas')
const image = canvas.querySelector('img')
const zoom = dialog.querySelector('[data-zoom]')
const links = Array.from(document.querySelectorAll('a[data-lightbox]'))
let index
let trigger

function setZoom(value) {
  canvas.classList.toggle('zoomed', value)
  zoom.setAttribute('aria-pressed', String(value))
  canvas.scrollTo((canvas.scrollWidth - canvas.clientWidth) / 2, (canvas.scrollHeight - canvas.clientHeight) / 2)
}

function show(i) {
  index = (i + links.length) % links.length
  const current = links[index]
  image.src = current.href
  image.alt = current.querySelector('img').alt
  dialog.querySelector('.caption').textContent = current.parentElement.querySelector('figcaption')?.textContent.trim() || ''
  dialog.querySelector('.position').textContent = (index + 1) + ' / ' + links.length
  dialog.querySelector('.original').href = current.href
  setZoom(false)
}

export function open(link) {
  trigger = link
  dialog.showModal()
  show(links.indexOf(link))
}

dialog.querySelector('[data-close]').onclick = () => dialog.close()
dialog.querySelector('[data-prev]').onclick = () => show(index - 1)
dialog.querySelector('[data-next]').onclick = () => show(index + 1)
zoom.onclick = image.onclick = () => setZoom(!canvas.classList.contains('zoomed'))
dialog.onkeydown = event => {
  if (canvas.classList.contains('zoomed')) return
  if (event.key === 'ArrowRight') show(index + 1)
  if (event.key === 'ArrowLeft') show(index - 1)
}
dialog.onclose = () => {
  image.removeAttribute('src')
  trigger.focus({ preventScroll: true })
}
