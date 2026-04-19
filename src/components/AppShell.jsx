import React from 'react';
import { LayoutDashboard, Radar, Network, ListTodo, Settings, Wrench, Activity, Search, Bell } from 'lucide-react';

export function Sidebar({ currentView, setCurrentView, handleInjectSignal, isInjecting }) {
  const navItems = [
    { id: 'command-center', label: 'Command Center', icon: LayoutDashboard },
    { id: 'account-radar', label: 'Account Radar', icon: Radar },
    { id: 'playbooks', label: 'Playbook Builder', icon: Network },
    { id: 'action-queue', label: 'Action Queue', icon: ListTodo }
  ];

  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-slate-900 text-slate-300 flex flex-col z-50">
      {/* Brand Header */}
      <div className="h-14 flex items-center px-6 border-b border-slate-800 bg-slate-950/50">
        <Activity size={18} className="text-indigo-400 mr-2" />
        <span className="font-bold text-white tracking-tight">SwitchSignal</span>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-1">
        <div className="px-3 mb-2 text-[10px] font-bold tracking-widest text-slate-500 uppercase">Core Platform</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive 
                  ? 'bg-indigo-500/10 text-indigo-400' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={16} className={`mr-3 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/30">
        <button className="w-full flex items-center px-3 py-2 text-sm font-medium rounded-md text-slate-400 hover:bg-slate-800 hover:text-white transition-colors mb-4">
          <Settings size={16} className="mr-3 text-slate-500" />
          Settings
        </button>
        
        {/* The Hackathon Injector */}
        <div className="bg-gradient-to-br from-indigo-900/40 to-slate-800/40 border border-indigo-500/30 rounded-lg p-3">
          <div className="text-[10px] font-bold tracking-widest text-indigo-400 uppercase mb-2 flex items-center">
            <Wrench size={10} className="mr-1" /> Developer Demo
          </div>
          <button 
            onClick={handleInjectSignal}
            disabled={isInjecting}
            className="w-full bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 text-white text-xs font-semibold py-2 px-3 rounded shadow-sm transition-all flex items-center justify-center"
          >
            {isInjecting ? (
              <><span className="animate-pulse mr-2 h-1.5 w-1.5 rounded-full bg-white"></span> Injecting...</>
            ) : (
              '🛠 Inject Live Signal'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function TopHeader() {
  return (
    <header className="fixed top-0 right-0 left-64 h-14 bg-white border-b border-slate-200 z-40 flex items-center justify-between px-8">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search accounts, signals, playbooks..." 
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-md text-sm bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>
      </div>

      {/* Right side icons & Status */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </div>
          <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">
            AWS Bedrock + Crustdata
          </span>
        </div>
        
        <div className="h-4 w-px bg-slate-200"></div>

        <button className="relative text-slate-400 hover:text-slate-600 transition-colors">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-rose-500 border-2 border-white"></span>
        </button>
        
        <div className="h-8 w-8 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-xs uppercase shadow-sm">
          JD
        </div>
      </div>
    </header>
  );
}
