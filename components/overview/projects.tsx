import Link from "next/link";

export default function Projects() {
  return (
    <section className="panel overflow-hidden">
      <div className="flex items-center justify-between p-5">
        <div>
          <h2 className="font-display text-2xl">Projects in motion</h2>
          <p className="mt-1 text-sm muted">
            A quick read on active client work.
          </p>
        </div>
        <Link className="text-sm font-semibold text-teal" href="/projects">
          All projects ↗
        </Link>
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
                <Link className="font-semibold" href="/projects/project-luma">
                  Luma brand refresh ↗
                </Link>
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
                <Link
                  className="font-semibold"
                  href="/projects/project-meridian"
                >
                  Meridian website ↗
                </Link>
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
