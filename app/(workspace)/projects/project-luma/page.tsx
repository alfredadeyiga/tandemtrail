import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectPage() {
  return (
    <div className="px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
      <div>
        <p className="mb-2 text-sm muted">Northstar Studio / Workspace</p>

        <h1 className="page-title">
          Luma brand refresh<span className="text-teal">.</span>
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 muted">
          Project overview · Luma Foods · Brand identity
        </p>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.4fr_.8fr]">
        <section className="panel p-5">
          <div className="flex flex-wrap justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl">Project brief</h2>

              <p className="mt-2 text-sm leading-6 muted">
                Refresh Luma Foods' visual identity to better reflect its
                modern, locally sourced product range. Deliverables include the
                logo system, packaging direction, brand guidelines and launch
                assets.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-secondary"
              data-toast="Project brief editing is a demo interaction"
            >
              Edit brief
            </button>
          </div>

          <h3 className="mt-7 font-semibold">Milestones</h3>

          <div className="mt-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="mt-1 h-3 w-3 rounded-full bg-teal"></span>

              <div className="flex-1">
                <div className="flex justify-between gap-3">
                  <p className="text-sm font-semibold">
                    Discovery and strategy
                  </p>
                </div>

                <p className="mt-1 text-xs muted">
                  Stakeholder interviews and positioning
                </p>
              </div>

              <span className="text-xs muted">02 Dec</span>

              <span className="badge badge-green">Done</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="mt-1 h-3 w-3 rounded-full bg-teal"></span>

              <div className="flex-1">
                <div className="flex justify-between gap-3">
                  <p className="text-sm font-semibold">Visual directions</p>
                </div>

                <p className="mt-1 text-xs muted">
                  Two creative routes presented
                </p>
              </div>

              <span className="text-xs muted">08 Dec</span>

              <span className="badge badge-green">Done</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="mt-1 h-3 w-3 rounded-full bg-teal"></span>

              <div className="flex-1">
                <div className="flex justify-between gap-3">
                  <p className="text-sm font-semibold">Identity refinement</p>
                </div>

                <p className="mt-1 text-xs muted">
                  Final logo and colour system
                </p>
              </div>

              <span className="text-xs muted">14 Dec</span>

              <span className="badge badge-teal">In progress</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="mt-1 h-3 w-3 rounded-full bg-slate-300"></span>

              <div className="flex-1">
                <div className="flex justify-between gap-3">
                  <p className="text-sm font-semibold">Brand guidelines</p>
                </div>

                <p className="mt-1 text-xs muted">
                  Prepare usage and typography guide
                </p>
              </div>

              <span className="text-xs muted">16 Dec</span>

              <span className="badge badge-gray">Upcoming</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="mt-1 h-3 w-3 rounded-full bg-slate-300"></span>

              <div className="flex-1">
                <div className="flex justify-between gap-3">
                  <p className="text-sm font-semibold">Final handoff</p>
                </div>

                <p className="mt-1 text-xs muted">
                  Export files and client walkthrough
                </p>
              </div>

              <span className="text-xs muted">18 Dec</span>

              <span className="badge badge-gray">Upcoming</span>
            </div>
          </div>

          <h3 className="mt-8 font-semibold">Recent project updates</h3>

          <div className="mt-3 space-y-3 text-sm">
            <p>
              <strong>Maya</strong> uploaded a revised visual direction
              <span className="muted">· 18 min ago</span>
            </p>

            <p>
              <strong>Alex</strong> approved the colour exploration
              <span className="muted">· Yesterday</span>
            </p>
          </div>
        </section>

        <aside className="space-y-5">
          <section className="panel p-5">
            <h3 className="font-display text-xl">Project details</h3>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="muted">Client</dt>
                <dd className="font-semibold">Luma Foods</dd>
              </div>

              <div className="flex justify-between gap-3">
                <dt className="muted">Project lead</dt>
                <dd className="font-semibold">Alex Adeyiga</dd>
              </div>

              <div className="flex justify-between gap-3">
                <dt className="muted">Start date</dt>
                <dd>24 Nov 2026</dd>
              </div>

              <div className="flex justify-between gap-3">
                <dt className="muted">Budget</dt>
                <dd>₦1,850,000</dd>
              </div>

              <div className="flex justify-between gap-3">
                <dt className="muted">Team</dt>
                <dd>Maya, James, Alex</dd>
              </div>
            </dl>
          </section>

          <section className="panel p-5">
            <h3 className="font-display text-xl">Project files</h3>

            <div className="mt-4 space-y-3 text-sm">
              <p>
                ▧ Luma-brand-brief.pdf
                <span className="block text-xs muted"> 2.4 MB · PDF </span>
              </p>

              <p>
                ▧ Logo-exploration.fig
                <span className="block text-xs muted">18 MB · Design file</span>
              </p>

              <p>
                ▧ Moodboard-v3.pdf
                <span className="block text-xs muted"> 6.1 MB · PDF </span>
              </p>

              <a
                href="files.html"
                className="inline-block font-semibold text-teal"
              >
                Browse all files ↗
              </a>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
