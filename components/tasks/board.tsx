export default function Board() {
  return (
    <div className="panel mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-2xl">Task board</h2>
          <p className="mt-1 text-sm muted">
            A working list of tasks assigned to you.
          </p>
        </div>

        <div>
          <select className="field w-auto">
            <option>All projects</option>
            <option>Luma brand refresh</option>
            <option>Meridian website</option>
            <option>Atlas campaign</option>
          </select>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Project</th>
              <th>Priority</th>
              <th>Due date</th>
              <th>Status</th>
              <th>Assignee</th>
            </tr>
          </thead>
          <tbody id="pageRows">
            <tr data-searchable>
              <td>Review homepage wireframes</td>
              <td>Meridian website</td>
              <td>
                <span className="badge badge-rose">High</span>
              </td>
              <td>14 Dec</td>
              <td>
                <span className="badge badge-amber">In review</span>
              </td>
              <td>James</td>
            </tr>
            <tr data-searchable>
              <td>Send revised proposal</td>
              <td>Kora product launch</td>
              <td>
                <span className="badge badge-blue">Medium</span>
              </td>
              <td>14 Dec</td>
              <td>
                <span className="badge badge-teal">To do</span>
              </td>
              <td>Alex</td>
            </tr>
            <tr data-searchable>
              <td>Prepare campaign asset list</td>
              <td>Atlas campaign</td>
              <td>
                <span className="badge badge-rose">High</span>
              </td>
              <td>15 Dec</td>
              <td>
                <span className="badge badge-teal">In progress</span>
              </td>
              <td>Maya</td>
            </tr>
            <tr data-searchable>
              <td>Approve final colour palette</td>
              <td>Luma brand refresh</td>
              <td>
                <span className="badge badge-blue">Medium</span>
              </td>
              <td>16 Dec</td>
              <td>
                <span className="badge badge-teal">In progress</span>
              </td>
              <td>Alex</td>
            </tr>
            <tr data-searchable>
              <td>Update client contact records</td>
              <td>Studio operations</td>
              <td>
                <span className="badge badge-gray">Low</span>
              </td>
              <td>18 Dec</td>
              <td>
                <span className="badge badge-gray">To do</span>
              </td>
              <td>Alex</td>
            </tr>
            <tr data-searchable>
              <td>Export mobile UI assets</td>
              <td>Meridian website</td>
              <td>
                <span className="badge badge-blue">Medium</span>
              </td>
              <td>19 Dec</td>
              <td>
                <span className="badge badge-green">Done</span>
              </td>
              <td>James</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
