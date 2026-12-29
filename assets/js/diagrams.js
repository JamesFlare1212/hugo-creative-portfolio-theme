import { mount } from '../lib/pele/pele.js'

document.querySelectorAll('[data-pele]').forEach((figure, index) => {
  const source = figure.querySelector('pre')
  const output = document.createElement('div')
  figure.prepend(output)
  function fallback(error) {
    console.warn('Pele could not render the diagram', error)
    output.hidden = true
    source.hidden = false
  }
  try {
    mount(output, source.textContent, {
      idPrefix: 'diagram-' + index + '-',
      autoDirection: true,
      onRender() {
        output.hidden = false
        source.hidden = true
      },
      onError: fallback
    })
  } catch (error) {
    fallback(error)
  }
})
