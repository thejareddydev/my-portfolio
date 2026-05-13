import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="container page">
      <header className="page-header">
        <div className="page-kicker">404</div>
        <h1 className="page-title">This page doesn’t exist</h1>
        <p className="page-lede">The route is wrong, or the link is outdated. Head back home and keep browsing.</p>
      </header>

      <div className="divider" />

      <section className="section">
        <div className="cta-row">
          <Link className="btn btn-primary" to="/">
            Go home
          </Link>
          <Link className="btn btn-ghost" to="/projects">
            View projects
          </Link>
        </div>
      </section>
    </main>
  )
}