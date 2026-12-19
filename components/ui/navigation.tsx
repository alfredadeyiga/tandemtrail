"use client";

import { useEffect } from "react";
import NavSidebar from "./nav-sidebar";

type NavigationProps = {
  isOpen: boolean;
  action: () => void;
};

export default function Navigation({ isOpen, action }: NavigationProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      <div
        className={`fixed inset-0 z-30 ${isOpen && "translate-x-0"} bg-[#17252b]/35 lg:translate-x-[-100vw] transition-transform `}
        onClick={action}
      ></div>

      <NavSidebar action={action} />
    </>
  );
}
