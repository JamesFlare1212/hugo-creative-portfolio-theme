const grid = document.currentScript.parentElement
const cards = []

function arrange() {
  const style = getComputedStyle(grid)
  const columns = Number(style.getPropertyValue('--columns'))
  if (columns < 2) {
    grid.classList.remove('stacked')
    grid.style.removeProperty('height')
    return
  }

  const gap = parseFloat(style.gap)
  const heights = Array(columns).fill(0)
  const sizes = cards.map(card => card.getBoundingClientRect().height)
  grid.classList.add('stacked')
  cards.forEach((card, index) => {
    const top = Math.min(...heights)
    const column = heights.indexOf(top)
    card.style.setProperty('--column', column)
    card.style.setProperty('--top', top + 'px')
    heights[column] += sizes[index] + gap
  })
  grid.style.height = Math.max(0, Math.max(...heights) - gap) + 'px'
}

if ('ResizeObserver' in window) {
  const resize = new ResizeObserver(arrange)
  const collect = new MutationObserver(records => {
    const previous = cards.length
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1 || !node.classList.contains('project')) continue
        cards.push(node)
        resize.observe(node)
      }
    }
    if (cards.length !== previous) arrange()
  })
  collect.observe(grid, { childList: true })
  document.addEventListener('DOMContentLoaded', () => collect.disconnect(), { once: true })
}
