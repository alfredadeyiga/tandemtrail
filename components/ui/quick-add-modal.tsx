"use client";

import { useEffect, useState } from "react";
import ProjectsForm from "../projects/projects-form";
import TasksForm from "../tasks/tasks-form";
import ClientsForm from "../clients/clients-form";
import InvoicesForm from "../invoices/invoices-form";

type Props = {
  onClose: () => void;
};

export default function QuickAddModal({ onClose }: Props) {
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  const paths = ["project", "task", "client", "invoice"];

  const forms = {
    project: ProjectsForm,
    task: TasksForm,
    client: ClientsForm,
    invoice: InvoicesForm,
  };

  const CurrentForm = forms[selectedPath as keyof typeof forms];

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[90vh] overflow-y-auto no-scrollbar rounded-2xl bg-white p-6 shadow-soft"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            {selectedPath ? (
              <h2 className="font-display text-2xl">Add new {selectedPath}</h2>
            ) : (
              <>
                <h2 className="font-display text-2xl">Quick add</h2>
                <p className="mt-1 text-sm muted">
                  Create something in your workspace.
                </p>
              </>
            )}
          </div>

          <button
            className="btn cursor-pointer"
            aria-label="Close modal"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {selectedPath ? (
          <CurrentForm action={onClose} />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {paths.map((path) => (
              <button
                key={path}
                className="btn btn-secondary cursor-pointer"
                onClick={() => setSelectedPath(path)}
              >
                + <span className="capitalize">{path}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
