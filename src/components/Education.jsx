import { education } from '../data'
import './Education.css'

function Education() {
  return (
    <section id="education" className="education">
      <p className="section-label">Education</p>
      <h2 className="section-title">Academic background</h2>

      <div className="edu-list">
        {education.map((item) => (
          <div className="edu-row" key={item.degree}>
            <div>
              <p className="edu-degree">{item.degree}</p>
              <p className="edu-school">{item.school}</p>
            </div>
            <div className="edu-meta">
              <span>{item.period}</span>
              <span>{item.score}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education
