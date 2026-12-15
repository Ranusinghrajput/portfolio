import { projects } from '../data'
import LivePreview from './LivePreview'
import './Projects.css'

function Projects() {
  return (
    <section id="projects" className="projects">
      <p className="section-label">Projects</p>
      <h2 className="section-title">Things I've built</h2>
      <p className="projects-note">
        The previews are interactive replicas with sample data. Open the full
        case study or the source code with the buttons.
      </p>

      {projects.map((project, index) => (
        <article
          className={`showcase ${index % 2 ? 'showcase-reverse' : ''}`}
          key={project.name}
        >
          <div className="showcase-info">
            <p className="project-tag">{project.tag}</p>
            <h3>{project.name}</h3>
            <p className="project-desc">{project.description}</p>

            <ul className="project-points">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <ul className="project-stack">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <div className="project-links">
              <a
                href={project.preview}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Full case study
              </a>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>

          <LivePreview
            src={project.preview}
            address={project.address}
            title={`${project.name} interactive preview`}
          />
        </article>
      ))}
    </section>
  )
}

export default Projects