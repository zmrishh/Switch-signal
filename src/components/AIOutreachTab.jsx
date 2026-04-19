import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Sparkles, Building2, UserCircle2, MailX } from 'lucide-react';
import { Card, Button } from './ui.jsx';

export default function AIOutreachTab({ leads, recipe }) {
  const [copied, setCopied] = useState(false);

  // Fallback defaults if recipe isn't fully defined when demoing
  const targetReplaced = recipe?.replace || 'Salesforce';
  const targetProduct = recipe?.sell || 'HubSpot';
  const targetBuyer = recipe?.buyer || 'CRM Admin';

  const mockEmail = `Hi [Name],

I noticed your lead CRM admin recently moved on, and you are actively hiring a ${targetProduct} specialist. 

If Acme Corp is evaluating a migration away from ${targetReplaced} right now, I'd love to show you how our tool accelerates that data transfer by 80% with zero downtime.

Best,
Your Name`;

  const handleCopy = () => {
    navigator.clipboard.writeText(mockEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!leads || leads.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="w-full flex flex-col items-center justify-center py-32 px-4 text-center max-w-lg mx-auto"
      >
        <div className="h-20 w-20 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-400 border border-slate-200">
          <MailX size={40} />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">No drafts generated yet</h2>
        <p className="text-slate-500 text-sm max-w-sm mx-auto leading-relaxed mt-2">
          Agent has not intercepted any webhooks yet. Head to the Signal Feed and inject a mock signal to generate an outreach draft automatically.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-5">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">AI Outreach</h2>
          <p className="text-slate-500 text-sm mt-2">Contextual drafts built dynamically from intercepted signals.</p>
        </div>
        <div className="bg-gradient-to-r from-indigo-50 to-indigo-100/50 border border-indigo-100 text-indigo-700 text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-2 shadow-sm shrink-0 uppercase tracking-wider">
          <Sparkles size={14} className="text-indigo-500" />
          AWS Bedrock Active
        </div>
      </div>

      <Card className="overflow-hidden border-slate-200 shadow-md">
        
        {/* Header Area */}
        <div className="bg-white px-8 py-6 border-b border-slate-100 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500 border border-slate-200 shadow-sm shrink-0">
            <Building2 size={22} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-xl tracking-tight">Acme Corp</h3>
            <p className="text-xs text-slate-500 font-medium tracking-wide uppercase mt-1">Draft generated just now</p>
          </div>
        </div>

        {/* AI Rationale Block */}
        <div className="px-8 py-6 bg-slate-50/80 border-b border-slate-100">
          <div className="flex flex-col">
            <h3 className="text-[11px] font-bold text-slate-500 mb-3 uppercase tracking-widest flex items-center gap-1.5">
               Agent Reasoning Engine
            </h3>
            <blockquote className="text-slate-700 font-medium italic leading-relaxed text-sm border-l-[3px] border-indigo-500 pl-4 py-1.5 bg-white p-3 rounded-r shadow-sm">
              "Detected simultaneous departure of legacy {targetReplaced} Admin and new active job posting for {targetProduct} Migration Specialist. High probability of migration evaluation."
            </blockquote>
          </div>
        </div>

        {/* Email Draft Editor Panel */}
        <div className="p-8 bg-white">
          <div className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-indigo-600 focus-within:border-transparent transition-all">
            {/* Email Header */}
            <div className="bg-slate-50 px-5 py-4 border-b border-slate-200 space-y-3">
              <div className="flex items-center text-sm">
                <span className="w-14 text-slate-400 font-bold text-[10px] uppercase tracking-widest">To</span>
                <span className="text-slate-900 flex items-center gap-2 bg-white border border-slate-200 shadow-sm px-2.5 py-1 rounded text-xs font-semibold">
                  <UserCircle2 size={14} className="text-slate-400"/> vp.sales@acmecorp.com
                </span>
              </div>
              <div className="flex items-center text-sm">
                <span className="w-14 text-slate-400 font-bold text-[10px] uppercase tracking-widest">Subj</span>
                <span className="text-slate-900 font-bold text-sm tracking-tight">Evaluating {targetProduct} Migration?</span>
              </div>
            </div>
            
            {/* Email Body */}
            <div className="p-5 relative">
              <textarea 
                className="w-full min-h-[220px] resize-none outline-none text-[14px] leading-loose text-slate-700 placeholder-slate-400 bg-transparent font-medium"
                defaultValue={mockEmail}
              />
              
              <div className="absolute right-5 bottom-5">
                <Button 
                  variant="outline" 
                  className="font-bold text-xs h-9 px-4 gap-2 bg-white hover:bg-slate-50 border-slate-200 shadow-sm"
                  onClick={handleCopy}
                >
                  {copied ? <Check size={16} className="text-emerald-600"/> : <Copy size={16} className="text-slate-400"/>}
                  {copied ? "Copied to clipboard" : "Copy Draft"}
                </Button>
              </div>
            </div>
          </div>
        </div>

      </Card>
    </motion.div>
  );
}
