import FormAction from "../ui/form-action";

type FormProps = {
  action?: () => void;
};

export default function ProjectsForm({ action }: FormProps) {
  return (
    <form className="space-y-4">
      <div>
        <label className="label" htmlFor="projectName">
          Project name
        </label>
        <input
          id="projectName"
          required
          className="field"
          placeholder="e.g. Website redesign"
        />
      </div>

      <div>
        <label className="label">Client</label>
        <select required className="field">
          <option value="">Select a client</option>
          <option>Luma Foods</option>
          <option>Meridian Co.</option>
          <option>Atlas Health</option>
          <option>Kora</option>
        </select>
      </div>

      <div>
        <label className="label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          className="field min-h-24 !p-3"
          placeholder="What is this project about?"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Project status</label>
          <select className="field">
            <option>Planning</option>
            <option>In progress</option>
            <option>On hold</option>
            <option>Completed</option>
          </select>
        </div>

        <div>
          <label className="label" htmlFor="budget">
            Budget (₦)
          </label>
          <input
            id="budget"
            type="number"
            min="0"
            className="field"
            placeholder="500000"
          />
        </div>

        <div>
          <label className="label">Start date</label>
          <input type="date" className="field" />
        </div>

        <div>
          <label className="label">Due date</label>
          <input type="date" className="field" />
        </div>
      </div>

      <div>
        <label className="label">Project members</label>
        <select className="field">
          <option value="">Select a project lead</option>
          <option>Alex Adeyiga</option>
          <option>Maya King</option>
          <option>James David</option>
          <option>Tobi Okafor</option>
        </select>
        <p className="mt-1 text-xs muted">
          Additional team members can be assigned later.
        </p>
      </div>

      <FormAction cancelAction={action}>Create project</FormAction>
    </form>
  );
}
