export default function Pending() {
  return (
    <div className="mt-6 grid gap-5 items-start md:grid-cols-2">
      <section className="panel p-5">
        <h3 className="font-display text-2xl">Team workload</h3>

        <div className="mt-5 space-y-4">
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span>Alex Adeyiga</span>
              <span className="muted">8 active tasks</span>
            </div>
            <div className="bar">
              <span style={{ width: "78%" }}></span>
            </div>
          </div>

          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span>Maya King</span>
              <span className="muted">6 active tasks</span>
            </div>
            <div className="bar">
              <span style={{ width: "62%" }}></span>
            </div>
          </div>

          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span>James David</span>
              <span className="muted">9 active tasks</span>
            </div>
            <div className="bar">
              <span style={{ width: "88%" }}></span>
            </div>
          </div>

          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span>Tobi Okafor</span>
              <span className="muted">5 active tasks</span>
            </div>
            <div className="bar">
              <span style={{ width: "50%" }}></span>
            </div>
          </div>
        </div>
      </section>

      <section className="panel p-5">
        <h3 className="font-display text-2xl">Pending invitations</h3>

        <div className="mt-4 space-y-4 text-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">sam@northstar.studio</p>
              <p className="text-xs muted">Finance · Invited 12 Dec</p>
            </div>
            <span className="badge badge-amber">Pending</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">ada@northstar.studio</p>
              <p className="text-xs muted">Product designer · Invited 13 Dec</p>
            </div>
            <span className="badge badge-amber">Pending</span>
          </div>
        </div>
      </section>
    </div>
  );
}
