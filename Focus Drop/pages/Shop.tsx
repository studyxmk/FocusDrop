import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const Shop: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'Themes' | 'Mascots'>('Themes');

  return (
    <div className="flex flex-col h-full w-full">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-white/5 transition-all duration-300">
        <div className="flex items-center justify-between p-4 pb-2">
            <button onClick={() => navigate('/')} className="p-2 -ml-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-8 text-slate-900 dark:text-white">Rewards Shop</h2>
        </div>
        
        {/* Balance */}
        <div className="px-4 pb-4">
            <div className="flex flex-col items-center justify-center py-4 rounded-2xl bg-gradient-to-br from-surface-light to-slate-50 dark:from-surface-dark dark:to-[#0d1f19] border border-slate-200 dark:border-[#326755] shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium tracking-wide uppercase">Your Balance</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-3xl text-primary" style={{fontVariationSettings: "'FILL' 1"}}>monetization_on</span>
                    <p className="text-4xl font-extrabold leading-none tracking-tight text-slate-900 dark:text-white">1,250</p>
                </div>
            </div>
        </div>

        {/* Tabs */}
        <div className="px-4 pb-4">
            <div className="flex h-12 w-full items-center justify-center rounded-xl bg-slate-200 dark:bg-[#23483c] p-1">
                <button 
                    onClick={() => setActiveTab('Themes')}
                    className={`flex h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-bold leading-normal transition-all duration-200 ${activeTab === 'Themes' ? 'bg-white dark:bg-background-dark shadow-sm text-slate-900 dark:text-white' : 'text-text-secondary-light dark:text-text-secondary-dark hover:text-slate-900 dark:hover:text-white'}`}
                >
                    Themes
                </button>
                <button 
                    onClick={() => setActiveTab('Mascots')}
                    className={`flex h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-sm font-bold leading-normal transition-all duration-200 ${activeTab === 'Mascots' ? 'bg-white dark:bg-background-dark shadow-sm text-slate-900 dark:text-white' : 'text-text-secondary-light dark:text-text-secondary-dark hover:text-slate-900 dark:hover:text-white'}`}
                >
                    Mascots
                </button>
            </div>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 flex flex-col gap-5 p-4 pt-2 overflow-y-auto no-scrollbar pb-24">
         {activeTab === 'Themes' && (
             <>
                {/* Theme 1 */}
                <div className="flex flex-col overflow-hidden rounded-xl shadow-sm bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-transparent transition-transform duration-300 hover:scale-[1.01]">
                    <div className="w-full aspect-video bg-cover bg-center relative" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD_Nto5pm7nI5QGjRdiHUkuareEJPWr4Rtvu4D_xwOqGPP_JmDIHl0YNAls6De5FHm1pI2jjTCCBexkfR6-TgIc9bl97AaXgANsgJLgsqfhSmyxqENK6ZVbAOOwZ-6tSoCkSIXR1sqKIsvltix9z3gHNmD4PhW2HBaQroWc12aP88AnThBDx1NrR5Bh0RNGTR19w54sR7M1XS987JUQV0wQIO9N5ex9aoooElo-cEgrComF9q59eCJ2IVlNuulJYgzAurkJ6b26LGQ")'}}>
                        <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10">
                            <span className="text-xs font-bold text-white tracking-wide">THEME</span>
                        </div>
                    </div>
                    <div className="flex w-full flex-col gap-3 p-4">
                        <div>
                            <h3 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Midnight Calm</h3>
                            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm mt-1 font-normal leading-relaxed">Reduce blue light with this soothing dark palette.</p>
                        </div>
                        <div className="h-px bg-slate-100 dark:bg-white/5 w-full my-1"></div>
                        <div className="flex items-center justify-between mt-1">
                            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-black/20 px-3 py-1.5 rounded-lg">
                                <span className="material-symbols-outlined text-primary text-xl" style={{fontVariationSettings: "'FILL' 1"}}>monetization_on</span>
                                <span className="text-slate-900 dark:text-white font-bold text-base">500</span>
                            </div>
                            <button className="flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-6 bg-primary hover:bg-[#0fd693] active:bg-[#0cc285] text-[#11221c] text-sm font-bold leading-normal transition-colors shadow-[0_0_15px_rgba(19,236,164,0.3)] hover:shadow-[0_0_20px_rgba(19,236,164,0.5)]">
                                Unlock
                            </button>
                        </div>
                    </div>
                </div>

                {/* Theme 2 */}
                <div className="flex flex-col overflow-hidden rounded-xl shadow-sm bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-transparent transition-transform duration-300 hover:scale-[1.01]">
                    <div className="w-full aspect-video bg-cover bg-center relative" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBMxkgopROfkXwaOryxV43hQTx_lXYVGNvkiRtj2mznUNy7XXp1w7j4LPBprrso_EAqWP-uv5Zwsgso9hngW6xM9CVEGurZ3NXlFCEz4fE0mt4BNmb9mVNwPLxB-p8gbuYTGE4pmRzTlO2MQjCY-FqhmFz7wFABweGQklcd4wLqqz9Wj8hyUNkPQKmr-oY6wylwwgY08FvIyK_rM7RG5RuIUWG7pXAHXeC7O_R9WP5ybwKTiV86PgHUfi5YQUhM8nxlRnnHVAgTqYQ")'}}>
                        <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10">
                            <span className="text-xs font-bold text-white tracking-wide">THEME</span>
                        </div>
                    </div>
                    <div className="flex w-full flex-col gap-3 p-4">
                        <div>
                            <h3 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Forest Whisper</h3>
                            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm mt-1 font-normal leading-relaxed">Bring the calm focus of nature to your tasks.</p>
                        </div>
                        <div className="h-px bg-slate-100 dark:bg-white/5 w-full my-1"></div>
                        <div className="flex items-center justify-between mt-1">
                            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-black/20 px-3 py-1.5 rounded-lg">
                                <span className="material-symbols-outlined text-primary text-xl" style={{fontVariationSettings: "'FILL' 1"}}>monetization_on</span>
                                <span className="text-slate-900 dark:text-white font-bold text-base">500</span>
                            </div>
                            <button className="flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-6 bg-primary hover:bg-[#0fd693] active:bg-[#0cc285] text-[#11221c] text-sm font-bold leading-normal transition-colors shadow-[0_0_15px_rgba(19,236,164,0.3)] hover:shadow-[0_0_20px_rgba(19,236,164,0.5)]">
                                Unlock
                            </button>
                        </div>
                    </div>
                </div>
             </>
         )}

         {activeTab === 'Mascots' && (
             <>
                {/* Mascot 1 */}
                <div className="flex flex-col overflow-hidden rounded-xl shadow-sm bg-surface-light/60 dark:bg-surface-dark/60 border border-slate-200 dark:border-transparent opacity-90">
                    <div className="w-full aspect-video bg-cover bg-center relative" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCI5AGZVFwQ86K48vILh9n-7WlurIbpWkKuGHOUfAAci9vr5gfAN8zAGzsBPkf5k--0cmeKOAStjltcA0TM-HPaEbmqtYW4D4GXtJxLxyJ5EtN31IhTxShmgnDkzV0xwpOUC0tMekKrbitru7KsJ_zcAvH9qhbVIoOgUKEj8vxHG9kcAf_qYdoRBC79c59rVn5sP1ilD0zx8hJl2V9sDdiBoRe_NL829g-w-tL6wTann-_mP6eZXBw-mVSw1d0GkxfiZX1d5n8dsi8")'}}>
                         <div className="absolute inset-0 bg-black/20"></div>
                         <div className="absolute top-3 right-3 bg-primary/20 backdrop-blur-md px-2 py-1 rounded-lg border border-primary/30">
                            <span className="text-xs font-bold text-primary tracking-wide">OWNED</span>
                        </div>
                    </div>
                    <div className="flex w-full flex-col gap-3 p-4">
                        <div>
                            <h3 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Zen Turtle</h3>
                            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm mt-1 font-normal leading-relaxed">Slow and steady wins the race. A calming companion.</p>
                        </div>
                        <div className="h-px bg-slate-100 dark:bg-white/5 w-full my-1"></div>
                        <div className="flex items-center justify-between mt-1">
                            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg opacity-50">
                                <span className="material-symbols-outlined text-slate-400 text-xl" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                                <span className="text-slate-500 dark:text-slate-400 font-medium text-base">Purchased</span>
                            </div>
                            <button className="flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-6 bg-slate-200 dark:bg-white/10 text-slate-900 dark:text-white text-sm font-medium leading-normal transition-colors hover:bg-slate-300 dark:hover:bg-white/20">
                                Equip
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mascot 2 */}
                <div className="flex flex-col overflow-hidden rounded-xl shadow-sm bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-transparent transition-transform duration-300 hover:scale-[1.01]">
                    <div className="w-full aspect-video bg-cover bg-center relative" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAF6oICfyhgOKZM8YsKtC6CYfv2FQolQWMO8TRqCw49Iu_8rYm6WAyS59JyJnMrF792BYkT7Si7WaF7rpVYhFgH8zZw7-HHX4a6tbDyzsm-KaFxwec5Cl8e6E02TPG0U3m47hc1obe3nPbPClWY7ypWNolLGFDoUzidpwD8VxIkxtzEme-zgQuZ4yR08fZIaM7CAR59gcsf6znZxevAOmzK-dv4Yo1Da46piupavemOv9V3tSH5ho7sdry9Zl8NTQ9PWiVQUiRHG6Q")'}}>
                         <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10">
                            <span className="text-xs font-bold text-white tracking-wide">MASCOT</span>
                        </div>
                    </div>
                    <div className="flex w-full flex-col gap-3 p-4">
                        <div>
                            <h3 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Sparky</h3>
                            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm mt-1 font-normal leading-relaxed">Energetic vibes for high-intensity focus sessions!</p>
                        </div>
                        <div className="h-px bg-slate-100 dark:bg-white/5 w-full my-1"></div>
                        <div className="flex items-center justify-between mt-1">
                            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-black/20 px-3 py-1.5 rounded-lg">
                                <span className="material-symbols-outlined text-primary text-xl" style={{fontVariationSettings: "'FILL' 1"}}>monetization_on</span>
                                <span className="text-slate-900 dark:text-white font-bold text-base">750</span>
                            </div>
                            <button className="flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-6 bg-primary hover:bg-[#0fd693] active:bg-[#0cc285] text-[#11221c] text-sm font-bold leading-normal transition-colors shadow-[0_0_15px_rgba(19,236,164,0.3)] hover:shadow-[0_0_20px_rgba(19,236,164,0.5)]">
                                Unlock
                            </button>
                        </div>
                    </div>
                </div>
             </>
         )}

         <div className="py-8 text-center opacity-60">
            <span className="material-symbols-outlined text-4xl mb-2 text-text-secondary-light dark:text-text-secondary-dark">card_giftcard</span>
            <p className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">More rewards coming soon!</p>
         </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Shop;
