const listeners = new Set()
let frame = 0

function onScroll() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    listeners.forEach((listener) => listener())
  })
}

export function observeViewportScroll(listener) {
  if (!listeners.size) window.addEventListener('scroll', onScroll, { capture: true, passive: true })
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size) return
    window.removeEventListener('scroll', onScroll, true)
    cancelAnimationFrame(frame)
    frame = 0
  }
}

