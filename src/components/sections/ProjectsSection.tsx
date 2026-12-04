import { projects } from '../../data/portfolio'
import './ProjectsSection.css'

export function ProjectsSection() {
  return (
    <section className="section-block" aria-labelledby="projects-title">
      <div className="section-heading section-heading--split">
        <div>
          <p className="section-kicker">Selected work</p>
          <h2 id="projects-title">Projects</h2>
        </div>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <article key={project.name} className="project-row">
            <div className="project-meta">
              <p className="project-type">{project.type}</p>
              <h3>
                {project.href ? (
                  <a href={project.href} target="_blank" rel="noreferrer">{project.name}</a>
                ) : project.name}
              </h3>
              {project.period && <p className="project-stack">{project.period}</p>}
            </div>
            <div className="project-body">
              <p>{project.summary}</p>
              <p className="project-stack">{project.stack}</p>
            </div>
            <p className="project-impact">{project.impact}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
