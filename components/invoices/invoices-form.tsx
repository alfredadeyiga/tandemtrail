import FormAction from "../ui/form-action";

type FormProps = {
  action?: () => void;
};

export default function InvoicesForm({ action }: FormProps) {
  return (
    <form className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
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
          <label className="label" htmlFor="invoiceNumber">
            Invoice number
          </label>
          <input
            id="invoiceNumber"
            required
            className="field"
            placeholder="INV-025"
          />
        </div>

        <div>
          <label className="label" htmlFor="issueDate">
            Issue date
          </label>
          <input id="issueDate" type="date" required className="field" />
        </div>

        <div>
          <label className="label" htmlFor="dueDate">
            Due date
          </label>
          <input id="dueDate" type="date" required className="field" />
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Invoice items</h3>
          <span className="text-xs muted">Line item 01</span>
        </div>

        <div className="rounded-xl border border-line p-4">
          <div>
            <label className="label" htmlFor="description">
              Item description
            </label>
            <input
              id="description"
              required
              className="field"
              placeholder="e.g. Website design"
            />
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="label" htmlFor="quantity">
                Quantity
              </label>
              <input
                id="quantity"
                type="number"
                min="1"
                defaultValue="1"
                className="field"
              />
            </div>

            <div>
              <label className="label" htmlFor="unitPrice">
                Unit price (₦)
              </label>
              <input
                id="unitPrice"
                type="number"
                min="0"
                className="field"
                placeholder="150000"
              />
            </div>

            <div>
              <label className="label">Currency</label>
              <select className="field">
                <option>NGN (₦)</option>
                <option>USD ($)</option>
                <option>GBP (£)</option>
                <option>EUR (€)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div>
        <label className="label" htmlFor="additionalNotes">
          Additional notes
        </label>
        <textarea
          id="additionalNotes"
          className="field min-h-20 !p-3"
          placeholder="Payment instructions or additional information..."
        />
      </div>

      <p className="text-xs muted">
        Invoice totals, taxes, and payment status can be calculated when invoice
        functionality is implemented.
      </p>

      <FormAction cancelAction={action}>Create invoice</FormAction>
    </form>
  );
}
