import './Hero.css'

// Extra laag: de naam beweegt een paar pixels mee met je muis.
// Ik geef alleen een getal tussen -1 en 1 door, de CSS doet de rest.
function movePointer(event) {
  if (event.pointerType !== 'mouse') return

  const hero = event.currentTarget
  const box = hero.getBoundingClientRect()

  hero.style.setProperty('--pointer-x', ((event.clientX - box.left) / box.width) * 2 - 1)
  hero.style.setProperty('--pointer-y', ((event.clientY - box.top) / box.height) * 2 - 1)
}

export default function Hero() {
  return (
    <section className="hero" id="top" onPointerMove={movePointer}>
      <p>Front-end developer · Open to internships</p>

      <h1>
        <span>Jasin</span> <span>Ahmed</span>
        {/* Een getekende lijn onder mijn naam. Decoratief: zonder titel slaan schermlezers hem over. */}
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none">
          <path
            d="M8 70C160 40 320 104 500 78S820 30 930 60c40 11 58 30 40 46-22 19-60-4-48-40 9-28 46-48 70-52"
            pathLength="1"
          />
        </svg>
      </h1>

      <p>
        I build websites with HTML, CSS, JavaScript and SvelteKit.
        I’m currently learning React and looking for a front-end
        internship where I can work with a team and learn new things.
      </p>

      <a href="/contact" data-magnetic>Send me a message</a>
    </section>
  )
}
