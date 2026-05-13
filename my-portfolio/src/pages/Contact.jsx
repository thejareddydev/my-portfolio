export default function Contact() {
  return (
    <main className="container page">
      <header className="page-header">
        <div className="page-kicker">Contact</div>
        <h1 className="page-title">Let’s build something solid</h1>
        <p className="page-lede">
          Best messages include: what you’re building, timeline, stack, and what “done” looks like. Replace links below with yours.
        </p>
      </header>

      <div className="divider" />

      <section className="section">
        <div className="cards3">
          <a className="card" href="mailto:you@example.com" style={{ display: 'block' }}>
            <h2 className="h3">Email</h2>
            <p className="card-body">you@example.com</p>
          </a>

          <a className="card" href="https://www.linkedin.com/in/yourusername" target="_blank" rel="noreferrer" style={{ display: 'block' }}>
            <h2 className="h3">LinkedIn</h2>
            <p className="card-body">linkedin.com/in/yourusername</p>
          </a>

          <a className="card" href="https://github.com/yourusername" target="_blank" rel="noreferrer" style={{ display: 'block' }}>
            <h2 className="h3">GitHub</h2>
            <p className="card-body">github.com/yourusername</p>
          </a>
        </div>

        <div className="final-cta" style={{ paddingTop: 22 }}>
          <div className="final-inner">
            <div>
              <div className="final-kicker">Resume</div>
              <div className="final-title">Prefer PDF? Grab it here.</div>
              <p className="muted tight">Put `public/resume.pdf` in your project for this link to work on refresh/deploy.</p>
            </div>
            <div className="final-actions">
              <a className="btn btn-primary" href="/resume.pdf" target="_blank" rel="noreferrer">
                Open resume
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}