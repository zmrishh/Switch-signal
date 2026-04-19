import React, { useState } from 'react';
import { Card, Badge, ProgressBar, Drawer, Button } from '../components/ui.jsx';
import { Target, ArrowRight, BrainCircuit, History } from 'lucide-react';

export default function AccountRadar({ accounts, navigateToActionQueue }) {
  const [selectedAccount, setSelectedAccount] = useState(null);

  const getBadgeVariant = (status) => {
    if (status === 'High Intent') return 'high';
    if (status === 'Monitoring') return 'monitor';
    return 'default';
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 flex flex-col h-full">
      
      {/* Header */}
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Account Radar</h1>
          <p className="text-sm text-slate-500 mt-1">Target accounts prioritized by operational shift probability.</p>
        </div>
      </div>

      <Card className="w-full flex-1 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left cursor-default">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4 w-48">Signal Strength</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Incumbent Tech</th>
                <th className="px-6 py-4 text-right">Est. Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {accounts.map((account) => (
                <tr 
                  key={account.id} 
                  onClick={() => setSelectedAccount(account)}
                  className="hover:bg-indigo-50/50 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {account.companyName}
                    </div>
                    <div className="text-xs text-slate-500 truncate max-w-[200px] mt-1">
                      {account.timelineEvents[account.timelineEvents.length - 1].event}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold tabular-nums text-slate-700 w-8">{account.probabilityScore}%</span>
                      <ProgressBar value={account.probabilityScore} className="max-w-[100px]" />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={getBadgeVariant(account.status)}>
                      {account.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-600">
                    {account.incumbentTech}
                  </td>
                  <td className="px-6 py-4 text-right tabular-nums text-slate-600 font-semibold">
                    {account.pipelineValue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Detail Slide-out Drawer */}
      <Drawer 
        isOpen={!!selectedAccount} 
        onClose={() => setSelectedAccount(null)}
        title={
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-slate-100 rounded border border-slate-200 flex items-center justify-center text-slate-600">
              <Target size={18} />
            </div>
            <span>{selectedAccount?.companyName}</span>
            <Badge variant={getBadgeVariant(selectedAccount?.status)} className="ml-2 text-xs">
              {selectedAccount?.probabilityScore}% Score
            </Badge>
          </div>
        }
      >
        {selectedAccount && (
          <div className="space-y-8 pb-10">
            
            {/* Tech Shift summary */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center gap-4 text-sm font-semibold text-slate-700">
               <span>Replacing: <span className="text-slate-500 line-through">{selectedAccount.incumbentTech}</span></span>
               <ArrowRight size={16} className="text-indigo-400" />
               <span>Target: <span className="text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">{selectedAccount.targetTech}</span></span>
            </div>

            {/* AI Reasoning */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <BrainCircuit size={14} className="text-indigo-500" /> 
                Bedrock AI Assessment
              </h3>
              <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl">
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  {selectedAccount.rationale}
                </p>
              </div>
            </div>

            {/* Vertical Timeline Stepper */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <History size={14} className="text-slate-400" /> 
                Signal Timeline
              </h3>
              
              <div className="relative pl-6 space-y-6 before:absolute before:inset-y-0 before:left-[11px] before:w-0.5 before:bg-slate-200">
                {selectedAccount.timelineEvents.map((event, idx) => (
                  <div key={idx} className="relative">
                    {/* Node */}
                    <div className={`absolute -left-6 h-2.5 w-2.5 rounded-full border-2 border-white ring-2 z-10 ${
                      idx === selectedAccount.timelineEvents.length - 1 ? 'bg-indigo-500 ring-indigo-100' : 'bg-slate-300 ring-transparent'
                    }`}></div>
                    
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-400 mb-1">{event.date}</span>
                      <span className="text-sm font-medium text-slate-800">{event.event}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Area */}
            <div className="pt-6 border-t border-slate-200">
              <Button 
                variant="primary" 
                className="w-full shadow-md"
                onClick={() => {
                  setSelectedAccount(null);
                  navigateToActionQueue();
                }}
              >
                View Drafted Outreach
              </Button>
            </div>

          </div>
        )}
      </Drawer>

    </div>
  );
}
