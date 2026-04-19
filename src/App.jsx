import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Data State
import { INITIAL_KPIS, INITIAL_ACCOUNTS, INITIAL_ACTION_QUEUE, RECENT_GLOBAL_SIGNALS } from './data/mockData.js';

// App Shell
import { Sidebar, TopHeader } from './components/AppShell.jsx';

// Views
import CommandCenter from './views/CommandCenter.jsx';
import AccountRadar from './views/AccountRadar.jsx';
import PlaybookBuilder from './views/PlaybookBuilder.jsx';
import ActionQueue from './views/ActionQueue.jsx';

// Simplified custom Toast implementation for the demo injector
function ToastNotification({ message }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-xl shadow-indigo-900/10 border border-slate-700 flex items-center gap-3 animate-fade-slide-up">
      <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState('command-center');
  
  // App Global State
  const [kpis, setKpis] = useState(INITIAL_KPIS);
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [actionQueue, setActionQueue] = useState(INITIAL_ACTION_QUEUE);
  
  const [toastMessage, setToastMessage] = useState('');
  const [isInjecting, setIsInjecting] = useState(false);

  // The Hackathon Demo Injector Logic
  const handleInjectSignal = () => {
    setIsInjecting(true);
    setToastMessage("Intercepting Crustdata webhook... Processing via Bedrock...");

    setTimeout(() => {
      // 1. Add new account to radar
      const newAccount = {
        id: "a_new",
        companyName: "TechNova",
        incumbentTech: "Google Cloud",
        targetTech: "AWS",
        probabilityScore: 99,
        pipelineValue: "$250k",
        status: "High Intent",
        timelineEvents: [
          { date: "Just now", event: "CTO publicly announced infrastructure pivot." },
          { date: "Just now", event: "Posted 3 jobs for AWS Cloud Architects." }
        ],
        rationale: "Major executive announcement coupled with immediate volume hiring uniquely confirms Google Cloud rip-and-replace."
      };
      setAccounts([newAccount, ...accounts]);

      // 2. Add new task to action queue
      const newTask = {
        id: "q_new",
        accountId: "a_new",
        companyName: "TechNova",
        subject: "AWS Infrastructure Transition",
        draft: "Hi [Name],\n\nI saw the CTO's recent announcement regarding the infrastructure pivot, alongside the new reqs for AWS Cloud Architects.\n\nSince TechNova is actively migrating off Google Cloud, I wanted to share how our platform ensures zero-downtime security posture mapping during GCP to AWS transitions.\n\nGot 10 minutes this week?",
        rationale: "Immediate outreach to capitalize on CTO's public Google Cloud -> AWS shift.",
        status: "pending"
      };
      setActionQueue([newTask, ...actionQueue]);

      // 3. Update Custom KPIs
      setKpis({
        pipelineDiscovered: "$1.65M", // Added $250k
        activeTransitions: kpis.activeTransitions + 1,
        playbooksFired: kpis.playbooksFired + 1
      });

      setToastMessage("Hot Lead Detected: TechNova. Draft added to Action Queue.");
      
      setTimeout(() => {
        setIsInjecting(false);
        setTimeout(() => setToastMessage(''), 3000);
      }, 3000);

    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 overflow-hidden">
      
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        handleInjectSignal={handleInjectSignal}
        isInjecting={isInjecting}
      />
      
      <div className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        <TopHeader />
        
        {/* Main Content Area */}
        <main className="flex-1 mt-14 overflow-y-auto p-8 bg-slate-50 relative">
          <AnimatePresence mode="wait">
            {currentView === 'command-center' && (
              <motion.div key="cc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                <CommandCenter kpis={kpis} accounts={accounts} globalSignals={RECENT_GLOBAL_SIGNALS} />
              </motion.div>
            )}
            
            {currentView === 'account-radar' && (
              <motion.div key="ar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                <AccountRadar accounts={accounts} navigateToActionQueue={() => setCurrentView('action-queue')} />
              </motion.div>
            )}
            
            {currentView === 'playbooks' && (
              <motion.div key="pb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                <PlaybookBuilder />
              </motion.div>
            )}
            
            {currentView === 'action-queue' && (
              <motion.div key="aq" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                <ActionQueue actionQueue={actionQueue} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Global Toast */}
      {toastMessage && <ToastNotification message={toastMessage} />}
      
    </div>
  );
}
