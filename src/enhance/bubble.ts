/// <reference lib="dom" />

export function initBubble(): void {
  const card = document.getElementById('bubble-card')
  if (!card) return

  const foldAbout = document.getElementById('fold-about') as HTMLDetailsElement | null
  const openAbout = () => {
    if (foldAbout && !foldAbout.open) {
      foldAbout.open = true
    }
  }

  document.getElementById('nav-about')?.addEventListener('click', openAbout)
  document.getElementById('site-title')?.addEventListener('click', openAbout)

  if (location.hash === '#about') {
    openAbout()
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const finePointer = window.matchMedia('(pointer: fine)').matches
  if (reducedMotion || !finePointer) return

  const REST_X = 22
  const REST_Y = 14
  const REST_ALPHA = 0.68
  const HOVER_ALPHA = 1

  let currentX = REST_X
  let currentY = REST_Y
  let currentAlpha = REST_ALPHA

  let targetX = REST_X
  let targetY = REST_Y
  let targetAlpha = REST_ALPHA

  let rafId = 0

  const render = () => {
    rafId = 0
    const dx = targetX - currentX
    const dy = targetY - currentY
    const da = targetAlpha - currentAlpha

    if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05 && Math.abs(da) < 0.005) {
      currentX = targetX
      currentY = targetY
      currentAlpha = targetAlpha
      card.style.setProperty('--mx', `${currentX.toFixed(2)}%`)
      card.style.setProperty('--my', `${currentY.toFixed(2)}%`)
      card.style.setProperty('--glint-alpha', currentAlpha.toFixed(3))
      return
    }

    currentX += dx * 0.12
    currentY += dy * 0.12
    currentAlpha += da * 0.12

    card.style.setProperty('--mx', `${currentX.toFixed(2)}%`)
    card.style.setProperty('--my', `${currentY.toFixed(2)}%`)
    card.style.setProperty('--glint-alpha', currentAlpha.toFixed(3))

    rafId = window.requestAnimationFrame(render)
  }

  const schedule = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(render)
    }
  }

  const updatePointer = (event: PointerEvent) => {
    const rect = card.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    targetX = Math.max(0, Math.min(100, x))
    targetY = Math.max(0, Math.min(100, y))
    targetAlpha = HOVER_ALPHA
    schedule()
  }

  card.addEventListener('pointerenter', updatePointer)
  card.addEventListener('pointermove', updatePointer)
  card.addEventListener('pointerleave', () => {
    targetX = REST_X
    targetY = REST_Y
    targetAlpha = REST_ALPHA
    schedule()
  })
}
