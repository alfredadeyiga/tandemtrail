import FormAction from "../ui/form-action";

export default function TeamForm() {
  return (
    <form className="space-y-4">
      <div>
        <label className="label" htmlFor="fullname">
          Full name (optional)
        </label>
        <input
          id="fullname"
          className="field"
          placeholder="e.g. Sarah Johnson"
        />
      </div>

      <div>
        <label className="label" htmlFor="email">
          Email address
        </label>
        <input
          id="email"
          required
          type="email"
          className="field"
          placeholder="name@example.com"
        />
      </div>

      <div>
        <label className="label">Workspace role</label>
        <select required className="field">
          <option value="">Select a role</option>
          <option>Administrator</option>
          <option>Project lead</option>
          <option>Developer</option>
          <option>Designer</option>
          <option>Content strategist</option>
          <option>Finance</option>
          <option>Viewer</option>
        </select>
      </div>

      <div>
        <label className="label">Project access</label>
        <select className="field">
          <option>All workspace projects</option>
          <option>Luma brand refresh</option>
          <option>Meridian website</option>
          <option>Atlas campaign</option>
          <option>Kora product launch</option>
        </select>
        <p className="mt-1 text-xs muted">
          Project-specific access can be configured later.
        </p>
      </div>

      <div className="rounded-xl bg-[#edf4f3] p-3">
        <p className="text-xs leading-5 muted">
          An invitation will allow the member to join your workspace with the
          selected role and access.
        </p>
      </div>

      <FormAction>Send invitation</FormAction>
    </form>
  );
}
