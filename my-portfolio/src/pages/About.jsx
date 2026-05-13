export default function About() {
  return (
    <main className="container page">
      <header className="page-header">
        <div className="page-kicker">About</div>
        <h1 className="page-title">Engineering UI that stays maintainable after launch</h1>
        <p className="page-lede">
          I’m Your Name — a frontend engineer focused on React ecosystems. I care about shipping interfaces that are accessible,
          responsive, and fast — without turning the codebase into a maze of one-off components.
        </p>
      </header>

      <div className="divider" />

      <section className="section">
        <div className="section-head">
          <h2 className="h2">Background</h2>
          <p className="muted">
            Replace this with your real story: education, internships, freelance clients, open-source, competitions — whatever actually represents you.
          </p>
        </div>

        <div className="cards3">
          <article className="card">
            <h3 className="h3">What I optimize for</h3>
            <p className="card-body">
              Predictable component APIs, consistent spacing rhythm, and UX states (loading/empty/error) that feel intentional — not bolted on at the end.
            </p>
          </article>
          <article className="card">
            <h3 className="h3">How I collaborate</h3>
            <p className="card-body">
              Tight loops with design via tokens and prototypes; engineering clarity via small PRs, screenshots, and rollout notes stakeholders can follow.
            </p>
          </article>
          <article className="card">
            <h3 className="h3">What I’m learning next</h3>
            <p className="card-body">
              Pick 2–3 credible directions (example: advanced perf profiling, testing strategy, design systems). This section signals growth — not buzzwords.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}