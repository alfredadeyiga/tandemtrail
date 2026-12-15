export default function Projects() {
  return (
    <section className="panel">
      <div className="flex items-center justify-between p-5">
        <div>
          <h2 className="font-display text-2xl">Projects in motion</h2>
          <p className="mt-1 text-sm muted">
            A quick read on active client work.
          </p>
        </div>
        <a className="text-sm font-semibold text-teal" href="projects.html">
          All projects ↗
        </a>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Project</th>
              <th>Client</th>
              <th>Progress</th>
              <th>Due date</th>
            </tr>
          </thead>

          <tbody id="pageRows">
            <tr data-searchable>
              <td>
                <a className="font-semibold text-ink" href="project-luma.html">
                  Luma brand refresh ↗
                </a>
              </td>
              <td>Luma Foods</td>
              <td>
                <div className="flex items-center gap-2">
                  <div className="bar w-20">
                    <span style={{ width: "72%" }}></span>
                  </div>
                  72%
                </div>
              </td>
              <td>18 Dec 2026</td>
            </tr>

            <tr data-searchable>
              <td>
                <a className="font-semibold" href="project-meridian.html">
                  Meridian website ↗
                </a>
              </td>
              <td>Meridian Co.</td>
              <td>
                <div className="flex items-center gap-2">
                  <div className="bar w-20">
                    <span style={{ width: "48%" }}></span>
                  </div>
                  48%
                </div>
              </td>
              <td>22 Dec 2026</td>
            </tr>

            <tr data-searchable>
              <td>Atlas campaign</td>
              <td>Atlas Health</td>
              <td>
                <div className="flex items-center gap-2">
                  <div className="bar w-20">
                    <span style={{ width: "86%" }}></span>
                  </div>
                  86%
                </div>
              </td>
              <td>16 Dec 2026</td>
            </tr>

            <tr data-searchable>
              <td>Kora product launch</td>
              <td>Kora</td>
              <td>
                <div className="flex items-center gap-2">
                  <div className="bar w-20">
                    <span style={{ width: "31%" }}></span>
                  </div>
                  31%
                </div>
              </td>
              <td>05 Jan 2027</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
