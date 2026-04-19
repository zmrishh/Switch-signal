import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Copy, Check, Sparkles, Building2, UserCircle2 } from 'lucide-react';
import { Card, Badge, Button } from './ui.jsx';

export default function AgentResultView() {
  const [copied, setCopied] = useState(false);

  const mockEmail = `Hi [Name],

I noticed your lead CRM admin recently moved on, and you are actively hiring a HubSpot specialist. 

If Acme Corp is evaluating a migration away from Salesforce right now, I'd love to show you how our tool accelerates that data transfer by 80% with zero downtime.

Best,
Your Name`;

  const handleCopy = () => {
    navigator.clipboard.writeText(mockEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-3xl mx-auto pt-12 pb-24 px-4"
    >
      <Card className="overflow-hidden border-slate-200/80 shadow-lg shadow-indigo-900/5">
        
        {/* Header Alert area */}
        <div className="bg-white px-8 py-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
                High Intent Lead Detected
              </h2>
              <div className="flex items-center gap-2 mt-1 text-slate-500 font-medium">
                <Building2 size={16} /> 
                <span>Acme Corp</span>
              </div>
            </div>
          </div>
          
          <Badge variant="success" className="px-3 py-1.5 text-[13px] bg-emerald-100 text-emerald-800 border border-emerald-200 w-fit">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 shrink-0"></span>
            95% Switch Probability
          </Badge>
        </div>

        {/* AI Rationale Block */}
        <div className="px-8 py-6 bg-slate-50 border-b border-slate-100">
          <div className="flex items-start gap-3">
            <Sparkles className="text-indigo-600 mt-0.5 shrink-0" size={20} />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-slate-900 mb-2 uppercase tracking-wider">AI Rationale</h3>
              <blockquote className="text-slate-700 italic leading-relaxed text-[15px] border-l-2 border-indigo-200 pl-4 py-1">
                "Detected simultaneous departure of legacy Salesforce Admin and a new active job posting for a HubSpot Migration Specialist."
              </blockquote>
            </div>
          </div>
        </div>

        {/* Email Draft Payload */}
        <div className="px-8 py-8 bg-white">
          <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider flex items-center gap-2">
            Suggested Action: Outbound Draft
          </h3>
          
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            {/* Email Header */}
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex flex-col gap-2 relative">
              <div className="flex items-center text-sm">
                <span className="w-12 text-slate-400 font-medium">To:</span>
                <span className="text-slate-900 flex items-center gap-1.5 bg-slate-200/50 px-2 rounded-md"><UserCircle2 size={14}/> vp.sales@acmecorp.com</span>
              </div>
              <div className="flex items-center text-sm">
                <span className="w-12 text-slate-400 font-medium">Subj:</span>
                <span className="text-slate-900 font-semibold truncate">Evaluating HubSpot Migration?</span>
              </div>
            </div>
            
            {/* Email Body */}
            <div className="p-4 bg-white relative">
              <textarea 
                className="w-full min-h-[220px] resize-none outline-none text-[15px] leading-relaxed text-slate-700 bg-transparent"
                defaultValue={mockEmail}
                readOnly
              />
              
              <div className="absolute right-4 bottom-4">
                <Button 
                  variant="outline" 
                  className="font-semibold shadow-sm text-[13px] h-9 px-3 gap-2 bg-white/80 backdrop-blur-sm"
                  onClick={handleCopy}
                >
                  {copied ? <Check size={16} className="text-emerald-600"/> : <Copy size={16} />}
                  {copied ? "Copied!" : "Copy to Clipboard"}
                </Button>
              </div>
            </div>
          </div>
        </div>

      </Card>
    </motion.div>
  );
}
