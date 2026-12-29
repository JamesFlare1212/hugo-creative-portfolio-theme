const dialog = document.querySelector('.viewer')
if (dialog.showModal) {
  document.addEventListener('click', async event => {
    const link = event.target.closest('a[data-lightbox]')
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    try {
      const viewer = await import(dialog.dataset.module)
      viewer.open(link)
    } catch {
      location.assign(link.href)
    }
  })
}
