import './Contact.css'

function Contact() {
  return (
    <section id="contact" className="contact">
      <p className="section-label">Contact</p>
      <h2 className="section-title">Let's talk</h2>
      <p className="contact-text">
        Open to Front-End, Full Stack, and Java Developer roles. Reach out by
        email, check out my work on GitHub, or download my résumé below.
      </p>

      <div className="contact-links">
        <a href="mailto:ranusinghrajput1405@gmail.com" className="btn btn-primary">
          Email Me
        </a>
        <a href="https://github.com/Ranusinghrajput" target="_blank" rel="noreferrer" className="btn btn-outline">
          GitHub
        </a>
        <a href="/Ranusingh_Rajput_Resume.pdf" download className="btn btn-outline">
          Download Résumé
        </a>
      </div>
    </section>
  )
}

export default Contact