import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Timer: React.FC = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes in seconds
  const totalTime = 120;
  
  // Circle stats
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/reward');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const progress = timeLeft / totalTime;
  const strokeDashoffset = circumference - progress * circumference;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-full w-full justify-between relative overflow-hidden">
      {/* Header */}
      <header className="relative z-10 flex items-center justify-center p-6 pt-12">
        <div className="flex items-center gap-2 opacity-80">
          <span className="material-symbols-outlined text-primary" style={{fontSize: '20px', fontVariationSettings: "'FILL' 1"}}>water_drop</span>
          <span className="text-slate-900 dark:text-white text-sm font-semibold tracking-wide uppercase">FocusDrop</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center w-full px-6 -mt-10">
        <div className="mb-12 text-center animate-breathe">
            <h1 className="text-slate-900 dark:text-white text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-2">
                Fold the Laundry
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Single Task Focus</p>
        </div>

        <div className="relative flex items-center justify-center mb-12">
            {/* Outer Ring Decoration */}
            <div className="absolute w-[280px] h-[280px] rounded-full border border-primary/10 dark:border-primary/5"></div>
            
            {/* SVG Timer */}
            <div className="relative w-[240px] h-[240px]">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle 
                        className="text-slate-200 dark:text-surface-dark stroke-current" 
                        cx="50" cy="50" fill="transparent" r={radius} strokeWidth="6"
                    />
                    <circle 
                        className="text-primary stroke-current drop-shadow-[0_0_10px_rgba(19,236,164,0.5)] transition-all duration-1000 ease-linear" 
                        cx="50" cy="50" fill="transparent" r={radius} strokeLinecap="round" strokeWidth="6" 
                        style={{ strokeDasharray: circumference, strokeDashoffset }}
                    />
                </svg>
                {/* Text Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-6xl font-bold text-slate-900 dark:text-white tracking-tighter tabular-nums">
                        {formatTime(timeLeft)}
                    </span>
                </div>
            </div>
            
            {/* Pulse Behind */}
            <div className="absolute inset-0 rounded-full border-2 border-primary/20 scale-110 animate-pulse-slow -z-10"></div>
        </div>

        <div className="text-center max-w-[280px]">
            <p className="text-slate-600 dark:text-slate-300 text-lg font-normal leading-relaxed">
                You're doing great, just {Math.ceil(timeLeft/60)} minutes.
            </p>
        </div>
      </main>

      {/* Footer / Controls (Hidden per design but adding functionality to cancel) */}
      <footer className="h-24 relative z-10 w-full flex items-center justify-center pb-8">
        <button onClick={() => navigate('/')} className="text-slate-400 dark:text-white/20 text-sm hover:text-slate-600 dark:hover:text-white transition-colors">
            Cancel
        </button>
      </footer>
    </div>
  );
};

export default Timer;
