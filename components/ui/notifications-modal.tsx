"use client";

type NotificationProps = {
  onClose?: () => void;
};

export default function NotificationModal({ onClose }: NotificationProps) {
  const notifications = [
    {
      id: 1,
      icon: "✓",
      title: "New task assigned",
      description: "Maya assigned you a task in Luma brand refresh.",
      time: "10 min ago",
      unread: true,
    },
    {
      id: 2,
      icon: "₦",
      title: "Payment received",
      description: "Luma Foods paid invoice #INV-021.",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      icon: "▰",
      title: "Project deadline approaching",
      description: "Atlas campaign is due soon.",
      time: "3 hours ago",
      unread: true,
    },
    {
      id: 4,
      icon: "♧",
      title: "Invitation accepted",
      description: "Sam Kalu joined your workspace.",
      time: "Yesterday",
      unread: false,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center md:justify-none"
      onClick={onClose}
    >
      <div
        className="absolute top-18 md:right-18 w-full max-h-[550px] max-w-md overflow-y-auto no-scrollbar rounded-2xl bg-white shadow-soft"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-tealSoft px-5 py-4">
          <div>
            <h2 className="font-display text-xl font-semibold">
              Notifications
            </h2>
            <p className="muted mt-1 text-sm">
              You have 3 unread notifications
            </p>
          </div>

          <button
            type="button"
            className="btn cursor-pointer"
            aria-label="Close notifications"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="divide-y divide-tealSoft">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="flex gap-3 px-5 py-4 bg-white"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tealSoft text-sm font-semibold text-teal">
                {notification.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-semibold text-slate-800">
                    {notification.title}
                  </h3>

                  {notification.unread && (
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal" />
                  )}
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  {notification.description}
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  {notification.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-tealSoft px-5 py-3 text-center">
          <button className="text-sm font-semibold text-teal hover:underline cursor-pointer">
            View all notifications
          </button>
        </div>
      </div>
    </div>
  );
}
