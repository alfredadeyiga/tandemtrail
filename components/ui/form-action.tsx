"use client";

import { useRouter } from "next/navigation";

type FormActionProps = {
  children: React.ReactNode;
  cancelAction?: () => void;
};

export default function FormAction({
  children,
  cancelAction,
}: FormActionProps) {
  const router = useRouter();

  return (
    <div className="flex justify-end gap-2 pt-2">
      <button
        type="button"
        className="btn btn-secondary cursor-pointer"
        onClick={cancelAction ? cancelAction : router.back}
      >
        Cancel
      </button>

      <button type="submit" className="btn btn-primary cursor-pointer">
        {children}
      </button>
    </div>
  );
}
