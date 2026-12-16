export default function Metrics() {
  return (
    <div className="grid gap-3 sm:grid-cols-4">
      <article className="panel metric">
        <p className="metric-label">Total invoiced</p>
        <p className="metric-value">₦9.6m</p>
        <p className="mt-1 text-xs muted">This quarter</p>
      </article>
      <article className="panel metric">
        <p className="metric-label">Paid</p>
        <p className="metric-value">₦7.12m</p>
        <p className="mt-1 text-xs muted">74% collected</p>
      </article>
      <article className="panel metric">
        <p className="metric-label">Outstanding</p>
        <p className="metric-value">₦2.48m</p>
        <p className="mt-1 text-xs muted">5 invoices open</p>
      </article>
      <article className="panel metric">
        <p className="metric-label">Overdue</p>
        <p className="metric-value">₦480k</p>
        <p className="mt-1 text-xs muted">1 needs follow-up</p>
      </article>
    </div>
  );
}
