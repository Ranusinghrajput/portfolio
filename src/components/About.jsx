import useReveal from '../useReveal'
import { onCardMove } from '../pointerGlow'
import './About.css'

const facts = [
  { label: 'Based in', value: 'Vashi, Navi Mumbai' },
  { label: 'Education', value: 'B.Sc. Computer Science, Mumbai University (2024)' },
  { label: 'Experience', value: '6 months frontend internship at Pinnacle Infotech' },
  { label: 'Looking for', value: 'Front-End, Full Stack or Java Developer roles' },
]

const extras = [
  'SDLC basics',
  'Team collaboration',
  'Git-based workflow',
  'AI-assisted development',
]

function About() {
  const ref = useReveal()

  return (
    <section id="about" className="section" ref={ref}>
      <p className="section-label reveal-item">About</p>
      <h2 className="section-title reveal-item">A bit about me</h2>

      <div className="about-grid">
        <div
          className="about-bio glass reveal-item"
          style={{ '--i': 1 }}
          onPointerMove={onCardMove}
        >
          <p>
            I'm a B.Sc Computer Science graduate based in Navi Mumbai, focused on
            front-end development with React.js, JavaScript, HTML and CSS — backed
            by a working foundation in Java, Spring Boot, and MySQL. Six months at
            Pinnacle Infotech gave me real experience building responsive UI on
            live client projects, fixing cross-browser bugs, and working inside a
            collaborative Git workflow.
          </p>
          <p>
            I'm comfortable across the stack — from styling a component to
            modeling a database — and currently looking for Front-End, Full
            Stack, or Java Developer roles where I can keep building.
          </p>

          <ul className="about-extras">
            {extras.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <dl
          className="about-facts glass reveal-item"
          style={{ '--i': 2 }}
          onPointerMove={onCardMove}
        >
          {facts.map((fact) => (
            <div className="fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default About