export default function Upcoming() {
  return (
    <section className="mt-6 grid gap-5 items-start xl:grid-cols-[minmax(0,1.3fr)_minmax(300px,.7fr)]">
      <section className="panel p-5" aria-labelledby="calendarHeading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider muted">
              December 2026
            </p>
            <h2 id="calendarHeading" className="mt-1 font-display text-2xl">
              Your schedule
            </h2>
          </div>

          <div className="flex gap-2" aria-label="Calendar controls">
            <button
              className="btn btn-secondary"
              type="button"
              aria-label="Previous month"
            >
              ‹
            </button>
            <button className="btn btn-secondary" type="button">
              Today
            </button>
            <button
              className="btn btn-secondary"
              type="button"
              aria-label="Next month"
            >
              ›
            </button>
          </div>
        </div>

        <div
          className="mt-5 grid grid-cols-7 gap-1 text-center text-xs font-semibold muted"
          aria-hidden="true"
        >
          {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => (
            <span key={day} className="py-2">
              {day}
            </span>
          ))}
        </div>

        <div
          className="grid grid-cols-7 gap-1"
          role="grid"
          aria-label="Monthly calendar"
        >
          <div className="min-h-[88px] rounded-lg bg-transparent" />

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">1</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">2</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">3</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">4</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">5</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">6</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">7</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">8</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">9</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">10</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">11</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">12</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">13</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">14</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-teal bg-tealSoft p-2">
            <span className="text-sm font-bold text-teal">15</span>
            <p className="mt-1 truncate rounded bg-teal px-1 py-1 text-left text-[10px] font-medium text-white">
              Atlas campaign review
            </p>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">16</span>
            <p className="mt-1 truncate rounded bg-blue-100 px-1 py-1 text-left text-[10px] font-medium text-blue-900">
              Luma presentation
            </p>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">17</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">18</span>
            <p className="mt-1 truncate rounded bg-purple-100 px-1 py-1 text-left text-[10px] font-medium text-purple-900">
              Brand files due
            </p>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">19</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">20</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">21</span>
            <p className="mt-1 truncate rounded bg-amber-100 px-1 py-1 text-left text-[10px] font-medium text-amber-900">
              Meridian QA session
            </p>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">22</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">23</span>
            <p className="mt-1 truncate rounded bg-teal px-1 py-1 text-left text-[10px] font-medium text-white">
              Team check-in
            </p>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">24</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">25</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">26</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">27</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">28</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">29</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">30</span>
          </div>

          <div className="min-h-[88px] rounded-lg border border-line bg-white p-2">
            <span className="text-sm text-ink">31</span>
          </div>

          <div className="min-h-[88px] rounded-lg bg-transparent" />
          <div className="min-h-[88px] rounded-lg bg-transparent" />
          <div className="min-h-[88px] rounded-lg bg-transparent" />
        </div>

        <div
          className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-xs muted"
          aria-label="Event types"
        >
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-teal" />
            Team meeting
          </span>

          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-blue-300" />
            Client meeting
          </span>

          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-purple-300" />
            Milestone
          </span>

          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-amber-300" />
            Internal review
          </span>
        </div>
      </section>

      <aside className="panel p-5" aria-labelledby="upcomingHeading">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 id="upcomingHeading" className="font-display text-2xl">
              Upcoming events
            </h2>
            <p className="mt-1 text-sm muted">What is coming up next.</p>
          </div>

          <span className="rounded-full bg-tealSoft px-2.5 py-1 text-xs font-semibold text-teal">
            4 events
          </span>
        </div>

        <div className="mt-5 space-y-5">
          <article className="flex gap-3">
            <div className="w-12 shrink-0 text-center">
              <p className="text-[10px] font-bold muted">TUE</p>
              <p className="font-display text-2xl">15</p>
            </div>

            <div className="min-w-0 border-l-2 border-teal pl-3">
              <p className="text-sm font-semibold">Atlas campaign review</p>
              <p className="mt-1 text-xs muted">10:30 AM · Maya and Alex</p>
              <p className="mt-1 text-xs muted">Team meeting</p>
            </div>
          </article>

          <article className="flex gap-3">
            <div className="w-12 shrink-0 text-center">
              <p className="text-[10px] font-bold muted">WED</p>
              <p className="font-display text-2xl">16</p>
            </div>

            <div className="min-w-0 border-l-2 border-blue-300 pl-3">
              <p className="text-sm font-semibold">Luma client presentation</p>
              <p className="mt-1 text-xs muted">2:00 PM · Luma Foods</p>
              <p className="mt-1 text-xs muted">Client meeting</p>
            </div>
          </article>

          <article className="flex gap-3">
            <div className="w-12 shrink-0 text-center">
              <p className="text-[10px] font-bold muted">FRI</p>
              <p className="font-display text-2xl">18</p>
            </div>

            <div className="min-w-0 border-l-2 border-purple-300 pl-3">
              <p className="text-sm font-semibold">Luma brand files due</p>
              <p className="mt-1 text-xs muted">End of day</p>
              <p className="mt-1 text-xs muted">Project milestone</p>
            </div>
          </article>

          <article className="flex gap-3">
            <div className="w-12 shrink-0 text-center">
              <p className="text-[10px] font-bold muted">MON</p>
              <p className="font-display text-2xl">21</p>
            </div>

            <div className="min-w-0 border-l-2 border-amber-300 pl-3">
              <p className="text-sm font-semibold">Meridian QA session</p>
              <p className="mt-1 text-xs muted">11:00 AM · James and Tobi</p>
              <p className="mt-1 text-xs muted">Internal review</p>
            </div>
          </article>
        </div>
      </aside>
    </section>
  );
}
