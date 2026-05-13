const projects = [
  {
    title: 'E‑commerce storefront',
    description:
      'Catalog UX, cart/checkout flows, skeleton loading, error handling, and bundle-conscious rendering patterns.',
    tags: ['React', 'Performance'],
    live: '#',
    code: '#',
  },
  {
    title: 'Operations dashboard',
    description:
      'Dense dashboards with filtering at scale, accessibility basics, and pragmatic component reuse across modules.',
    tags: ['React', 'UI Systems'],
    live: '#',
    code: '#',
  },
  {
    title: 'Portfolio platform',
    description:
      'Multi-route IA with recruiter-friendly skim sections and engineer-friendly technical depth.',
    tags: ['React Router', 'UX Writing'],
    live: '#',
    code: '#',
  },
]

export default function Projects() {
  return (
    <main className="container page">
      <header className="page-header">
        <div className="page-kicker">Work</div>
        <h1 className="page-title">Projects</h1>
        <p className="page-lede">
          Short, credible summaries beat long fluff. Replace project copy with real constraints, metrics, and outcomes you can defend in an interview.
        </p>
      </header>

      <div className="divider" />

      <section className="section">
        <div className="projects">
          {projects.map((p) => (
            <article className="project" key={p.title}>
              <div className="project-top">
                <h2 className="h3">{p.title}</h2>
                <div className="tag-row">
                  {p.tags.map((t) => (
                    <span className="mini-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <p className="project-body">{p.description}</p>
              <div className="cta-row">
                <a className="btn btn-primary" href={p.live} target="_blank" rel="noreferrer">
                  Live
                </a>
                <a className="btn btn-ghost" href={p.code} target="_blank" rel="noreferrer">
                  Source
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}