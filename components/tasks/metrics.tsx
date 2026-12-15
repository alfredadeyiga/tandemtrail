export default function Metrics() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <article className="panel metric">
        <p className="metric-label">Open tasks</p>
        <p className="metric-value">24</p>
        <p className="mt-1 text-xs muted">Across all projects</p>
      </article>
      <article className="panel metric">
        <p className="metric-label">Due today</p>
        <p className="metric-value">04</p>
        <p className="mt-1 text-xs muted">2 high priority</p>
      </article>
      <article className="panel metric">
        <p className="metric-label">Completed this week</p>
        <p className="metric-value">18</p>
        <p className="mt-1 text-xs muted">75% completion rate</p>
      </article>
    </div>
  );
}
