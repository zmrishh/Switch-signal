import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, Terminal, Send } from 'lucide-react';
import { Card, Button } from './ui.jsx';

export default function ActiveMonitorView({ onSignalIntercepted }) {
  const [injecting, setInjecting] = useState(false);

  const handleInject = () => {
    setInjecting(true);
    setTimeout(() => {
      onSignalIntercepted();
    }, 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-5xl mx-auto pt-16 px-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Section: Active Monitor Radar */}
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl bg-white border border-slate-200 shadow-sm min-h-[400px] relative overflow-hidden">
          
          {/* Subtle radar rings */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
            <div className="absolute h-[300px] w-[300px] rounded-full border-[1px] border-indigo-200 animate-ping" style={{ animationDuration: '4s' }}></div>
            <div className="absolute h-[200px] w-[200px] rounded-full border-[1px] border-indigo-300 animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
            <div className="absolute h-[100px] w-[100px] rounded-full border-[1px] border-indigo-400"></div>
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 shadow-sm border border-indigo-100">
              <Radio size={32} className="animate-pulse" />
            </div>
            
            <h2 className="mb-3 text-2xl font-bold tracking-tight text-slate-900">
              Agent Active
            </h2>
            
            <p className="text-slate-500 font-medium max-w-[280px]">
              📡 Tracking 500 Accounts.<br/>
              Listening to webhooks for critical operational shifts...
            </p>
          </div>
        </div>

        {/* Right Section: Hackathon Injector Panel */}
        <div className="flex flex-col h-full">
          <Card className="h-full border-dashed border-2 border-indigo-200 bg-indigo-50/50 flex flex-col">
            <div className="p-8 flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-100 text-indigo-700 rounded-lg">
                  <Terminal size={20} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Hackathon Demo Injector
                </h3>
              </div>
              
              <p className="text-slate-600 text-sm mb-8 leading-relaxed">
                Simulate a live Crustdata webhook for Acme Corp. This forces an operational signal (hiring/churn) into the reasoning engine to demonstrate the flow.
              </p>

              {injecting ? (
                <div className="rounded-md bg-slate-900 p-4 font-mono text-xs text-emerald-400 w-full mb-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50"></div>
                  <p className="mb-2 opacity-80">{`> Intercepting incoming webhook data...`}</p>
                  <p className="mb-2 opacity-90">{`> Parsing payload from Crustdata...`}</p>
                  <p className="text-emerald-300 font-semibold">{`> Signal intercepted.`}</p>
                  <p className="mt-2 text-indigo-300 animate-pulse">{`> AWS Bedrock reasoning engine evaluating...`}</p>
                </div>
              ) : (
                <div className="h-[120px]"></div> /* Placeholder to keep height stable */
              )}

              <div className="mt-auto">
                <Button 
                  className="w-full shadow-md hover:shadow-lg transition-all"
                  onClick={handleInject}
                  disabled={injecting}
                >
                  {injecting ? (
                    'Processing Signal...'
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Inject Real-Time Signal
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>
        </div>

      </div>
    </motion.div>
  );
}
