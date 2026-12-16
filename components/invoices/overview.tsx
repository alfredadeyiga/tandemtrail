export default function Overview() {
  return (
    <div className="mt-6 grid gap-5 md:grid-cols-2">
      <section className="panel p-5">
        <h3 className="font-display text-2xl">Collection overview</h3>
        <div className="mt-5 flex items-end justify-between">
          <span className="text-sm muted">Collected this quarter</span>
          <strong className="text-2xl">74%</strong>
        </div>
        <div className="bar mt-3 h-3">
          <span style={{ width: "74%" }}></span>
        </div>
        <div className="mt-4 flex justify-between text-xs muted">
          <span>₦7.12m collected</span>
          <span>₦2.48m remaining</span>
        </div>
      </section>
      <section className="panel p-5">
        <h3 className="font-display text-2xl">Payment follow-up</h3>
        <p className="mt-2 text-sm muted">
          Invoice INV-024 for Luma Foods is past its due date.
        </p>
        <p className="mt-4 text-2xl font-semibold">₦480,000</p>
        <button
          className="btn btn-primary mt-4"
          data-toast="Payment reminder prepared"
        >
          Prepare payment reminder
        </button>
      </section>
    </div>
  );
}
