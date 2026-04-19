import React from 'react';
import { User, Activity } from 'lucide-react';

export default function TopNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between px-6 lg:px-8">
        <div className="flex items-center gap-3">
          {/* Logo Icon */}
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
            <Activity size={18} strokeWidth={2.5} />
          </div>
          
          <span className="font-semibold text-slate-900 tracking-tight text-lg">
            SwitchSignal
          </span>

          {/* Live Status Indicator */}
          <div className="ml-4 flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
              Live
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors">
            <User size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
