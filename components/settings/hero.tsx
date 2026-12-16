export default function Hero() {
  return (
    <section className="mb-7 flex flex-col justify-between gap-4 lg:gap-8 lg:flex-row lg:items-end">
      <div>
        <p className="mb-2 text-sm muted">Northstar Studio / Workspace</p>
        <h1 className="page-title">
          Settings<span className="text-teal">.</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 muted">
          Manage your personal profile, workspace identity, notifications and
          account preferences.
        </p>
      </div>
    </section>
  );
}
