import { Reveal, Stagger, StaggerItem } from './Reveal'
import { onCardMove } from '../pointerGlow'
import LivePreview from './LivePreview'

function ProjectShowcase({ project, index }) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <Reveal as="article">
      <div
        className={`showcase glass ${index % 2 ? 'showcase-reverse' : ''}`}
        onPointerMove={onCardMove}
      >
        <Stagger className="showcase-info">
          <StaggerItem as="p" className="project-tag">
            {number} · {project.tag}
          </StaggerItem>
          <StaggerItem as="h3">{project.name}</StaggerItem>
          <StaggerItem as="p" className="project-desc">{project.description}</StaggerItem>

          <StaggerItem as="ul" className="project-points">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </StaggerItem>

          <StaggerItem as="ul" className="project-stack">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </StaggerItem>

          <StaggerItem className="project-links">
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
          </StaggerItem>
        </Stagger>

        <Reveal from="scale" delay={0.15}>
          <LivePreview
            src={project.preview}
            address={project.address}
            title={`${project.name} interactive preview`}
          />
        </Reveal>
      </div>
    </Reveal>
  )
}

export default ProjectShowcase