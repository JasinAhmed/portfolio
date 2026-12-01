import { techStack } from '../data'
import './TechStack.css'

export default function TechStack() {
  return (
    <section className="tech-stack" id="stack">
      <h2>Tech stack</h2>

      <ol>
        {techStack.map((tool) => (
          <li key={tool.name}>
            {tool.name} <small>{tool.kind}</small>
          </li>
        ))}
      </ol>
    </section>
  )
}
