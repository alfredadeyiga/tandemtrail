export default function Workspace() {
  return (
    <section id="workspace" className="panel p-5">
      <h2 className="font-display text-2xl">Workspace details</h2>
      <form
        data-demo-form
        data-success="Workspace details saved"
        className="mt-4 grid gap-4 sm:grid-cols-2"
      >
        <div>
          <label className="label">Workspace name</label>
          <input className="field" value="Northstar Studio" />
        </div>
        <div>
          <label className="label">Workspace URL</label>
          <input className="field" value="northstar.tandemtrail.app" />
        </div>
        <div>
          <label className="label">Default currency</label>
          <select className="field">
            <option>NGN — Nigerian naira</option>
            <option>USD — US dollar</option>
            <option>GBP — Pound sterling</option>
          </select>
        </div>
        <div>
          <label className="label">Date format</label>
          <select className="field">
            <option>DD MMM YYYY</option>
            <option>MM/DD/YYYY</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <button className="btn btn-primary">Save workspace</button>
        </div>
      </form>
    </section>
  );
}
