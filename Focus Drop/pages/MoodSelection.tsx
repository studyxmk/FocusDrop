import React from 'react';
import { useNavigate } from 'react-router-dom';

const MoodSelection: React.FC = () => {
  const navigate = useNavigate();

  const handleSelect = (mood: string) => {
    // In a real app, save to context
    console.log("Selected mood:", mood);
    navigate('/');
  };

  return (
    <div className="flex flex-col h-full w-full justify-between p-4 pt-6">
      <div className="flex flex-col w-full">
        <div className="flex items-center justify-end pb-4">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center justify-center rounded-full h-10 px-4 transition-transform active:scale-95 group"
          >
            <p className="text-primary text-base font-bold tracking-wide opacity-80 group-hover:opacity-100 transition-opacity">Skip</p>
          </button>
        </div>
        <h1 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight px-4 text-center pb-8 max-w-sm mx-auto">
          How is your brain feeling right now?
        </h1>
      </div>

      <div className="flex flex-col gap-4 w-full flex-1 justify-center px-2">
        {/* Option 1 */}
        <button onClick={() => handleSelect('brain-dead')} className="group w-full text-left relative overflow-hidden rounded-xl bg-surface-light dark:bg-surface-dark p-1 shadow-sm transition-all hover:shadow-md active:scale-[0.98] border border-transparent hover:border-slate-400 dark:hover:border-slate-600 ring-1 ring-black/5 dark:ring-white/5">
          <div className="flex items-center justify-between gap-4 p-4 rounded-lg bg-slate-50 dark:bg-surface-dark-hover group-hover:bg-slate-100 dark:group-hover:bg-[#2d3134] transition-colors h-24">
            <div className="flex flex-col gap-1">
              <p className="text-slate-900 dark:text-gray-200 text-lg font-bold">Brain Dead</p>
              <p className="text-slate-500 dark:text-gray-400 text-sm font-medium">Low energy tasks only</p>
            </div>
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-slate-200 dark:bg-[#353a3d] text-3xl shadow-inner">
              😵
            </div>
          </div>
        </button>

        {/* Option 2 */}
        <button onClick={() => handleSelect('okay')} className="group w-full text-left relative overflow-hidden rounded-xl bg-surface-light dark:bg-surface-dark p-1 shadow-sm transition-all hover:shadow-md active:scale-[0.98] border border-transparent hover:border-blue-400 dark:hover:border-blue-600 ring-1 ring-black/5 dark:ring-white/5">
          <div className="flex items-center justify-between gap-4 p-4 rounded-lg bg-blue-50/50 dark:bg-[#152335] group-hover:bg-blue-50 dark:group-hover:bg-[#1b2d44] transition-colors h-24">
            <div className="flex flex-col gap-1">
              <p className="text-slate-900 dark:text-blue-50 text-lg font-bold">Okay</p>
              <p className="text-blue-600 dark:text-blue-400 text-sm font-medium">Ready for normal work</p>
            </div>
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-[#253a55] text-3xl shadow-inner">
              😐
            </div>
          </div>
        </button>

        {/* Option 3 */}
        <button onClick={() => handleSelect('hyperfocus')} className="group w-full text-left relative overflow-hidden rounded-xl bg-surface-light dark:bg-surface-dark p-1 shadow-md hover:shadow-[0_0_20px_-5px_rgba(249,115,22,0.3)] transition-all active:scale-[0.98] border border-transparent hover:border-orange-400 dark:hover:border-orange-600 ring-1 ring-black/5 dark:ring-white/5">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-100/20 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 transition-transform ease-in-out pointer-events-none z-0"></div>
          <div className="relative z-10 flex items-center justify-between gap-4 p-4 rounded-lg bg-orange-50/50 dark:bg-[#2c1b12] group-hover:bg-orange-50 dark:group-hover:bg-[#3d2518] transition-colors h-24">
            <div className="flex flex-col gap-1">
              <p className="text-slate-900 dark:text-orange-50 text-lg font-bold">Hyperfocus</p>
              <p className="text-orange-600 dark:text-orange-400 text-sm font-medium">Let's tackle the big stuff</p>
            </div>
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-orange-100 dark:bg-[#4a2e1f] text-3xl shadow-inner relative overflow-hidden">
               <div className="absolute inset-0 bg-orange-400/10 rounded-full animate-pulse"></div>
               🔥
            </div>
          </div>
        </button>
      </div>

      <div className="p-8 pb-10 text-center w-full">
        <p className="text-slate-500 dark:text-gray-400 text-sm font-medium tracking-wide">I'll pick something that fits your energy.</p>
      </div>
    </div>
  );
};

export default MoodSelection;
