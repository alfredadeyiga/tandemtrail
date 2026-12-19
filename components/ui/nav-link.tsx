"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children?: React.ReactNode;
  action?: () => void;
};

export default function NavLink({ href, children, action }: NavLinkProps) {
  const pathname = usePathname();

  const isActive =
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      className="nav-link"
      aria-current={isActive ? "page" : undefined}
      onClick={action}
    >
      {children}
    </Link>
  );
}
