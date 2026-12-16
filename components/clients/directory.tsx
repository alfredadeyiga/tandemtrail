export default function Directory() {
  return (
    <div className="panel mt-6">
      <div className="flex items-center justify-between p-5">
        <div>
          <h2 className="font-display text-2xl">Client directory</h2>
          <p className="mt-1 text-sm muted">
            Your studio's client relationships.
          </p>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Client</th>
              <th>Primary contact</th>
              <th>Email</th>
              <th>Active projects</th>
              <th>Lifetime value</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody id="pageRows">
            <tr data-searchable>
              <td>
                <span className="font-semibold">Luma Foods</span>
              </td>
              <td>Amara Eze</td>
              <td>amara@luma.example</td>
              <td>2</td>
              <td>₦4,800,000</td>
              <td>
                <span className="badge badge-green">Active</span>
              </td>
            </tr>
            <tr data-searchable>
              <td>
                <span className="font-semibold">Meridian Co.</span>
              </td>
              <td>Daniel Cole</td>
              <td>daniel@meridian.example</td>
              <td>1</td>
              <td>₦3,200,000</td>
              <td>
                <span className="badge badge-green">Active</span>
              </td>
            </tr>
            <tr data-searchable>
              <td>
                <span className="font-semibold">Atlas Health</span>
              </td>
              <td>Nneka Obi</td>
              <td>nneka@atlas.example</td>
              <td>2</td>
              <td>₦5,100,000</td>
              <td>
                <span className="badge badge-green">Active</span>
              </td>
            </tr>
            <tr data-searchable>
              <td>
                <span className="font-semibold">Kora</span>
              </td>
              <td>Tobi Okafor</td>
              <td>tobi@kora.example</td>
              <td>1</td>
              <td>₦2,100,000</td>
              <td>
                <span className="badge badge-green">Active</span>
              </td>
            </tr>
            <tr data-searchable>
              <td>
                <span className="font-semibold">Noma Living</span>
              </td>
              <td>Zara Bello</td>
              <td>zara@noma.example</td>
              <td>0</td>
              <td>₦1,400,000</td>
              <td>
                <span className="badge badge-gray">Past client</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
