export default function Register() {
  return (
    <div className="panel mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-2xl">Invoice register</h2>
          <p className="mt-1 text-sm muted">
            Monitor payments and follow up on overdue accounts.
          </p>
        </div>

        <div className="flex gap-2">
          <select className="field w-auto">
            <option>All statuses</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Overdue</option>
          </select>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Client</th>
              <th>Issue date</th>
              <th>Due date</th>
              <th>Amount</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody id="pageRows">
            <tr data-searchable>
              <td>
                <span className="font-semibold">INV-028</span>
              </td>
              <td>Luma Foods</td>
              <td>13 Dec 2026</td>
              <td>27 Dec 2026</td>
              <td>₦620,000</td>
              <td>
                <span className="badge badge-amber">Sent</span>
              </td>
              <td>
                <button
                  className="text-teal font-semibold"
                  data-toast="Invoice details opened"
                >
                  View
                </button>
              </td>
            </tr>
            <tr data-searchable>
              <td>
                <span className="font-semibold">INV-027</span>
              </td>
              <td>Atlas Health</td>
              <td>10 Dec 2026</td>
              <td>24 Dec 2026</td>
              <td>₦850,000</td>
              <td>
                <span className="badge badge-amber">Pending</span>
              </td>
              <td>
                <button
                  className="text-teal font-semibold"
                  data-toast="Invoice details opened"
                >
                  View
                </button>
              </td>
            </tr>
            <tr data-searchable>
              <td>
                <span className="font-semibold">INV-026</span>
              </td>
              <td>Meridian Co.</td>
              <td>08 Dec 2026</td>
              <td>15 Dec 2026</td>
              <td>₦530,000</td>
              <td>
                <span className="badge badge-green">Paid</span>
              </td>
              <td>
                <button
                  className="text-teal font-semibold"
                  data-toast="Receipt opened"
                >
                  Receipt
                </button>
              </td>
            </tr>
            <tr data-searchable>
              <td>
                <span className="font-semibold">INV-025</span>
              </td>
              <td>Kora</td>
              <td>04 Dec 2026</td>
              <td>18 Dec 2026</td>
              <td>₦310,000</td>
              <td>
                <span className="badge badge-green">Paid</span>
              </td>
              <td>
                <button
                  className="text-teal font-semibold"
                  data-toast="Receipt opened"
                >
                  Receipt
                </button>
              </td>
            </tr>
            <tr data-searchable>
              <td>
                <span className="font-semibold">INV-024</span>
              </td>
              <td>Luma Foods</td>
              <td>26 Nov 2026</td>
              <td>10 Dec 2026</td>
              <td>₦480,000</td>
              <td>
                <span className="badge badge-rose">Overdue</span>
              </td>
              <td>
                <button
                  className="text-teal font-semibold"
                  data-toast="Reminder prepared"
                >
                  Send reminder
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
