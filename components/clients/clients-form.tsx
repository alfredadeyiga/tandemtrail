import FormAction from "../ui/form-action";

type FormProps = {
  action?: () => void;
};

export default function ClientsForm({ action }: FormProps) {
  return (
    <form className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="contactName">
            Contact name
          </label>
          <input
            id="contactName"
            required
            className="field"
            placeholder="e.g. Sarah Johnson"
          />
        </div>

        <div>
          <label className="label" htmlFor="companyName">
            Company name
          </label>
          <input
            id="companyName"
            required
            className="field"
            placeholder="e.g. Luma Foods"
          />
        </div>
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
          placeholder="name@company.com"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="phone">
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            className="field"
            placeholder="+234 800 000 0000"
          />
        </div>

        <div>
          <label className="label">Client type</label>
          <select className="field">
            <option>Business</option>
            <option>Individual</option>
            <option>Agency</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label" htmlFor="address">
          Address
        </label>
        <input id="address" className="field" placeholder="Business address" />
      </div>

      <div>
        <label className="label" htmlFor="notes">
          Notes
        </label>
        <textarea
          id="notes"
          className="field min-h-24 !p-3"
          placeholder="Additional client information..."
        />
      </div>

      <FormAction cancelAction={action}>Add client</FormAction>
    </form>
  );
}
