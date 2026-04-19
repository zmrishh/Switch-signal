import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, CheckCircle2, Cloud, Code, LogIn } from 'lucide-react';
import { Card, Button } from './ui.jsx';

export default function IntegrationsTab({ isConnected, setIsConnected }) {
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleConnect = () => {
    setIsAuthenticating(true);
    setTimeout(() => {
      setIsAuthenticating(false);
      setIsConnected(true);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-5xl mx-auto"
    >
      <div className="mb-8 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-5">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Data Sources</h2>
          <p className="text-slate-500 text-sm mt-2">Connect your CRM and external data streams to identify target accounts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Salesforce Connect */}
        <Card className="flex flex-col bg-white overflow-hidden border-slate-200 hover:border-slate-300 transition-colors">
          <div className="p-6 flex-1 flex flex-col items-start">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 shadow-sm">
              <Cloud size={28} />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Salesforce CRM</h3>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed flex-1">
              Sync your CRM to track organizational movements within 'Closed Lost' and past customer accounts automatically.
            </p>
          </div>
          <div className="p-4 bg-slate-50 border-t border-slate-100">
            <Button 
              className="w-full h-10 font-medium"
              variant={isConnected ? "outline" : "primary"}
              onClick={handleConnect}
              disabled={isAuthenticating || isConnected}
            >
              {isAuthenticating ? (
                'Authenticating...'
              ) : isConnected ? (
                <>
                  <CheckCircle2 size={16} className="text-emerald-600 mr-2" />
                  <span className="text-slate-900 font-semibold">Ready: 500 Accounts Synced</span>
                </>
              ) : (
                <>
                  <LogIn size={16} className="mr-2" /> Connect Salesforce
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Static Crustdata (Always on for demo) */}
        <Card className="flex flex-col bg-white overflow-hidden border-indigo-200 relative shadow-sm hover:shadow transition-all">
          <div className="absolute top-0 right-0 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg shadow-sm uppercase tracking-wider">
            Active Core Stream
          </div>
          <div className="p-6 flex-1 flex flex-col items-start">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-sm relative group">
              <Code size={28} />
              <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 border-2 border-white"></div>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Crustdata Webhooks</h3>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed flex-1">
              Real-time feed of employee movement, role changes, and technical job postings tracked globally.
            </p>
          </div>
          <div className="p-4 bg-slate-50 border-t border-slate-100">
            <Button className="w-full h-10 text-emerald-800 border-emerald-200 bg-emerald-50 hover:bg-emerald-50 pointer-events-none font-medium">
              <CheckCircle2 size={16} className="mr-2 text-emerald-600" />
              Monitoring Signal Stream
            </Button>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
