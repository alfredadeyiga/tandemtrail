export default function ProductPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <section className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm muted">Northstar Studio / Workspace</p>

          <h1 className="page-title">
            Meridian website<span className="text-teal">.</span>
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 muted">
            Project overview · Meridian Co. · Web development
          </p>
        </div>
      </section>

      <section
        className="grid gap-3 sm:grid-cols-3"
        aria-label="Project metrics"
      >
        <div className="panel metric">
          <p className="metric-label">Project status</p>

          <p className="mt-3">
            <span className="badge badge-blue">In progress</span>
          </p>
        </div>

        <div className="panel metric">
          <p className="metric-label">Completion</p>

          <p className="metric-value">48%</p>

          <div
            className="bar mt-2"
            role="progressbar"
            aria-label="Project completion"
            aria-valuenow={48}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: "48%" }}></span>
          </div>
        </div>

        <div className="panel metric">
          <p className="metric-label">Due date</p>

          <p className="metric-value">22 Dec</p>

          <p className="text-xs muted">8 days remaining</p>
        </div>
      </section>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.4fr_.8fr]">
        <section className="panel p-5">
          <h2 className="font-display text-2xl">Project brief</h2>

          <p className="mt-2 text-sm leading-6 muted">
            Design and build a responsive marketing website for Meridian Co. The
            engagement covers information architecture, UI design, front-end
            implementation, CMS integration, QA and handover.
          </p>

          <h3 className="mt-7 font-semibold">Delivery checklist</h3>

          <div className="mt-4 space-y-4">
            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" className="accent-teal" checked />

              <span>Sitemap and content structure</span>

              <span className="ml-auto text-xs muted"> Complete </span>
            </label>

            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" className="accent-teal" />

              <span>Homepage wireframes</span>

              <span className="ml-auto text-xs muted"> In review </span>
            </label>

            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" className="accent-teal" />

              <span>Responsive UI design</span>

              <span className="ml-auto text-xs muted"> In progress </span>
            </label>

            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" className="accent-teal" />

              <span>CMS integration</span>

              <span className="ml-auto text-xs muted"> Upcoming </span>
            </label>

            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" className="accent-teal" />

              <span>Cross-browser QA</span>

              <span className="ml-auto text-xs muted"> Upcoming </span>
            </label>

            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" className="accent-teal" />

              <span>Client handover</span>

              <span className="ml-auto text-xs muted"> Upcoming </span>
            </label>
          </div>

          <h3 className="mt-8 font-semibold">Client feedback</h3>

          <div className="mt-3 rounded-xl bg-[#f7f9f9] p-4">
            <p className="text-sm leading-6">
              “The direction is looking good. We'd like to review the mobile
              homepage before approving the full design.”
            </p>

            <p className="mt-2 text-xs muted">
              — Meridian project contact · 13 Dec 2026
            </p>

            <button
              type="button"
              className="mt-3 text-sm font-semibold text-teal"
              data-toast="Feedback thread opened"
            >
              Reply to feedback ↗
            </button>
          </div>
        </section>

        <aside className="space-y-5">
          <section className="panel p-5">
            <h3 className="font-display text-xl">Project details</h3>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="muted">Client</dt>
                <dd>Meridian Co.</dd>
              </div>

              <div className="flex justify-between gap-3">
                <dt className="muted">Lead</dt>
                <dd>James David</dd>
              </div>

              <div className="flex justify-between gap-3">
                <dt className="muted">Start date</dt>
                <dd>01 Dec 2026</dd>
              </div>

              <div className="flex justify-between gap-3">
                <dt className="muted">Budget</dt>
                <dd>₦3,200,000</dd>
              </div>

              <div className="flex justify-between gap-3">
                <dt className="muted">Team</dt>
                <dd>James, Tobi</dd>
              </div>
            </dl>
          </section>

          <section className="panel p-5">
            <h3 className="font-display text-xl">Next milestone</h3>

            <p className="mt-3 text-sm font-semibold">
              Homepage design approval
            </p>

            <p className="mt-1 text-xs muted">
              Due 16 December · Awaiting client feedback
            </p>

            <button
              type="button"
              className="btn btn-secondary mt-4 w-full"
              data-toast="Milestone details opened"
            >
              View milestone
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}
