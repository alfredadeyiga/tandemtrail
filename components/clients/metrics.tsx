export default function Metrics() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <article className="panel metric">
        <p className="metric-label">Total clients</p>
        <p className="metric-value">16</p>
        <p className="mt-1 text-xs muted">4 added this year</p>
      </article>
      <article className="panel metric">
        <p className="metric-label">Active engagements</p>
        <p className="metric-value">09</p>
        <p className="mt-1 text-xs muted">Across 6 project leads</p>
      </article>
      <article className="panel metric">
        <p className="metric-label">Client revenue</p>
        <p className="metric-value">₦18.4m</p>
        <p className="mt-1 text-xs muted">Year to date</p>
      </article>
    </div>
  );
}
