(() => {
  const links = [...document.querySelectorAll('.photo-row a')]
  const viewer = document.querySelector('#viewer')
  const [close, prev, next] = viewer.querySelectorAll('button')
  const photo = viewer.querySelector('img')
  let current, start
  function show(index) {
    current = (index + links.length) % links.length
    const original = links[current].querySelector('img')
    photo.src = original.src
    photo.alt = original.alt
    viewer.querySelector('p').textContent = original.alt
    if (!viewer.open) viewer.showModal()
  }
  links.forEach((link, i) => link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    show(i)
  })
  close.onclick = () => viewer.close()
  prev.onclick = () => show(current - 1)
  next.onclick = () => show(current + 1)
  viewer.onclick = e => { if (e.target === viewer) viewer.close() }
  viewer.onkeydown = e => {
    if (e.key === 'ArrowLeft') prev.click()
    if (e.key === 'ArrowRight') next.click()
  }
  photo.ontouchstart = e => { start = e.touches[0] }
  photo.ontouchend = e => {
    if (!start) return
    const end = e.changedTouches[0], dx = start.clientX - end.clientX
    if (Math.abs(dx) > Math.max(50, Math.abs(start.clientY - end.clientY))) show(current + Math.sign(dx))
    start = null
  }
})()
