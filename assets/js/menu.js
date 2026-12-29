const toggle = document.querySelector('.menu-toggle')
const setOpen = open => toggle.setAttribute('aria-expanded', String(open))

toggle.addEventListener('click', () => setOpen(toggle.ariaExpanded !== 'true'))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.ariaExpanded === 'true' && !document.querySelector('dialog[open]')) {
    setOpen(false)
    toggle.focus()
  }
})
