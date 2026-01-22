import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import { useTasks } from '../context/TaskContext';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { activeTask } = useTasks();

  return (
    <div className="relative flex flex-col h-full w-full">
      {/* Header */}
      <div className="flex items-center justify-between p-6 pt-8 z-20 w-full shrink-0">
        <Link to="/mood" className="group flex items-center justify-center p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200">
          <span className="material-symbols-outlined text-[28px] text-slate-600 dark:text-white/90 group-hover:scale-110 transition-transform">mood</span>
        </Link>
        <div className="text-xs font-semibold tracking-[0.2em] text-slate-400 dark:text-white/40 uppercase">FocusDrop</div>
        <div className="w-10"></div>
      </div>

      {/* Main Card Area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 w-full z-20 pb-4 overflow-y-auto no-scrollbar">
        <div className="w-full relative group max-w-sm mx-auto">
          {/* Main Task Card */}
          <div className="flex flex-col items-stretch justify-start rounded-3xl shadow-xl shadow-black/5 dark:shadow-black/20 bg-surface-light dark:bg-surface-dark overflow-hidden transform transition-transform duration-500 hover:scale-[1.01] border border-transparent dark:border-white/5 min-h-[400px]">
            
            {activeTask ? (
                <>
                {/* Image Header */}
                <div className="w-full aspect-[4/3] relative bg-slate-100 dark:bg-slate-800">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB3kkGFMVVmxFleXjGqIzvwDivoEP6cVzdEL6kCl2zAqplcxw2Ys0d08wFygAqFx2Co91Pj-Fg5E4f38b1u7YZyiDZznenxn7uqNOl8VFoBhtaiJL2PqSv9GPCbrXy6gKrECirn7KrJ61V8l_bsxcQf7IAp8vPfgp688SS94U8-ypsFsLLZlp0mBAPtspMbaN5BZEbonl6-h06M_EVsdCrrrILO9PifZCIOJkvXT71ATnZeS8wbLyEeY4xuHnJCIltcPgDGTj1yrO8")' }}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-surface-light via-transparent to-transparent dark:from-surface-dark dark:via-transparent dark:to-transparent opacity-90"></div>
                <div className="absolute top-4 right-4 bg-background-light/90 dark:bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-primary">Current Focus</span>
                </div>
                </div>

                {/* Content */}
                <div className="flex w-full grow flex-col items-center justify-center gap-6 p-6 pt-2 pb-8 text-center">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-800 dark:text-white line-clamp-3">
                    {activeTask.title}
                    </h1>
                    <p className="text-slate-500 dark:text-white/60 text-sm font-medium line-clamp-2">
                    {activeTask.description || `${activeTask.durationMinutes} minute focus session.`}
                    </p>
                </div>

                {/* Action Button */}
                <div className="w-full pt-2">
                    <button 
                    onClick={() => navigate('/timer')}
                    className="group/btn relative w-full flex items-center justify-center overflow-hidden rounded-2xl h-14 px-6 bg-primary hover:bg-primary/90 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-primary/20 text-primary-content"
                    >
                    <div className="flex items-center gap-2 font-bold text-base leading-normal">
                        <span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>timer</span>
                        <span>Start {activeTask.durationMinutes}m Session</span>
                    </div>
                    <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
                    </button>
                </div>

                {/* Secondary Actions Row */}
                <div className="flex items-center justify-center gap-4 w-full pt-2">
                    <button 
                    onClick={() => navigate('/breakdown')}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                    >
                    <span className="material-symbols-outlined text-sm text-slate-500 dark:text-slate-400">auto_awesome</span>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Breakdown</span>
                    </button>
                    <button 
                    onClick={() => navigate('/body-double')}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                    >
                    <span className="material-symbols-outlined text-sm text-slate-500 dark:text-slate-400">groups</span>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Body Double</span>
                    </button>
                </div>
                </div>
                </>
            ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center h-full min-h-[400px]">
                    <div className="mb-6 rounded-full bg-slate-100 dark:bg-white/5 p-6 animate-pulse-slow">
                        <span className="material-symbols-outlined text-5xl text-slate-300 dark:text-white/20">check_circle</span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">All Caught Up</h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-[200px]">Your focus queue is empty. Ready for something new?</p>
                    <button 
                        onClick={() => navigate('/add-task')}
                        className="w-full py-4 rounded-xl bg-primary text-primary-content font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors"
                    >
                        Add New Task
                    </button>
                </div>
            )}
          </div>
          
          {/* Stack effect */}
          <div className="absolute -z-10 top-4 left-4 right-4 h-full bg-surface-light/50 dark:bg-surface-dark/40 rounded-3xl scale-95 translate-y-2 blur-[1px]"></div>
        </div>

        {/* Skip Button */}
        <div className="flex px-4 py-6 justify-center w-full">
            {activeTask && (
                <button 
                    onClick={() => navigate('/add-task')}
                    className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-xl h-10 px-6 bg-transparent hover:bg-black/5 dark:hover:bg-white/5 text-slate-400 dark:text-white/40 hover:text-slate-600 dark:hover:text-white transition-colors duration-200 text-sm font-bold leading-normal tracking-[0.015em]"
                >
                    <span className="truncate">Change Task</span>
                </button>
            )}
        </div>
      </div>
      
      {/* Floating Action Button */}
      <button
        onClick={() => navigate('/add-task')}
        className="absolute right-6 bottom-24 z-30 flex size-14 items-center justify-center rounded-full bg-primary text-primary-content shadow-lg shadow-primary/30 transition-transform hover:scale-110 active:scale-90"
        aria-label="Add Task"
      >
        <span className="material-symbols-outlined text-3xl font-bold">add</span>
      </button>

      <BottomNav />
    </div>
  );
};

export default Home;