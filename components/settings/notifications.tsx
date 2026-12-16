export default function Notifications() {
  return (
    <section id="notifications" className="panel p-5">
      <h2 className="font-display text-2xl">Notifications</h2>
      <p className="mt-1 text-sm muted">Choose what you want to hear about.</p>

      <div className="mt-5 space-y-4">
        <label className="flex items-center justify-between gap-3 text-sm">
          <span>
            <strong className="block">Task assignments</strong>
            <span className="text-xs muted">
              When a task is assigned to you
            </span>
          </span>

          <input
            type="checkbox"
            className="h-4 w-4 accent-teal"
            defaultChecked
          />
        </label>

        <label className="flex items-center justify-between gap-3 text-sm">
          <span>
            <strong className="block">Project updates</strong>
            <span className="text-xs muted">
              Comments, files and milestone changes
            </span>
          </span>

          <input
            type="checkbox"
            className="h-4 w-4 accent-teal"
            defaultChecked
          />
        </label>

        <label className="flex items-center justify-between gap-3 text-sm">
          <span>
            <strong className="block">Invoice activity</strong>
            <span className="text-xs muted">
              Payments and overdue invoice reminders
            </span>
          </span>

          <input
            type="checkbox"
            className="h-4 w-4 accent-teal"
            defaultChecked
          />
        </label>

        <label className="flex items-center justify-between gap-3 text-sm">
          <span>
            <strong className="block">Weekly summary</strong>
            <span className="text-xs muted">
              A weekly overview of your workspace
            </span>
          </span>

          <input type="checkbox" className="h-4 w-4 accent-teal" />
        </label>
      </div>
    </section>
  );
}
