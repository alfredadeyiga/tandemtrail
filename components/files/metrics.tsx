export default function Metrics() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="panel metric">
        <p className="metric-label">Total files</p>
        <p className="metric-value">128</p>
        <p className="text-xs muted">Across 8 projects</p>
      </div>
      <div className="panel metric">
        <p className="metric-label">Storage used</p>
        <p className="metric-value">4.8 GB</p>
        <p className="text-xs muted">Of 10 GB available</p>
      </div>
      <div className="panel metric">
        <p className="metric-label">Recently added</p>
        <p className="metric-value">12</p>
        <p className="text-xs muted">In the last 7 days</p>
      </div>
    </div>
  );
}
