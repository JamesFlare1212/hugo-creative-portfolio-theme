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
