export default function Tasks() {
  return (
    <section className="panel p-5">
      <div className="flex justify-between">
        <div>
          <h2 className="font-display text-2xl">Your tasks</h2>
          <p className="mt-1 text-sm muted">What is on your plate today.</p>
        </div>
        <a href="tasks.html" className="text-sm font-semibold text-teal">
          View all ↗
        </a>
      </div>

      <div className="mt-4 space-y-4">
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" className="accent-teal" />
          <span>Review homepage wireframes</span>
          <span className="ml-auto badge badge-rose">High</span>
        </label>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" className="accent-teal" />
          <span>Send revised proposal</span>
          <span className="ml-auto badge badge-blue">Medium</span>
        </label>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" className="accent-teal" />
          <span>Prepare campaign asset list</span>
          <span className="ml-auto badge badge-rose">High</span>
        </label>
      </div>
    </section>
  );
}
