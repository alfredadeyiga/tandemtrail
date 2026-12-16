export default function Metrics() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="panel metric">
        <p className="metric-label">Team members</p>
        <p className="metric-value">12</p>
        <p className="text-xs muted">Across 3 departments</p>
      </div>
      <div className="panel metric">
        <p className="metric-label">Active today</p>
        <p className="metric-value">09</p>
        <p className="text-xs muted">75% of your team</p>
      </div>
      <div className="panel metric">
        <p className="metric-label">Pending invitations</p>
        <p className="metric-value">02</p>
        <p className="text-xs muted">Awaiting response</p>
      </div>
    </div>
  );
}
