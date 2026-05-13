

export default function Resume() {
  return (
    <main className="container page">
      <header className="page-header">
        <div className="page-kicker">Resume</div>
        <h1 className="page-title">Experience & highlights</h1>
        <p className="page-lede">
          Keep this page lightweight: PDF is the source of truth. Below is optional “inline highlights” for recruiters skimming fast.
        </p>
      </header>

      <div className="divider" />

      <section className="section">
        <div className="cta-row">
          <a className="btn btn-primary" href="/resume.pdf" target="_blank" rel="noreferrer">
            View PDF
          </a>
          <a className="btn btn-ghost" href="/resume.pdf" download>
            Download PDF
          </a>
        </div>

        <div style={{ height: 18 }} />

        <div className="cards3">
          <article className="card">
            <h2 className="h3">Impact snapshot</h2>
            <p className="card-body">
              Add 3 bullets you can prove: performance wins, reliability wins, shipping speed, mentorship, cross-team collaboration.
            </p>
          </article>
          <article className="card">
            <h2 className="h3">Roles</h2>
            <p className="card-body">
              Summarize internships/freelance/full-time with dates. Match what’s in the PDF — consistency matters.
            </p>
          </article>
          <article className="card">
            <h2 className="h3">Education</h2>
            <p className="card-body">
              Degree, institution, graduation year, relevant coursework if useful.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}