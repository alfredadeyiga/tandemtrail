export default function Breakdown() {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      <div className="panel p-5">
        <div className="flex justify-between">
          <h3 className="font-semibold">To do</h3>
          <span className="badge badge-gray">8</span>
        </div>
        <p className="mt-2 text-xs muted">Ready to be picked up</p>
        <div className="mt-4 space-y-3">
          <p className="text-sm">Send revised proposal</p>
          <p className="text-sm">Update client records</p>
        </div>
      </div>
      <div className="panel p-5">
        <div className="flex justify-between">
          <h3 className="font-semibold">In progress</h3>
          <span className="badge badge-teal">12</span>
        </div>
        <p className="mt-2 text-xs muted">Work currently underway</p>
        <div className="mt-4 space-y-3">
          <p className="text-sm">Prepare campaign assets</p>
          <p className="text-sm">Approve colour palette</p>
        </div>
      </div>
      <div className="panel p-5">
        <div className="flex justify-between">
          <h3 className="font-semibold">Done</h3>
          <span className="badge badge-green">4</span>
        </div>
        <p className="mt-2 text-xs muted">Recently completed</p>
        <div className="mt-4 space-y-3">
          <p className="text-sm line-through muted">Export mobile UI assets</p>
          <p className="text-sm line-through muted">Confirm discovery notes</p>
        </div>
      </div>
    </div>
  );
}
