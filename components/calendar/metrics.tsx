export default function Metrics() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <article className="panel metric">
        <p className="metric-label">Events this month</p>
        <p className="metric-value">18</p>
        <p className="text-xs muted">Across 8 projects</p>
      </article>
      <article className="panel metric">
        <p className="metric-label">Upcoming meetings</p>
        <p className="metric-value">06</p>
        <p className="text-xs muted">Next 7 days</p>
      </article>
      <article className="panel metric">
        <p className="metric-label">Project deadlines</p>
        <p className="metric-value">04</p>
        <p className="text-xs muted">Before 22 December</p>
      </article>
    </div>
  );
}
