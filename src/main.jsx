import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
)

// Na de build staat de HTML er al: React maakt die alleen interactief.
// Tijdens het ontwikkelen is #root nog leeg, dan rendert React alles zelf.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}

// Extra laag: elementen met data-magnetic trekken een beetje naar je muis toe.
// Alleen met een echte muis en als je geen "minder beweging" hebt ingesteld.
const canUseMagnets = window.matchMedia(
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
).matches

if (canUseMagnets) {
  document.addEventListener('pointermove', (event) => {
    const magnet = event.target.closest?.('[data-magnetic]')
    if (!magnet) return

    const box = magnet.getBoundingClientRect()
    const offsetX = event.clientX - (box.left + box.width / 2)
    const offsetY = event.clientY - (box.top + box.height / 2)

    magnet.style.setProperty('--magnet-x', `${offsetX * 0.25}px`)
    magnet.style.setProperty('--magnet-y', `${offsetY * 0.35}px`)
  })

  // Als je muis het element verlaat, veert het terug.
  document.addEventListener('pointerout', (event) => {
    const magnet = event.target.closest?.('[data-magnetic]')
    if (!magnet || magnet.contains(event.relatedTarget)) return

    magnet.style.removeProperty('--magnet-x')
    magnet.style.removeProperty('--magnet-y')
  })
}
