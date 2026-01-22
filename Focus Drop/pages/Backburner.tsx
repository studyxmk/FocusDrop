import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';

const Backburner: React.FC = () => {
  const navigate = useNavigate();
  const { backburnerTasks, activateTask } = useTasks();

  return (
    <div className="relative flex flex-col h-full w-full">
      <header className="sticky top-0 z-50 flex items-center justify-between bg-background-light/95 dark:bg-background-dark/95 px-4 py-4 backdrop-blur-md">
        <button onClick={() => navigate('/')} className="group flex size-12 items-center justify-center rounded-full text-slate-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all">
           <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">The Backburner</h2>
        <div className="size-12"></div>
      </header>

      <div className="flex-1 overflow-y-auto pb-24 no-scrollbar">
        <section className="flex flex-col px-6 pt-2 pb-6">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white mb-2">
                Paused Tasks
            </h1>
            <p className="text-base font-normal leading-relaxed text-slate-500 dark:text-slate-400">
                It's okay to take a break. Your tasks are safe here until you're ready to pick them up again.
            </p>
        </section>

        {/* Task List */}
        <section className="px-4 mb-8">
            <div className="mb-3 flex items-center gap-2 px-2">
                <span className="material-symbols-outlined text-primary text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>pause_circle</span>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">Queue ({backburnerTasks.length})</h3>
            </div>
            
            <div className="flex flex-col gap-3">
                {backburnerTasks.length === 0 ? (
                    <div className="p-8 text-center border-2 border-dashed border-slate-200 dark:border-white/10 rounded-2xl">
                        <p className="text-slate-400 dark:text-slate-500 font-medium">No tasks in the backburner.</p>
                        <button onClick={() => navigate('/add-task')} className="mt-2 text-primary text-sm font-bold hover:underline">Add one now</button>
                    </div>
                ) : (
                    backburnerTasks.map(task => (
                        <div key={task.id} className="group flex w-full items-center justify-between gap-4 rounded-xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm transition-all active:scale-[0.99] border border-transparent dark:border-white/5">
                            <div className="flex flex-1 items-center gap-4 overflow-hidden">
                                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 dark:bg-primary/20 text-primary">
                                    <span className="material-symbols-outlined">{task.icon || 'circle'}</span>
                                </div>
                                <div className="flex flex-col overflow-hidden text-left">
                                    <p className="truncate text-base font-medium text-slate-900 dark:text-white">{task.title}</p>
                                    <p className="truncate text-sm text-slate-500 dark:text-slate-400">{task.description || `${task.durationMinutes} minutes`}</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => {
                                    activateTask(task);
                                    navigate('/');
                                }}
                                className="flex shrink-0 h-10 items-center justify-center rounded-lg bg-primary/10 px-4 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white dark:bg-primary/20 dark:text-primary dark:hover:bg-primary dark:hover:text-primary-content"
                            >
                                Resume
                            </button>
                        </div>
                    ))
                )}
            </div>
        </section>
        
        <div className="mt-8 flex flex-col items-center justify-center opacity-60 px-8 text-center pb-4">
             <div className="w-full h-24 rounded-3xl bg-gradient-to-r from-transparent via-primary/10 to-transparent mb-4"></div>
             <p className="text-sm text-slate-400 dark:text-slate-600">You're doing great. One step at a time.</p>
        </div>
      </div>

      {/* FAB - Positioned higher to avoid Snooze button */}
      <button
        onClick={() => navigate('/add-task')}
        className="absolute right-6 bottom-24 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-content shadow-lg shadow-primary/30 transition-transform hover:scale-110 active:scale-90"
        aria-label="Add Task"
      >
        <span className="material-symbols-outlined text-3xl font-bold">add</span>
      </button>

      <div className="fixed bottom-6 left-0 right-0 flex justify-center px-4 z-40 pointer-events-none">
        <button className="pointer-events-auto flex h-14 w-full max-w-sm items-center justify-center gap-2 rounded-2xl bg-slate-900 dark:bg-primary text-white dark:text-primary-content shadow-lg shadow-slate-300/50 dark:shadow-primary/30 transition-transform active:scale-95 hover:shadow-xl font-bold">
            <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>bedtime</span>
            <span className="text-base">Snooze All Until Tomorrow</span>
        </button>
      </div>
    </div>
  );
};

export default Backburner;