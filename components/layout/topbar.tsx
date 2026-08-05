"use client";

import { Bell, LogOut, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TopbarProps {
  onLogout?: () => void;
  unreadCount?: number;
}

export default function Topbar({
  onLogout,
  unreadCount = 0,
}: TopbarProps) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
      {/* Search */}
      <div className="relative w-full max-w-sm">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Cari tiket..."
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
        />
      </div>

      {/* Right Menu */}
      <div className="flex items-center gap-4">
        <button className="relative">
          <Bell size={20} className="text-slate-600" />

          {unreadCount > 0 && (
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {unreadCount}
            </span>
          )}
        </button>

        <Button
          variant="ghost"
          size="icon"
          onClick={onLogout}
          className="text-red-500 hover:bg-red-50"
        >
          <LogOut size={18} />
        </Button>
      </div>
    </header>
  );
}