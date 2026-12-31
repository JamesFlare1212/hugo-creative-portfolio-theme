const list = document.querySelector('.portfolio')

list.addEventListener('click', event => {
  const link = event.target.closest('.project > a')
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  history.replaceState({ ...history.state, project: link.href }, '')
})

window.addEventListener('pageshow', event => {
  if (!event.persisted && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') return
  const project = history.state?.project
  if (!project) return
  const link = Array.from(list.querySelectorAll('.project > a')).find(a => a.href === project)
  if (!link) return
  requestAnimationFrame(() => {
    link.focus({ preventScroll: true })
    const rect = link.getBoundingClientRect()
    if (rect.bottom <= 0 || rect.top >= innerHeight) link.scrollIntoView({ block: 'nearest' })
  })
})
