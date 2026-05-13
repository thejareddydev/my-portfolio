const groups = [
  {
    title: 'Frontend core',
    items: ['React', 'JavaScript (ESM)', 'HTML/CSS layout', 'Responsive UI', 'Accessibility basics'],
  },
  {
    title: 'Engineering practices',
    items: ['Component architecture', 'Code review discipline', 'Performance budgeting', 'Git workflows'],
  },
  {
    title: 'Backend & integration (optional)',
    items: ['REST APIs', 'Node/Express (if true)', 'MongoDB (if true)', 'Auth flows (if true)'],
  },
]

export default function Skills() {
  return (
    <main className="container page">
      <header className="page-header">
        <div className="page-kicker">Capabilities</div>
        <h1 className="page-title">Skills</h1>
        <p className="page-lede">
          Skills pages work best when they’re honest and scoped. Remove anything you can’t demonstrate in code or conversation.
        </p>
      </header>

      <div className="divider" />

      <section className="section">
        <div className="cards3">
          {groups.map((g) => (
            <article className="card" key={g.title}>
              <h2 className="h3">{g.title}</h2>
              <div className="chip-grid" style={{ marginTop: 12 }}>
                {g.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}