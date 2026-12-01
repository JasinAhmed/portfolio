import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <p>Front-end developer · Open to internships</p>

      <h1>
        Jasin Ahmed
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

      <a href="/contact">Send me a message</a>
    </section>
  )
}
