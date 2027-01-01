import { experience } from '../data'
import { Reveal, SectionHeading } from './Reveal'
import { onCardMove } from '../pointerGlow'
import './Experience.css'

function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading label="Experience" title="Where I've worked" />

      {experience.map((job) => (
        <Reveal from="left" className="timeline-item" key={job.company}>
          <span className="timeline-dot" aria-hidden="true" />

          <article className="job glass" onPointerMove={onCardMove}>
            <div className="job-head">
              <div>
                <h3>{job.role}</h3>
                <p className="job-company">
                  {job.company} · {job.location}
                </p>
              </div>
              <span className="job-period">{job.period}</span>
            </div>

            <ul className="job-points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </section>
  )
}

export default Experience