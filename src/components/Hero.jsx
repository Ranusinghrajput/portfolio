import './Hero.css'
import GridSpotlight from './GridSpotlight'
import profilePhoto from '../assets/profile.jpg'

function Hero() {
  return (
    <section id="top" className="hero">
            <GridSpotlight />

      <div className="hero-inner">
        <div className="hero-text-col">
          <p className="hero-status">
            <span className="hero-status-dot" />
            Open to work
          </p>
          <p className="hero-eyebrow">Full Stack Developer · Java & React</p>
          <h1 className="hero-title">Ranusingh Rajput</h1>
          <p className="hero-text">
            B.Sc Computer Science graduate and Front-End Developer, with hands-on
            experience building responsive interfaces in React.js and a working
            foundation across the Java stack — Spring Boot, REST APIs, and MySQL.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <img src={profilePhoto} alt="Ranusingh Rajput" className="hero-photo" />
        </div>
      </div>
    </section>
  )
}

export default Hero