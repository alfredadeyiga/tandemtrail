export default function Security() {
  return (
    <section id="security" className="panel p-5">
      <h2 className="font-display text-2xl">Security</h2>
      <p className="mt-1 text-sm muted">Keep your account protected.</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">Password</p>
          <p className="text-xs muted">Last updated more than 90 days ago</p>
        </div>
        <button
          className="btn btn-secondary"
          data-toast="Password update flow opened"
        >
          Change password
        </button>
      </div>
    </section>
  );
}
