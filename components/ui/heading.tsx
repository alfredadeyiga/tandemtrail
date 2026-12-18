"use client";

import { usePathname } from "next/navigation";
import ExportButton from "./export-button";
import Link from "next/link";

type PageHeadingProps = {
  children: React.ReactNode;
  actionText?: string;
  actionLink?: string;
};

export default function PageHeading({
  children,
  actionText,
  actionLink,
}: PageHeadingProps) {
  const pathname = usePathname();

  const parentRoute = pathname.split("/").slice(0, -1).join("/");

  function formatTitle(route: string) {
    const format = route
      .split("/")
      .pop()
      ?.replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

    return format ? format : "Overview";
  }

  const headingTitle = parentRoute
    ? formatTitle(parentRoute)
    : formatTitle(pathname);

  return (
    <section className="mb-7 flex flex-col justify-between gap-4 lg:gap-8 lg:flex-row lg:items-end">
      <div>
        <p className="mb-2 text-sm muted">Northstar Studio / Workspace</p>
        <h1 className="page-title">
          {headingTitle}
          <span className="text-teal">.</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 muted">{children}</p>
      </div>

      {actionText && actionLink && (
        <div className="flex gap-3">
          <ExportButton />

          <Link
            href={actionLink}
            className="btn btn-primary w-42 cursor-pointer"
          >
            + <span>{actionText}</span>
          </Link>
        </div>
      )}
    </section>
  );
}
