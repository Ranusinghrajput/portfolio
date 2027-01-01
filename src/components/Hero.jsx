import './Hero.css'
import GridSpotlight from './GridSpotlight'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import profilePhoto from '../assets/profile.jpg'

function Hero() {
  return (
    <section id="top" className="hero">
      <GridSpotlight />

      <div className="hero-inner">
        <Stagger immediate className="hero-text-col">
          <StaggerItem as="p" className="hero-status">
            <span className="hero-status-dot" />
            Open to work
          </StaggerItem>
          <StaggerItem as="p" className="hero-eyebrow">
            Full Stack Developer · Java & React
          </StaggerItem>
          <StaggerItem as="h1" className="hero-title">
            Ranusingh Rajput
          </StaggerItem>
          <StaggerItem as="p" className="hero-text">
            B.Sc Computer Science graduate and Front-End Developer, with hands-on
            experience building responsive interfaces in React.js and a working
            foundation across the Java stack — Spring Boot, REST APIs, and MySQL.
          </StaggerItem>
          <StaggerItem className="hero-actions">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </StaggerItem>
        </Stagger>

        <Reveal from="scale" delay={0.3} className="hero-photo-col">
          <div className="hero-photo-wrap">
            <img src={profilePhoto} alt="Ranusingh Rajput" className="hero-photo" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Hero