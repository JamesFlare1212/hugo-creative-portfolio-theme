for (const tabs of document.querySelectorAll('.tabs')) {
  const list = tabs.querySelector('.tab-list')
  const buttons = [...list.children]
  const panels = buttons.map(button => document.getElementById(button.hash.slice(1)))
  list.setAttribute('role', 'tablist')
  buttons.forEach((button, index) => {
    const panel = panels[index]
    button.setAttribute('role', 'tab')
    button.setAttribute('aria-controls', panel.id)
    panel.setAttribute('role', 'tabpanel')
    panel.setAttribute('aria-labelledby', button.id)
    panel.tabIndex = 0
    button.addEventListener('click', event => {
      event.preventDefault()
      select(index)
    })
  })

  function select(current) {
    buttons.forEach((button, index) => {
      button.tabIndex = current === index ? 0 : -1
      button.setAttribute('aria-selected', current === index)
      panels[index].hidden = current !== index
    })
  }

  list.addEventListener('keydown', event => {
    const current = buttons.indexOf(event.target)
    const target = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: buttons.length - 1, ' ': current }[event.key]
    if (target === undefined) return
    event.preventDefault()
    const index = (target + buttons.length) % buttons.length
    select(index)
    buttons[index].focus()
  })
  select(Math.max(0, panels.findIndex(panel => panel.matches(':target'))))
}
