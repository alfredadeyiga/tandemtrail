"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

type ModalProps = {
  children: React.ReactNode;
  title: string;
};

export default function Modal({ children, title }: ModalProps) {
  const router = useRouter();

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      onClick={router.back}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto no-scrollbar rounded-2xl bg-white p-6 shadow-soft"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl">{title}</h2>

          <button
            type="button"
            className="btn cursor-pointer"
            aria-label="Close modal"
            onClick={router.back}
          >
            ✕
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
