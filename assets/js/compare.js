for (const compare of document.querySelectorAll('.compare')) {
  const slider = compare.querySelector('input')
  const [before, after] = compare.querySelectorAll('figcaption')
  function update() {
    compare.style.setProperty('--split', slider.value + '%')
    slider.setAttribute('aria-valuetext', slider.value + '% ' + before.textContent + ', ' + (100 - slider.value) + '% ' + after.textContent)
  }
  slider.addEventListener('input', update)
  slider.hidden = false
  update()
}
