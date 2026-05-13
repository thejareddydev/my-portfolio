import { Link } from 'react-router-dom'
import profile from '../assets/profile.jpeg'

export default function Home() {
  return (
    <main className="container">
      <section className="home-hero">
        <div className="home-grid">
          <div className="hero-photoWrap">
            <div className="photo-ring" aria-hidden="true" />
            <img className="hero-photo" src={profile} alt="Your Name" />
          </div>

          <div>
            <div className="pill-row">
              <span className="pill pill-strong">Frontend Developer</span>
              <span className="pill">React · UI · Performance</span>
            </div>

            <h1 className="headline">
              Hi, I’m Your Name — I ship <span className="gradient-text">clean React UI</span> that feels fast.
            </h1>

            <p className="lede">
              I build responsive web apps with strong UX states, accessibility basics, and pragmatic engineering tradeoffs.
            </p>

            <div className="cta-row" style={{ marginTop: 16 }}>
              <Link className="btn btn-primary" to="/projects">
                View projects
              </Link>
              <Link className="btn btn-ghost" to="/contact">
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="stats" role="list">
          <div className="stat" role="listitem">
            <div className="stat-value">12+</div>
            <div className="stat-label">Shipped features</div>
          </div>
          <div className="stat" role="listitem">
            <div className="stat-value">3+</div>
            <div className="stat-label">Years building UI</div>
          </div>
          <div className="stat" role="listitem">
            <div className="stat-value">100%</div>
            <div className="stat-label">Ownership mindset</div>
          </div>
        </div>
      </section>
    </main>
  )
}