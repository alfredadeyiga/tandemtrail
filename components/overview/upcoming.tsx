import Link from "next/link";

export default function Upcoming() {
  return (
    <section className="panel p-5">
      <div className="flex justify-between">
        <div>
          <h2 className="font-display text-2xl">Coming up</h2>
          <p className="mt-1 text-sm muted">Dates worth keeping in view.</p>
        </div>
        <Link href="/calendar" className="text-sm font-semibold text-teal">
          Open calendar ↗
        </Link>
      </div>

      <div className="mt-5 space-y-4">
        <div className="flex gap-4">
          <div className="text-center">
            <p className="text-xs muted">TUE</p>
            <p className="font-display text-2xl">15</p>
          </div>
          <div className="border-l-2 border-teal pl-4">
            <p className="text-sm font-semibold">Atlas campaign review</p>
            <p className="mt-1 text-xs muted">10:30 AM · With Maya and Alex</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <p className="text-xs muted">WED</p>
            <p className="font-display text-2xl">16</p>
          </div>
          <div className="border-l-2 border-blue-300 pl-4">
            <p className="text-sm font-semibold">Luma client presentation</p>
            <p className="mt-1 text-xs muted">2:00 PM · Client meeting</p>
          </div>
        </div>
      </div>
    </section>
  );
}
