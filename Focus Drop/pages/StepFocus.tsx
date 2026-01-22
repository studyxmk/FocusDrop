import React from 'react';
import { useNavigate } from 'react-router-dom';

const StepFocus: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full w-full relative">
       {/* Top Nav */}
       <header className="pt-12 pb-4 px-6 flex items-center justify-between w-full z-10">
          <button onClick={() => navigate('/breakdown')} className="p-2 -ml-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
              <span className="material-icons-round text-2xl">arrow_back</span>
          </button>
          <div className="flex items-center gap-2">
              <div className="h-1.5 w-16 bg-slate-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-1/5 rounded-full"></div>
              </div>
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Step 1 of 5</span>
          </div>
          <button className="p-2 -mr-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-2xl">more_vert</span>
          </button>
       </header>

       <main className="flex-1 flex flex-col px-6 w-full relative pb-8">
           {/* Blobs */}
           <div className="absolute top-20 left-0 w-64 h-64 bg-accent-lavender/20 dark:bg-accent-lavender/10 rounded-full blur-[80px] -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
           <div className="absolute bottom-40 right-0 w-72 h-72 bg-accent-yellow/20 dark:bg-accent-yellow/5 rounded-full blur-[80px] -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>

           {/* Context Card */}
           <div className="mt-4 mb-8">
               <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/60 dark:bg-surface-dark/40 border border-slate-100 dark:border-white/5 backdrop-blur-sm">
                   <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-gray-400">
                       <span className="material-icons-round text-xl">folder_open</span>
                   </div>
                   <div className="flex-1 min-w-0">
                       <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-primary/70 font-bold mb-0.5">Current Goal</p>
                       <h2 className="text-sm font-medium truncate opacity-90 text-slate-800 dark:text-white">Write Project Proposal</h2>
                   </div>
               </div>
           </div>

           {/* Hero Card */}
           <div className="flex-1 flex flex-col justify-center min-h-[360px]">
               <div className="relative group">
                   <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-accent-lavender/30 rounded-2xl blur opacity-60 dark:opacity-40"></div>
                   <div className="relative w-full bg-white dark:bg-surface-dark rounded-2xl p-8 shadow-xl border border-slate-100 dark:border-white/5 flex flex-col items-center text-center gap-6">
                       <div className="w-20 h-20 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-2 animate-pulse-slow">
                           <span className="material-symbols-outlined text-4xl text-primary" style={{fontVariationSettings: "'FILL' 1"}}>article</span>
                       </div>
                       <div className="space-y-4">
                           <h1 className="text-3xl md:text-4xl font-semibold leading-tight text-slate-900 dark:text-white">
                               Open a blank Google Doc
                           </h1>
                           <p className="text-slate-500 dark:text-gray-400 font-medium text-lg">
                               Just do this one thing.
                           </p>
                       </div>
                       <div className="mt-4 px-4 py-1.5 rounded-full bg-accent-yellow/20 dark:bg-accent-yellow/10 text-yellow-700 dark:text-yellow-200 text-xs font-bold tracking-wide">
                           ESTIMATED TIME: 2 MIN
                       </div>
                   </div>
               </div>
           </div>

           {/* Actions */}
           <div className="mt-auto pt-8 space-y-4">
               <button 
                   onClick={() => navigate('/timer')}
                   className="w-full group relative flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-primary-content font-bold text-lg py-5 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
               >
                   <span>Done! Next Step</span>
                   <span className="material-icons-round transition-transform group-hover:translate-x-1">arrow_forward</span>
               </button>
               <button className="w-full flex items-center justify-center gap-2 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 border border-slate-200 dark:border-accent-lavender/30 text-slate-600 dark:text-accent-lavender font-medium text-base py-4 px-6 rounded-xl transition-all">
                   <span className="material-symbols-outlined text-accent-lavender" style={{fontVariationSettings: "'FILL' 1"}}>auto_awesome</span>
                   <span>Too hard? AI Break it down</span>
               </button>
           </div>
       </main>
    </div>
  );
};

export default StepFocus;
