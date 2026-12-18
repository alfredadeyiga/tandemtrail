import Link from "next/link";

export default function Progress() {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <Link href="/projects/project-luma" className="panel p-5 hover:shadow-soft">
        <div className="flex justify-between">
          <span className="badge badge-teal">Featured project</span>
          <span className="text-sm muted">↗</span>
        </div>

        <h3 className="mt-4 font-display text-2xl">Luma brand refresh</h3>
        <p className="mt-2 text-sm muted">
          A complete identity refresh for a growing food and lifestyle brand.
        </p>

        <div className="mt-5 flex justify-between text-xs">
          <span className="muted">Project progress</span>
          <strong>72%</strong>
        </div>
        <div className="bar mt-2">
          <span style={{ width: "72%" }}></span>
        </div>
      </Link>

      <Link href="/projects/project-meridian" className="panel p-5 hover:shadow-soft">
        <div className="flex justify-between">
          <span className="badge badge-blue">Development</span>
          <span className="text-sm muted">↗</span>
        </div>

        <h3 className="mt-4 font-display text-2xl">Meridian website</h3>
        <p className="mt-2 text-sm muted">
          A responsive marketing website and CMS handover for Meridian Co.
        </p>

        <div className="mt-5 flex justify-between text-xs">
          <span className="muted">Project progress</span>
          <strong>48%</strong>
        </div>
        <div className="bar mt-2">
          <span style={{ width: "48%" }}></span>
        </div>
      </Link>
    </div>
  );
}
