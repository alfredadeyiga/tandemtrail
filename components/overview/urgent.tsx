export default function Urgent() {
  return (
    <aside className="panel p-5">
      <h2 className="font-display text-2xl">Needs your attention</h2>
      <p className="mt-1 text-sm muted">Items waiting for a decision.</p>
      <div className="mt-5 space-y-5 text-sm">
        <div>
          <p className="font-semibold">Invoice #INV-024 is overdue</p>
          <p className="mt-1 text-xs muted">
            Luma Foods · ₦480,000 · 4 days late
          </p>
          <a
            href="invoices.html"
            className="mt-2 inline-block text-xs font-semibold text-teal"
          >
            Review invoice ↗
          </a>
        </div>
        <div>
          <p className="font-semibold">Client feedback is pending</p>
          <p className="mt-1 text-xs muted">
            Meridian website · Homepage concept
          </p>
          <a
            href="project-meridian.html"
            className="mt-2 inline-block text-xs font-semibold text-teal"
          >
            View project ↗
          </a>
        </div>
        <div>
          <p className="font-semibold">3 receipts need approval</p>
          <p className="mt-1 text-xs muted">Atlas campaign · Expenses</p>
          <a
            href="projects.html"
            className="mt-2 inline-block text-xs font-semibold text-teal"
          >
            Review work ↗
          </a>
        </div>
      </div>
    </aside>
  );
}
