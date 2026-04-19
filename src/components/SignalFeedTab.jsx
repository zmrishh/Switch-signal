import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Send, Search, Filter, Activity } from 'lucide-react';
import { Card, Button, Badge } from './ui.jsx';

export default function SignalFeedTab({ leads, setLeads, recipeReady }) {
  const [injecting, setInjecting] = useState(false);

  const handleInject = () => {
    setInjecting(true);
    setTimeout(() => {
      setInjecting(false);
      setLeads([
        {
          id: Date.now(),
          company: 'Acme Corp',
          score: 95,
          signal: 'Simultaneous departure of Salesforce Admin and job posting for HubSpot',
          date: 'Just now'
        },
        ...leads
      ]);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-6xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 pb-5 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Signal Feed</h2>
          <p className="text-slate-500 text-sm mt-2">High-intent leads identified by the Bedrock reasoning engine.</p>
        </div>

        {/* The Developer Hack Injector */}
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <div className="hidden md:flex items-center gap-1.5 text-[11px] font-mono text-indigo-700 bg-indigo-50 px-2.5 py-1.5 rounded border border-indigo-100 shadow-sm">
            <Terminal size={14} /> DEMO MODE
          </div>
          <Button 
            variant="outline" 
            className="border-indigo-200 text-indigo-700 bg-white hover:bg-indigo-50 shadow-sm h-9 px-4 font-semibold text-sm"
            onClick={handleInject}
            disabled={!recipeReady || injecting}
          >
            {injecting ? (
              <span className="flex items-center text-indigo-600">
                <span className="animate-pulse mr-2 h-2 w-2 rounded-full bg-indigo-600"></span>
                Bedrock Reasoning...
              </span>
            ) : (
              <>
                <Send size={15} className="mr-2" /> 
                {recipeReady ? "Inject Mock Crustdata Signal" : "Configure Recipe First"}
              </>
            )}
          </Button>
        </div>
      </div>

      <Card className="w-full bg-white overflow-hidden shadow-sm flex flex-col border-slate-200">
        {/* Table Toolbar */}
        <div className="px-5 py-4 border-b border-slate-200 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-auto">
            {/* Fixed overlapping search icon */}
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input 
              type="text" 
              placeholder="Search leads..." 
              className="h-10 w-full sm:w-72 rounded-md border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
            />
          </div>
          <Button variant="outline" className="h-10 px-4 text-slate-600 gap-2 border-slate-200 bg-white w-full sm:w-auto font-medium shadow-sm">
            <Filter size={16} /> Filters
          </Button>
        </div>

        {/* Table Area */}
        <div className="w-full overflow-x-auto min-h-[400px]">
          <table className="w-full text-sm text-left text-slate-700">
            <thead className="text-[11px] text-slate-500 uppercase tracking-widest font-bold bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold">Company</th>
                <th className="px-6 py-4 font-semibold w-32">Intent Score</th>
                <th className="px-6 py-4 font-semibold">Primary Signal</th>
                <th className="px-6 py-4 text-right font-semibold">Detected</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {leads.length === 0 ? (
                  <motion.tr
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <td colSpan={4} className="px-6 py-32 text-center relative">
                      {/* Fixed empty state UI */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                         <Activity size={240} />
                      </div>
                      <div className="flex flex-col items-center justify-center text-slate-500 relative z-10">
                        <div className="h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center mb-4 overflow-hidden border border-slate-200">
                          <Activity size={24} className="text-slate-400" />
                        </div>
                        <p className="text-base font-semibold text-slate-900 mb-2">No signals detected yet</p>
                        <p className="text-sm max-w-[280px] text-center leading-relaxed">
                          {recipeReady 
                            ? "Agent is active and listening for Crustdata webhooks on your target accounts." 
                            : "Configure your Intent Recipe and Integrations to begin tracking."}
                        </p>
                      </div>
                    </td>
                  </motion.tr>
                ) : (
                  leads.map((lead) => (
                    <motion.tr 
                      key={lead.id}
                      initial={{ opacity: 0, y: -5, backgroundColor: '#f0fdf4' }}
                      animate={{ opacity: 1, y: 0, backgroundColor: '#ffffff' }}
                      transition={{ duration: 0.5 }}
                      className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors group"
                    >
                      <td className="px-6 py-5 font-bold text-slate-900">
                        {lead.company}
                      </td>
                      <td className="px-6 py-5">
                        <Badge variant="success" className="bg-emerald-100 text-emerald-800 border-emerald-200 font-bold px-2 py-1">
                          {lead.score}%
                        </Badge>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-start gap-2">
                          <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0 shadow-[0_0_8px_rgba(99,102,241,0.6)]"></div>
                          <span className="text-slate-600 leading-snug">{lead.signal}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-right tabular-nums text-slate-500 font-medium whitespace-nowrap">
                        {lead.date}
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  );
}
