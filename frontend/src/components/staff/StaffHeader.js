"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { DropletIcon, RefreshIcon, LogOutIcon } from "@/components/ui/Icons";

export default function StaffHeader({ onRefresh, refreshing = false }) {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
    } catch {}
    router.replace("/login");
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <span className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-sm">
            <DropletIcon className="w-5 h-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-base font-bold text-slate-900 leading-tight tracking-tight">
              Empty Bottle
            </span>
            <span className="text-[10px] text-blue-700 font-bold uppercase tracking-wider">
              Staff Portal &bull; LPU
            </span>
          </div>
        </div>

        {/* Right Info & Actions */}
        <div className="flex items-center gap-3">
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              disabled={refreshing}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition disabled:opacity-50 cursor-pointer"
              title="Refresh task list"
              aria-label="Refresh tasks"
            >
              <RefreshIcon className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            </button>
          )}

          <div className="hidden sm:flex flex-col text-right">
            <span className="text-[11px] text-slate-400">Signed in as</span>
            <span className="text-xs font-bold text-slate-800 truncate max-w-[140px]">
              {user?.name || "Staff Member"}
            </span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-red-600 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-red-200 hover:bg-red-50 transition cursor-pointer"
          >
            <LogOutIcon className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
