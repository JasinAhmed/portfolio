import { projects } from '../data'
import './Projects.css'

// Extra laag: een lichtvlek volgt je muis over het project.
// Zonder JavaScript staat de lichtvlek gewoon in het midden.
function movePointerLight(event) {
  const row = event.currentTarget
  const box = row.getBoundingClientRect()

  row.style.setProperty('--pointer-x', `${event.clientX - box.left}px`)
  row.style.setProperty('--pointer-y', `${event.clientY - box.top}px`)
}

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Selected work</h2>

      <ol>
        {projects.map((project) => (
          <li key={project.title} onPointerMove={movePointerLight}>
            <article>
              <h3>{project.title}</h3>
              <p>{project.type}</p>
              <p>{project.description}</p>

              <ul>
                <li>
                  <a href={project.website}>Visit {project.title}</a>
                </li>
                <li>
                  <a href={project.repository}>{project.title} on GitHub</a>
                </li>
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
