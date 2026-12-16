export default function Recent() {
  const files = [
    {
      name: "Luma-brand-guidelines.pdf",
      project: "Luma brand refresh",
      owner: "Maya K.",
      modified: "Today, 10:42 AM",
      size: "4.2 MB",
      action: "Preview",
    },
    {
      name: "Homepage-wireframes.fig",
      project: "Meridian website",
      owner: "James D.",
      modified: "Yesterday",
      size: "18.4 MB",
      action: "Preview",
    },
    {
      name: "Campaign-assets.zip",
      project: "Atlas campaign",
      owner: "Maya K.",
      modified: "12 Dec 2026",
      size: "82 MB",
      action: "Download",
    },
    {
      name: "Service-agreement.pdf",
      project: "Kora product launch",
      owner: "Alex A.",
      modified: "10 Dec 2026",
      size: "1.1 MB",
      action: "Preview",
    },
    {
      name: "Discovery-notes.docx",
      project: "Luma brand refresh",
      owner: "Alex A.",
      modified: "09 Dec 2026",
      size: "640 KB",
      action: "Preview",
    },
  ];

  return (
    <div className="panel mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-2xl">Recent files</h2>

          <p className="mt-1 text-sm muted">
            Latest files shared across your workspace.
          </p>
        </div>

        <button className="btn btn-primary w-42 cursor-pointer" type="button">
          ↑ <span>Upload file</span>
        </button>
      </div>

      {/* Files table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-y border-line text-xs muted">
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Project</th>
              <th className="px-5 py-3 font-medium">Owner</th>
              <th className="px-5 py-3 font-medium whitespace-nowrap">
                Last modified
              </th>
              <th className="px-5 py-3 font-medium whitespace-nowrap">
                File size
              </th>
              <th className="px-5 py-3 font-medium"></th>
            </tr>
          </thead>

          <tbody>
            {files.map((file) => (
              <tr
                key={file.name}
                className="border-b border-line last:border-0"
              >
                <td className="px-5 py-4">
                  <span className="font-semibold whitespace-nowrap">
                    {file.name}
                  </span>
                </td>

                <td className="px-5 py-4 whitespace-nowrap muted">
                  {file.project}
                </td>

                <td className="px-5 py-4 whitespace-nowrap">{file.owner}</td>

                <td className="px-5 py-4 whitespace-nowrap muted">
                  {file.modified}
                </td>

                <td className="px-5 py-4 whitespace-nowrap muted">
                  {file.size}
                </td>

                <td className="px-5 py-4 text-right">
                  <span className="font-semibold text-teal">{file.action}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
