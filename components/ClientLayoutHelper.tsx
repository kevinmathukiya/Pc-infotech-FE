"use client";

import React from "react";
import { usePathname } from "next/navigation";

interface ClientLayoutHelperProps {
  children: React.ReactNode;
}

export default function ClientLayoutHelper({ children }: ClientLayoutHelperProps) {
  const pathname = usePathname();
  const isAuth = pathname === "/auth" || pathname === "/forgot-password";
  
  return (
    <div className={`flex-grow ${isAuth ? "" : "pt-20"}`}>
      {children}
    </div>
  );
}
