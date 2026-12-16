export default function Directory() {
  const members = [
    {
      initial: "AA",
      name: "Alex Adeyiga",
      email: "alex@northstar.studio",
      role: "Owner",
      badge: "badge-teal",
      status: "Active",
      projects: "5",
    },
    {
      initial: "MK",
      name: "Maya King",
      email: "maya@northstar.studio",
      role: "Brand designer",
      badge: "badge-blue",
      status: "Active",
      projects: "4",
    },
    {
      initial: "JD",
      name: "James David",
      email: "james@northstar.studio",
      role: "Developer",
      badge: "badge-blue",
      status: "Active",
      projects: "3",
    },
    {
      initial: "TO",
      name: "Tobi Okafor",
      email: "tobi@northstar.studio",
      role: "Project lead",
      badge: "badge-green",
      status: "Active",
      projects: "4",
    },
    {
      initial: "NE",
      name: "Nina Eze",
      email: "nina@northstar.studio",
      role: "Content strategist",
      badge: "badge-gray",
      status: "Active",
      projects: "2",
    },
    {
      initial: "SK",
      name: "Sam Kalu",
      email: "sam@northstar.studio",
      role: "Finance",
      badge: "badge-amber",
      status: "Invited",
      projects: "0",
    },
  ];

  return (
    <div className="panel mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-2xl">People directory</h2>
          <p className="mt-1 text-sm muted">Members of Northstar Studio.</p>
        </div>

        <button className="btn btn-primary w-42 cursor-pointer">
          + <span>Invite member</span>
        </button>
      </div>

      <div
        id="pageRows"
        className="grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-3"
      >
        {members.map((member) => (
          <article
            key={member.email}
            data-searchable
            className="rounded-xl border border-line p-4"
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="avatar h-11 w-11">{member.initial}</div>

                <div>
                  <p className="text-sm font-semibold">{member.name}</p>
                  <p className="text-xs muted">{member.email}</p>
                </div>
              </div>

              <span className="text-xs muted">{member.status}</span>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className={`badge ${member.badge}`}>{member.role}</span>
            </div>

            <p className="mt-3 text-xs muted">
              Assigned to {member.projects} projects
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
