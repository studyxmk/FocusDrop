import React from 'react';
import { useNavigate } from 'react-router-dom';

const Breakdown: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full w-full relative">
      <header className="pt-8 pb-4 px-6 flex items-center justify-between w-full z-10">
        <button onClick={() => navigate('/')} className="p-2 -ml-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
            <span className="material-icons-round text-2xl">arrow_back</span>
        </button>
        <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">AI Breakdown</span>
        <button onClick={() => navigate('/')} className="p-2 -mr-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
            <span className="material-icons-round text-2xl">close</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col px-6 w-full relative pb-8 overflow-y-auto no-scrollbar">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-0 w-64 h-64 bg-accent-lavender/20 dark:bg-accent-lavender/10 rounded-full blur-[80px] -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-40 right-0 w-72 h-72 bg-accent-yellow/20 dark:bg-accent-yellow/5 rounded-full blur-[80px] -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>

        <div className="mt-8 text-center relative z-20">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 dark:bg-white/5 border border-gray-100 dark:border-white/10 mb-4 backdrop-blur-sm">
                <span className="material-icons-round text-base text-gray-400">flag</span>
                <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">The Big Goal</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white leading-tight mb-2">Clean the Kitchen</h1>
        </div>

        {/* AI Processing Visual */}
        <div className="relative py-12 flex justify-center items-center z-10">
            <div className="absolute top-0 w-px h-1/2 bg-gradient-to-b from-gray-300 dark:from-white/20 to-transparent"></div>
            <div className="absolute w-48 h-48 bg-accent-lavender/20 rounded-full blur-[40px] animate-pulse"></div>
            <div className="absolute w-32 h-32 bg-primary/20 rounded-full blur-[30px] animate-pulse delay-75"></div>
            
            <div className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-white to-gray-50 dark:from-surface-dark dark:to-gray-800 shadow-[0_0_50px_rgba(216,180,254,0.4)] border border-white/40 dark:border-white/10 flex items-center justify-center ring-4 ring-white/20 dark:ring-white/5 backdrop-blur-xl">
                <span className="material-symbols-outlined text-4xl text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent-lavender animate-pulse" style={{fontVariationSettings: "'FILL' 1"}}>auto_awesome</span>
            </div>
            
            <div className="absolute bottom-0 w-px h-1/2 bg-gradient-to-t from-gray-300 dark:from-white/20 to-transparent"></div>
        </div>

        {/* Steps List */}
        <div className="flex-1 flex flex-col justify-start gap-4 relative z-20">
            <div className="w-full bg-primary/10 dark:bg-primary/5 border border-primary/20 backdrop-blur-md rounded-3xl p-5 flex items-center gap-5 shadow-lg shadow-primary/5 hover:scale-[1.02] transition-transform">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/70 dark:bg-primary/20 flex items-center justify-center text-primary font-bold text-lg shadow-sm">1</div>
                <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100">Clear the counter</h3>
                </div>
                <span className="material-icons-round text-primary/40">check_circle_outline</span>
            </div>

            <div className="w-full bg-accent-lavender/15 dark:bg-accent-lavender/10 border border-accent-lavender/20 backdrop-blur-md rounded-3xl p-5 flex items-center gap-5 shadow-lg shadow-accent-lavender/5 hover:scale-[1.02] transition-transform">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/70 dark:bg-accent-lavender/20 flex items-center justify-center text-accent-lavender font-bold text-lg shadow-sm">2</div>
                <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100">Put away 5 items</h3>
                </div>
                <span className="material-icons-round text-accent-lavender/40">check_circle_outline</span>
            </div>

            <div className="w-full bg-accent-yellow/15 dark:bg-accent-yellow/10 border border-accent-yellow/20 backdrop-blur-md rounded-3xl p-5 flex items-center gap-5 shadow-lg shadow-accent-yellow/5 hover:scale-[1.02] transition-transform">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/70 dark:bg-accent-yellow/20 flex items-center justify-center text-yellow-600 dark:text-yellow-200 font-bold text-lg shadow-sm">3</div>
                <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100">Wipe one surface</h3>
                </div>
                <span className="material-icons-round text-accent-yellow/40">check_circle_outline</span>
            </div>
        </div>

        <div className="mt-8 pt-4 pb-safe">
            <button 
                onClick={() => navigate('/step')}
                className="w-full group relative flex items-center justify-center gap-3 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-background-dark font-bold text-lg py-5 px-6 rounded-2xl shadow-xl shadow-slate-200 dark:shadow-none transition-all active:scale-[0.98]"
            >
                <span>Start First Step</span>
                <span className="material-icons-round transition-transform group-hover:translate-x-1">arrow_forward</span>
            </button>
            <button className="w-full mt-3 py-3 text-sm font-medium text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
                Start over or Edit
            </button>
        </div>
      </main>
    </div>
  );
};

export default Breakdown;
