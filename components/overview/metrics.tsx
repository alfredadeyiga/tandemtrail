export default function Metrics() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <article className="panel metric">
        <p className="metric-label">Active projects</p>
        <p className="metric-value">08</p>
        <p className="mt-1 text-xs muted">2 added this month</p>
      </article>

      <article className="panel metric">
        <p className="metric-label">Tasks in progress</p>
        <p className="metric-value">24</p>
        <p className="mt-1 text-xs muted">7 due this week</p>
      </article>

      <article className="panel metric">
        <p className="metric-label">Outstanding invoices</p>
        <p className="metric-value">₦2.48m</p>
        <p className="mt-1 text-xs muted">5 awaiting payment</p>
      </article>

      <article className="panel metric">
        <p className="metric-label">Revenue this month</p>
        <p className="metric-value">₦6.2m</p>
        <p className="mt-1 text-xs muted">↑ 12.8% vs last month</p>
      </article>
    </div>
  );
}
