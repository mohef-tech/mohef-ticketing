"use client";

import { ReactNode } from "react";
import Sidebar from "./sidebar";
import Topbar from "./topbar";

interface AppShellProps {
  children: ReactNode;
  unreadCount?: number;
  onLogout?: () => void;
}

export default function AppShell({
  children,
  unreadCount,
  onLogout,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="flex-1 flex flex-col">

        <Topbar
          unreadCount={unreadCount}
          onLogout={onLogout}
        />

        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>

      </div>
    </div>
  );
}