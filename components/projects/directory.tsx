import Link from "next/link";

export default function Directory() {
  return (
    <div className="panel mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-2xl">Project directory</h2>
          <p className="mt-1 text-sm muted">
            Your studio's active and archived work.
          </p>
        </div>
        <div className="flex gap-2">
          <select className="field w-auto">
            <option>All statuses</option>
            <option>In progress</option>
            <option>Planning</option>
            <option>Completed</option>
          </select>
          <button
            className="btn btn-secondary"
            data-toast="Project filters applied"
          >
            Filter
          </button>
        </div>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Project</th>
              <th>Client</th>
              <th>Type</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Due date</th>
            </tr>
          </thead>
          <tbody id="pageRows">
            <tr data-searchable>
              <td>
                <Link href="/projects/project-luma" className="font-semibold text-teal">
                  Luma brand refresh ↗
                </Link>
              </td>
              <td>Luma Foods</td>
              <td>Brand identity</td>
              <td>
                <span className="badge badge-teal">In progress</span>
              </td>
              <td>72%</td>
              <td>18 Dec 2026</td>
            </tr>
            <tr data-searchable>
              <td>
                <Link
                  href="/projects/project-meridian"
                  className="font-semibold text-teal"
                >
                  Meridian website ↗
                </Link>
              </td>
              <td>Meridian Co.</td>
              <td>Web development</td>
              <td>
                <span className="badge badge-blue">In progress</span>
              </td>
              <td>48%</td>
              <td>22 Dec 2026</td>
            </tr>
            <tr data-searchable>
              <td>Atlas campaign</td>
              <td>Atlas Health</td>
              <td>Marketing</td>
              <td>
                <span className="badge badge-amber">Review</span>
              </td>
              <td>86%</td>
              <td>16 Dec 2026</td>
            </tr>
            <tr data-searchable>
              <td>Kora product launch</td>
              <td>Kora</td>
              <td>Product strategy</td>
              <td>
                <span className="badge badge-teal">In progress</span>
              </td>
              <td>31%</td>
              <td>05 Jan 2027</td>
            </tr>
            <tr data-searchable>
              <td>Spring social content</td>
              <td>Noma Living</td>
              <td>Content</td>
              <td>
                <span className="badge badge-green">Completed</span>
              </td>
              <td>100%</td>
              <td>10 Dec 2026</td>
            </tr>
            <tr data-searchable>
              <td>Studio website</td>
              <td>Internal</td>
              <td>Web development</td>
              <td>
                <span className="badge badge-gray">Planning</span>
              </td>
              <td>12%</td>
              <td>20 Jan 2027</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
