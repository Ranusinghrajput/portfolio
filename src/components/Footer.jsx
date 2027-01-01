import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} Ranusingh Rajput</p>
        <p className="footer-built">Built with React &amp; Vite</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default Footer