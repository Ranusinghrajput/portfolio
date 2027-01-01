import { projects } from '../data'
import { Reveal, SectionHeading } from './Reveal'
import ProjectShowcase from './ProjectShowcase'
import './Projects.css'

function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading label="Projects" title="Things I've built" />

      <Reveal as="p" className="projects-note">
        The previews are interactive replicas with sample data. Open the full
        case study or the source code with the buttons.
      </Reveal>

          {/* Each project is a panel that eases in and out of focus as you scroll */}
      <div className="projects-list">
        {projects.map((project, index) => (
          <ProjectShowcase key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Projects