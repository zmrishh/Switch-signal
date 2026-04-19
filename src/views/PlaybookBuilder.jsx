import React from 'react';
import { Card, Button, Badge } from '../components/ui.jsx';
import { ShieldAlert, Zap, Layers, ArrowDown, Settings2, Plus } from 'lucide-react';

export default function PlaybookBuilder() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Automation Playbooks</h1>
          <p className="text-sm text-slate-500 mt-1">Configure RevOps logic chains to automate action based on detected signals.</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Settings2 size={16} /> Manage Connections
        </Button>
      </div>

      {/* Playbook Visual Builder Area */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 relative overflow-hidden">
        
        {/* Decorative background dots */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

        <div className="relative z-10 flex flex-col items-center max-w-lg mx-auto">
          
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6 text-center w-full">Active Default Playbook</h3>

          {/* Trigger Block */}
          <Card className="w-full bg-white shadow-sm border-l-4 border-l-indigo-500 p-5 hover:border-l-indigo-600 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                <ShieldAlert size={20} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">[TRIGGER] INCOMING SIGNAL</div>
                <div className="text-sm font-semibold text-slate-900">Crustdata detects key role turnover</div>
              </div>
            </div>
          </Card>

          {/* Arrow */}
          <div className="h-8 flex items-center justify-center text-slate-300">
            <ArrowDown size={20} />
          </div>

          {/* Condition Block */}
          <Card className="w-full bg-white shadow-sm border-l-4 border-l-amber-500 p-5 hover:border-l-amber-600 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="bg-amber-50 p-2 rounded-lg text-amber-600">
                <Layers size={20} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">[AND CONDITION] CRM DATA</div>
                <div className="text-sm font-semibold text-slate-900">Wait until Account Stage == 'Closed Lost'</div>
              </div>
            </div>
          </Card>

          {/* Arrow */}
          <div className="h-8 flex items-center justify-center text-slate-300">
            <ArrowDown size={20} />
          </div>

          {/* Action Block */}
          <Card className="w-full bg-white shadow-sm border-l-4 border-l-emerald-500 p-5 hover:border-l-emerald-600 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
                <Zap size={20} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">[THEN ACTION] PIPELINE ROUTING</div>
                <div className="text-sm font-semibold text-slate-900">Generate Bedrock Email Draft & Route to Action Queue</div>
              </div>
            </div>
          </Card>

          {/* Add block button */}
          <button className="mt-8 h-10 w-10 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition-all shadow-sm">
            <Plus size={20} />
          </button>
          
        </div>
      </div>
    </div>
  );
}
