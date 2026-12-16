export default function Hero() {
  return (
    <section className="mb-7 flex flex-col justify-between gap-4 lg:gap-8 lg:flex-row lg:items-end">
      <div>
        <p className="mb-2 text-sm muted">Northstar Studio / Workspace</p>
        <h1 className="page-title">
          Overview<span className="text-teal">.</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 muted">
          A clear picture of what is happening across your studio, what needs
          attention and what is coming next.
        </p>
      </div>

      <div className="flex gap-3">
        <button
          className="btn btn-secondary w-40 cursor-pointer"
          data-toast="Export prepared for this demo"
        >
          ↑ <span>Export</span>
        </button>

        <button
          className="btn btn-primary w-42 cursor-pointer"
          data-open-modal="pageModal"
        >
          + <span>New overview</span>
        </button>
      </div>
    </section>
  );
}
