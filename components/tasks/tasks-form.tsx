import FormAction from "../ui/form-action";

type FormProps = {
  action?: () => void;
};

export default function TasksForm({ action }: FormProps) {
  return (
    <form className="space-y-4">
      <div>
        <label className="label" htmlFor="taskTitle">
          Task title
        </label>
        <input
          id="taskTitle"
          required
          className="field"
          placeholder="e.g. Review homepage wireframes"
        />
      </div>

      <div>
        <label className="label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          className="field min-h-24 !p-3"
          placeholder="Add details about this task..."
        />
      </div>

      <div>
        <label className="label">Project</label>
        <select className="field">
          <option value="">Select a project</option>
          <option>Luma brand refresh</option>
          <option>Meridian website</option>
          <option>Atlas campaign</option>
          <option>Kora product launch</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Assigned to</label>
          <select className="field">
            <option value="">Select member</option>
            <option>Alex Adeyiga</option>
            <option>Maya King</option>
            <option>James David</option>
            <option>Tobi Okafor</option>
          </select>
        </div>

        <div>
          <label className="label">Priority</label>
          <select className="field">
            <option>Medium</option>
            <option>Low</option>
            <option>High</option>
            <option>Urgent</option>
          </select>
        </div>

        <div>
          <label className="label">Status</label>
          <select className="field">
            <option>To do</option>
            <option>In progress</option>
            <option>In review</option>
            <option>Completed</option>
          </select>
        </div>

        <div>
          <label className="label">Due date</label>
          <input type="date" className="field" />
        </div>
      </div>

      <FormAction cancelAction={action}>Create task</FormAction>
    </form>
  );
}
