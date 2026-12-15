export default function Metrics() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <article className="panel metric">
        <p className="metric-label">All projects</p>
        <p className="metric-value">08</p>
        <p className="mt-1 text-xs muted">Across 6 clients</p>
      </article>
      <article className="panel metric">
        <p className="metric-label">In progress</p>
        <p className="metric-value">05</p>
        <p className="mt-1 text-xs muted">2 due this week</p>
      </article>
      <article className="panel metric">
        <p className="metric-label">Completed this quarter</p>
        <p className="metric-value">12</p>
        <p className="mt-1 text-xs muted">3 more than last quarter</p>
      </article>
    </div>
  );
}
