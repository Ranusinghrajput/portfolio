import { experience } from '../data'
import './Experience.css'

function Experience() {
  return (
    <section id="experience" className="experience">
      <p className="section-label">Experience</p>
      <h2 className="section-title">Where I've worked</h2>

      {experience.map((job) => (
        <div className="job-card" key={job.company}>
          <div className="job-header">
            <h3>{job.role}</h3>
            <span className="job-period">{job.period}</span>
          </div>
          <p className="job-meta">{job.company} — {job.location}</p>

          <ul className="job-points">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export default Experience