const section = document.querySelector('.comments[data-server]')
const retry = section.querySelector('button')
const { server, site, key } = section.dataset

function asset(tag, attributes) {
  let pending
  return () => pending ??= new Promise((resolve, reject) => {
    const element = Object.assign(document.createElement(tag), attributes)
    element.onload = resolve
    element.onerror = () => {
      element.remove()
      pending = null
      reject(new Error('Unable to load Artalk'))
    }
    document.head.append(element)
  })
}

const loadStyle = asset('link', {
  rel: 'stylesheet', href: server + '/dist/Artalk.css'
})
const loadScript = asset('script', {
  src: server + '/dist/Artalk.js'
})

let started = false

async function load() {
  if (started) return
  started = true
  retry.hidden = true
  section.setAttribute('aria-busy', 'true')
  try {
    await Promise.all([loadStyle(), loadScript()])
    await window.Artalk.init({
      el: '#artalk', site, server,
      pageKey: key || location.pathname, pageTitle: document.title,
      useBackendConf: true, vote: true, voteDown: true, uaBadge: true,
      listSort: true, imgUpload: true, preview: true
    })
  } catch (error) {
    console.warn(error)
    started = false
    retry.hidden = false
  } finally {
    section.removeAttribute('aria-busy')
  }
}

retry.addEventListener('click', load)
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect()
      load()
    }
  }, { rootMargin: '360px' })
  observer.observe(section)
} else {
  load()
}
