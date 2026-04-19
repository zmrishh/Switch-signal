import React from 'react';
import { Card, Badge } from '../components/ui.jsx';
import { Activity, GitMerge, Zap, ArrowUpRight } from 'lucide-react';

export default function CommandCenter({ kpis, accounts, globalSignals }) {
  // Sort accounts by probability to get top 3 risks
  const topRisks = [...accounts].sort((a, b) => b.probabilityScore - a.probabilityScore).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Revenue Intelligence Overview</h1>
        <p className="text-sm text-slate-500 mt-1">Today's snapshot of operational shifts across your target market.</p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 text-slate-600 mb-2">
            <Zap size={16} className="text-amber-500" />
            <h3 className="text-sm font-semibold">Pipeline Discovered</h3>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{kpis.pipelineDiscovered}</span>
            <span className="text-xs font-medium text-emerald-600 flex items-center bg-emerald-50 px-2 py-0.5 rounded-md mb-1 border border-emerald-100">
              <ArrowUpRight size={12} className="mr-1" /> +12% this week
            </span>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center gap-3 text-slate-600 mb-2">
            <GitMerge size={16} className="text-indigo-500" />
            <h3 className="text-sm font-semibold">Active Transitions</h3>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{kpis.activeTransitions}</span>
            <span className="text-xs font-medium text-slate-500 mb-1">Accounts undergoing change</span>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center gap-3 text-slate-600 mb-2">
            <Activity size={16} className="text-emerald-500" />
            <h3 className="text-sm font-semibold">Playbooks Fired</h3>
          </div>
          <div className="flex items-end gap-3">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{kpis.playbooksFired}</span>
            <span className="text-xs font-medium text-slate-500 mb-1">Total automated actions</span>
          </div>
        </Card>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2/3) - Data Table */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500">High-Risk Competitor Churn</h2>
          <Card className="w-full">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-6 py-3">Account</th>
                  <th className="px-6 py-3">Switch Score</th>
                  <th className="px-6 py-3">Tech Shift</th>
                  <th className="px-6 py-3 text-right">Est. Pipeline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {topRisks.map((account) => (
                  <tr key={account.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-900">{account.companyName}</td>
                    <td className="px-6 py-4">
                      <Badge variant={account.probabilityScore >= 80 ? 'high' : 'monitor'}>
                        {account.probabilityScore}%
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-xs font-medium">
                        <span className="text-slate-500 line-through">{account.incumbentTech}</span>
                        <span className="text-slate-400">→</span>
                        <span className="text-slate-900">{account.targetTech}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right tabular-nums text-slate-600 font-medium">
                      {account.pipelineValue}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        {/* Right Column (1/3) - Feed */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 flex items-center justify-between">
            Recent Global Signals
            <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </h2>
          <Card className="p-0 border-slate-200 divide-y divide-slate-100">
            {globalSignals.map((sig, i) => (
              <div key={i} className="px-5 py-4 hover:bg-slate-50/50 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-semibold text-slate-900 text-sm">{sig.company}</span>
                  <span className="text-xs text-slate-400 font-medium">{sig.time}</span>
                </div>
                <p className="text-xs text-slate-600 leading-snug">{sig.event}</p>
              </div>
            ))}
          </Card>
        </div>

      </div>
    </div>
  );
}
