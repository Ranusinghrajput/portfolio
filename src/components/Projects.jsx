import { projects } from '../data'
import './Projects.css'

function Projects() {
  return (
    <section id="projects" className="projects">
      <p className="section-label">Projects</p>
      <h2 className="section-title">Things I've built</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.name}>
            <p className="project-tag">{project.tag}</p>
            <h3>{project.name}</h3>
            <p className="project-desc">{project.description}</p>

            <ul className="project-points">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="project-stack">
              {project.stack.map((tech) => (
                <span className="pill" key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                GitHub
              </a>
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects