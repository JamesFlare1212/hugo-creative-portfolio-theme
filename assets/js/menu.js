const toggle = document.querySelector('.menu-toggle')
const drawer = document.querySelector('.drawer')
const navigation = document.getElementById('navigation')
const setOpen = open => toggle.setAttribute('aria-expanded', String(open))

if (drawer && drawer.showModal) {
  toggle.onclick = () => {
    drawer.append(navigation)
    drawer.showModal()
    setOpen(true)
  }
  drawer.querySelector('button').onclick = () => drawer.close()
  drawer.addEventListener('click', event => {
    if (event.target === drawer || event.target.closest('a')) drawer.close()
  })
  drawer.addEventListener('close', () => {
    drawer.after(navigation)
    setOpen(false)
    toggle.focus({ preventScroll: true })
  })
  matchMedia('(min-width: 768px)').addEventListener('change', event => {
    if (event.matches) drawer.close()
  })
} else {
  toggle.addEventListener('click', () => setOpen(toggle.ariaExpanded !== 'true'))
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.ariaExpanded === 'true' && !document.querySelector('dialog[open]')) {
      setOpen(false)
      toggle.focus()
    }
  })
}
