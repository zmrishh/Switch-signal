import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, CheckCircle2, Loader2 } from 'lucide-react';
import { Card, Button } from './ui.jsx';

export default function OnboardingView({ onComplete }) {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleConnect = async () => {
    setIsAuthenticating(true);
    // Simulate API call
    setTimeout(() => {
      setIsAuthenticating(false);
      setShowSuccess(true);
      
      // Auto-advance after showing success
      setTimeout(() => {
        onComplete();
      }, 1500);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex w-full flex-col items-center justify-center min-h-[calc(100vh-80px)] pt-12 pb-24 px-4"
    >
      <div className="w-full max-w-md">
        <Card className="px-8 py-10 text-center flex flex-col items-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Database size={32} />
          </div>
          
          <h2 className="mb-2 text-2xl font-semibold tracking-tight text-slate-900">
            Step 1: Connect CRM
          </h2>
          
          <p className="mb-8 text-slate-500 leading-relaxed">
            Sync your CRM to identify 'Closed Lost' accounts for tracking. We'll automatically build the monitoring list.
          </p>

          <Button 
            className="w-full h-11 text-[15px]" 
            onClick={handleConnect}
            disabled={isAuthenticating || showSuccess}
          >
            {isAuthenticating ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Authenticating...
              </>
            ) : showSuccess ? (
              <>
                <CheckCircle2 className="mr-2 h-5 w-5" />
                Connected
              </>
            ) : (
              <>
                <Database className="mr-2 h-5 w-5" />
                Connect Salesforce
              </>
            )}
          </Button>

          {/* Toast Notification (In-card for demo purposes) */}
          <AnimatePresence>
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                className="mt-6 w-full rounded-lg bg-emerald-50 p-4 text-sm font-medium text-emerald-800 border border-emerald-200 flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={16} />
                Successfully synced 500 'Closed Lost' accounts
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </motion.div>
  );
}
