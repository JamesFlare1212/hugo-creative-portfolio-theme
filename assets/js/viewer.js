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
  if (value) canvas.focus({ preventScroll: true })
  canvas.scrollTo((canvas.scrollWidth - canvas.clientWidth) / 2, (canvas.scrollHeight - canvas.clientHeight) / 2)
}

function show(i) {
  index = (i + links.length) % links.length
  const current = links[index]
  image.src = current.href
  image.alt = current.querySelector('img').alt
  const figure = current.closest('figure')
  dialog.querySelector('.caption').textContent = figure ? figure.querySelector('figcaption')?.textContent.trim() || '' : image.alt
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

let start
canvas.addEventListener('touchstart', event => {
  start = event.touches.length === 1 && !canvas.classList.contains('zoomed') ? event.touches[0] : null
}, { passive: true })
canvas.addEventListener('touchmove', event => {
  if (!start || !event.cancelable) return
  const dx = event.touches[0].clientX - start.clientX
  const dy = event.touches[0].clientY - start.clientY
  if (Math.abs(dx) > Math.abs(dy)) event.preventDefault()
}, { passive: false })
canvas.addEventListener('touchend', event => {
  if (!start) return
  const dx = event.changedTouches[0].clientX - start.clientX
  const dy = event.changedTouches[0].clientY - start.clientY
  start = null
  if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return
  if (event.cancelable) event.preventDefault()
  show(index + (dx < 0 ? 1 : -1))
})
