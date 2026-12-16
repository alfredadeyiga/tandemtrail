export default function Breakdown() {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <article className="panel p-5">
        <div className="flex items-center justify-between">
          <span className="badge badge-teal">Client spotlight</span>
          <span className="text-xs muted">Since Mar 2026</span>
        </div>
        <h3 className="mt-4 font-display text-2xl">Luma Foods</h3>
        <p className="mt-2 text-sm muted">
          Food, retail and lifestyle brand. Two active engagements and a healthy
          ongoing relationship.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs muted">Active projects</p>
            <p className="mt-1 text-xl font-semibold">2</p>
          </div>
          <div>
            <p className="text-xs muted">Account value</p>
            <p className="mt-1 text-xl font-semibold">₦4.8m</p>
          </div>
        </div>
        <button
          className="mt-4 text-sm font-semibold text-teal"
          data-toast="Client profile opened"
        >
          View client profile ↗
        </button>
      </article>
      <article className="panel p-5">
        <span className="badge badge-blue">Relationship health</span>
        <h3 className="mt-4 font-display text-2xl">Client follow-ups</h3>
        <div className="mt-4 space-y-4 text-sm">
          <div className="flex justify-between">
            <span>Meridian · Design feedback</span>
            <span className="badge badge-amber">Pending</span>
          </div>
          <div className="flex justify-between">
            <span>Atlas · Monthly check-in</span>
            <span className="badge badge-teal">Due soon</span>
          </div>
          <div className="flex justify-between">
            <span>Luma · Project presentation</span>
            <span className="badge badge-green">Scheduled</span>
          </div>
        </div>
      </article>
    </div>
  );
}
