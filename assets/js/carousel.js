for (const carousel of document.querySelectorAll('.carousel')) {
  const strip = carousel.querySelector('.slides')
  const controls = carousel.querySelector('.slide-controls')
  const [previous, next] = controls.querySelectorAll('button')
  const count = controls.querySelector('span')
  const slides = [...strip.querySelectorAll(':scope > .work-figure')]
  let last
  function index() {
    return Math.round(Math.abs(strip.scrollLeft) / strip.clientWidth) || 0
  }
  function update() {
    const current = index()
    if (last === current) return
    last = current
    count.textContent = (current + 1) + ' / ' + slides.length
    previous.setAttribute('aria-disabled', current === 0)
    next.setAttribute('aria-disabled', current === slides.length - 1)
  }
  function show(n) {
    if (n < 0 || n >= slides.length) return
    const rtl = getComputedStyle(strip).direction === 'rtl'
    if (document.activeElement.matches('.slides a')) slides[n].querySelector('a').focus({ preventScroll: true })
    strip.scrollTo({ left: (rtl ? -1 : 1) * n * strip.clientWidth })
  }
  strip.addEventListener('scroll', update, { passive: true })
  previous.onclick = () => show(index() - 1)
  next.onclick = () => show(index() + 1)
  carousel.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    show(index() + (event.key === 'ArrowLeft' ? -1 : 1))
  })
  controls.hidden = false
  update()
}
