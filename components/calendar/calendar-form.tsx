import FormAction from "../ui/form-action";

export default function CalendarForm() {
  return (
    <form className="space-y-4">
      <div>
        <label className="label" htmlFor="eventTitle">
          Event title
        </label>
        <input
          id="eventTitle"
          required
          className="field"
          placeholder="e.g. Client presentation"
        />
      </div>

      <div>
        <label className="label">Event type</label>
        <select className="field">
          <option>Meeting</option>
          <option>Deadline</option>
          <option>Reminder</option>
          <option>Review</option>
          <option>Personal</option>
        </select>
      </div>

      <div>
        <label className="label">Related project</label>
        <select className="field">
          <option value="">No project</option>
          <option>Luma brand refresh</option>
          <option>Meridian website</option>
          <option>Atlas campaign</option>
          <option>Kora product launch</option>
        </select>
      </div>

      <div>
        <label className="label" htmlFor="eventDate">
          Event date
        </label>
        <input id="eventDate" required type="date" className="field" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="startTime">
            Start time
          </label>
          <input id="startTime" required type="time" className="field" />
        </div>

        <div>
          <label className="label" htmlFor="endTime">
            End time
          </label>
          <input id="endTime" required type="time" className="field" />
        </div>
      </div>

      <div>
        <label className="label">Attendees</label>
        <select className="field">
          <option value="">Select an attendee</option>
          <option>Alex Adeyiga</option>
          <option>Maya King</option>
          <option>James David</option>
          <option>Tobi Okafor</option>
        </select>
        <p className="mt-1 text-xs muted">
          Additional attendees can be added later.
        </p>
      </div>

      <div>
        <label className="label" htmlFor="location">
          Location or meeting link
        </label>
        <input
          id="location"
          className="field"
          placeholder="Office location or meeting URL"
        />
      </div>

      <div>
        <label className="label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          className="field min-h-20 !p-3"
          placeholder="Event details..."
        />
      </div>

      <FormAction>Create event</FormAction>
    </form>
  );
}
