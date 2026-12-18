export default function Profile() {
  return (
    <section id="profile" className="panel p-5">
      <h2 className="font-display text-2xl">Personal profile</h2>
      <p className="mt-1 text-sm muted">
        How your information appears to your team.
      </p>
      <form
        data-demo-form
        data-success="Profile settings saved"
        className="mt-5 grid gap-4 sm:grid-cols-2"
      >
        <div>
          <label className="label">Full name</label>
          <input className="field" value="Alex Adeyiga" />
        </div>
        <div>
          <label className="label">Email address</label>
          <input className="field" type="email" value="alex@northstar.studio" />
        </div>
        <div>
          <label className="label">Job title</label>
          <input className="field" value="Studio owner" />
        </div>
        <div>
          <label className="label">Timezone</label>
          <select className="field">
            <option>Africa/Lagos (WAT)</option>
            <option>UTC</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label">About</label>
          <textarea className="field min-h-24 !p-3">
            Leading projects and building thoughtful digital experiences.
          </textarea>
        </div>
        <div className="sm:col-span-2">
          <button className="btn btn-primary">Save profile</button>
        </div>
      </form>
    </section>
  );
}
