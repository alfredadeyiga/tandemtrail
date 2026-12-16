export default function Folders() {
  const folders = [
    {
      name: "Brand assets",
      icon: "❖",
      count: "34",
      size: "1.2 GB",
    },
    {
      name: "Project documents",
      icon: "📄︎",
      count: "42",
      size: "860 MB",
    },
    {
      name: "Contracts",
      icon: "💼︎",
      count: "18",
      size: "120 MB",
    },
    {
      name: "Final deliverables",
      icon: "📤︎",
      count: "34",
      size: "2.6 GB",
    },
  ];

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {folders.map((folder) => (
        <div
          key={folder.name}
          className="panel p-4 text-left hover:shadow-soft"
        >
          <span className="text-2xl">{folder.icon}</span>

          <p className="mt-3 text-sm font-semibold">{folder.name}</p>

          <p className="mt-1 text-xs muted">
            {folder.count} files · {folder.size}
          </p>
        </div>
      ))}
    </div>
  );
}
