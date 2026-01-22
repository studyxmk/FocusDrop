import React from 'react';
import { useNavigate } from 'react-router-dom';

const Reward: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full w-full overflow-y-auto no-scrollbar">
      {/* Top Nav */}
      <div className="flex items-center justify-between p-4 pt-6 shrink-0">
        <div className="w-10"></div>
        <button onClick={() => navigate('/')} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-slate-400 dark:text-slate-400" style={{fontSize: '24px'}}>close</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto px-6 pb-4">
        {/* Mascot */}
        <div className="relative w-full aspect-square max-w-[280px] mb-6 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl transform scale-75 animate-pulse"></div>
            {/* Confetti shapes (simple CSS) */}
            <div className="absolute top-4 right-10 w-3 h-3 bg-yellow-400 rotate-45 rounded-sm"></div>
            <div className="absolute bottom-10 left-6 w-2 h-2 bg-blue-400 rounded-full"></div>
            <div className="absolute top-10 left-8 w-3 h-3 bg-primary rotate-12 rounded-sm"></div>
            <div className="absolute top-1/2 right-0 w-2 h-2 bg-pink-500 rounded-full"></div>
            
            <div className="relative w-full h-full bg-center bg-contain bg-no-repeat z-10 drop-shadow-2xl" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBXkZNhPVB2FpFtwOJG-dExQd7e9C_c36jSdOLO0z975j35jGdFWcgWO0ndwzxJX5S0Db3zuiciE0ym5Rp9ceomx8QO63cfcndoEiMhpWCmmlaEfzqYYLK2sr8Jwa3sjn-q_7Y5g7j0777EYeC022_pDEfF-BrflhnwvfUhum5rNu8mMsO7przgNrzhWeCZTX3jcACF6KKi0HT8Q2mXseU1uoQtU1vDJ-UL8naqJXf6ww4LQxWHzBepQsIgXxMblT1v6qyfsz0M0go")'}}></div>
        </div>

        <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">Task Complete!</h1>
            <p className="text-slate-500 dark:text-text-secondary-dark text-lg font-medium">You smashed it.</p>
        </div>

        <div className="w-full flex flex-col gap-4">
            {/* Coins */}
            <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-[#326755] rounded-xl p-4 flex flex-col items-center text-center relative overflow-hidden">
                <div className="absolute -right-4 -top-4 opacity-5 dark:opacity-10 rotate-12 pointer-events-none">
                    <span className="material-symbols-outlined text-9xl">monetization_on</span>
                </div>
                <p className="text-primary text-4xl font-bold leading-tight mb-1">+5</p>
                <div className="flex items-center gap-1.5 text-slate-600 dark:text-text-secondary-dark">
                    <span className="material-symbols-outlined text-lg">stars</span>
                    <p className="text-sm font-semibold uppercase tracking-wide">Focus Coins</p>
                </div>
            </div>

            {/* Streak */}
            <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-[#326755] rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-orange-50 dark:bg-orange-500/10 text-orange-500">
                        <span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>local_fire_department</span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <p className="text-slate-900 dark:text-white text-base font-bold leading-tight">Current Streak: 4 days</p>
                        <p className="text-slate-500 dark:text-text-secondary-dark text-sm font-normal">Keep it up!</p>
                    </div>
                </div>
                <div className="h-10 w-1 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                    <div className="h-[80%] w-full bg-primary rounded-full"></div>
                </div>
            </div>
        </div>

        <div className="w-full p-6 pt-8 pb-8 flex flex-col gap-3">
             <button onClick={() => navigate('/')} className="w-full h-14 bg-primary text-primary-content rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all">
                <span>Next Task</span>
                <span className="material-symbols-outlined text-2xl font-semibold">arrow_forward</span>
             </button>
             <button onClick={() => navigate('/shop')} className="w-full h-14 bg-transparent border-2 border-slate-200 dark:border-[#326755] text-slate-600 dark:text-primary rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-white/5 active:scale-[0.98] transition-all">
                <span className="material-symbols-outlined text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>storefront</span>
                <span>Go to Shop</span>
             </button>
        </div>
      </div>
    </div>
  );
};

export default Reward;
