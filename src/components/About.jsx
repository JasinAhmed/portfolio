import { principles } from '../data'
import './About.css'

export default function About() {
  return (
    <section className="about" id="about">
      <h2>About me</h2>

      <p>
        I’m 21 and study Frontend Design &amp; Development at FDND.
        I like learning by trying things out. When I see something
        on a website and wonder how it works, I try building it myself.
      </p>

      <p>
        Outside of coding, I’m interested in history, enjoy reading
        books and like watching films and series.
      </p>

      <section>
        <h3>How I work</h3>
        <p>I use the RAPPE principles to guide my work.</p>

        {/* Details werkt zonder JavaScript. Met name="" is er één tegelijk open. */}
        {principles.map((principle) => (
          <details name="principles" key={principle.title}>
            <summary>{principle.title}</summary>
            <p>{principle.text}</p>
          </details>
        ))}
      </section>
    </section>
  )
}
