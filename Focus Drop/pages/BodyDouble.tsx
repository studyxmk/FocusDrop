import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BodyDouble: React.FC = () => {
  const navigate = useNavigate();
  const [micOn, setMicOn] = useState(false);
  const [camOn, setCamOn] = useState(false);

  return (
    <div className="flex flex-col h-full w-full bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Header */}
      <div className="flex items-center p-4 justify-between z-10 shrink-0">
        <button onClick={() => navigate('/')} className="text-slate-500 dark:text-white/70 hover:text-slate-800 dark:hover:text-white flex size-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined" style={{fontSize: '24px'}}>arrow_back</span>
        </button>
        <h2 className="text-slate-800 dark:text-white text-base font-medium tracking-wide opacity-80">Body Double Room</h2>
        <div className="size-10"></div>
      </div>

      {/* Task Pill */}
      <div className="flex justify-center shrink-0 px-4 pb-6 z-10">
        <div className="flex items-center gap-x-2 rounded-full bg-surface-dark border border-white/5 py-2 px-4 shadow-lg">
          <span className="material-symbols-outlined text-primary" style={{fontSize: '20px', fontVariationSettings: "'FILL' 1"}}>check_circle</span>
          <p className="text-white text-sm font-medium tracking-wide">Focusing on: <span class="text-white/90 font-normal">Write Report</span></p>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 relative w-full overflow-y-auto no-scrollbar">
        <div className="grid grid-cols-2 gap-4 w-full mb-8">
          {/* Peer 1 */}
          <div className="aspect-square relative group rounded-2xl overflow-hidden bg-surface-dark border border-white/5">
             <div className="absolute inset-0 bg-cover bg-center opacity-80 dark:opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAIyO1_i3e5XRVaUm2NOZUO06oOa9bjeNab-ZoG5OMtCJqRtSbOBTecgrjigQu0Dt8ZQVU5qKZHoxnTNnXwAHJrreJoAycDLmyYIumwHeou3jZa89iNICoj6RJc6V3rzQWO-VRfOwQGfXNXo5ZZ12COwTAz3ve6AaPSkwO6WQPxUqkbA8s-uXEoGsDWj6HytFBtkg4ipPFkjX0p1dItIPTjjDQ4hlLgqz5ql-KmauA4n0uDDw2Pwq0jNJzchqmVWWQh-8sLVk-Xp28")'}}></div>
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
             <div className="absolute bottom-3 right-3 bg-black/40 backdrop-blur-md p-1.5 rounded-full flex items-center justify-center">
               <span className="material-symbols-outlined text-white/70" style={{fontSize: '16px'}}>mic_off</span>
             </div>
          </div>
          {/* Peer 2 */}
          <div className="aspect-square relative group rounded-2xl overflow-hidden bg-surface-dark border border-white/5">
             <div className="absolute inset-0 bg-cover bg-center opacity-80 dark:opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBr8Gd8xuh0yg87GcNsugt1r0cuTSiSSISKAjqYuK8EE-11R6Y19xWFZPTJfMFKVy-DF0hcf8tYveGKJtCSf1Mazi4FffionYVLbO2IV22188398M-QQJEv5xtG0UCcTL76xAr_TSvGPj-XNnZ_lM7G2PXudQNNwlXl-glgcFE3xoHW8NbIsv_Ak6Vd-kgJlz-wCVcsiRpZmVNoWA4UPEZQftlxiOtgGyroT0K7hMnshUZM3meAQLbv5EHncJ0zVCPnKeiQLTYVUbM")'}}></div>
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
             <div className="absolute bottom-3 right-3 bg-black/40 backdrop-blur-md p-1.5 rounded-full flex items-center justify-center">
               <span className="material-symbols-outlined text-white/70" style={{fontSize: '16px'}}>mic_off</span>
             </div>
          </div>
          {/* Peer 3 */}
          <div className="aspect-square relative group rounded-2xl overflow-hidden bg-surface-dark border border-white/5">
             <div className="absolute inset-0 bg-cover bg-center opacity-80 dark:opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBfIG7QQsGcykum3hJiLsOKXK_gekj_zW3hIGFKnWYPJ83opwowuu1WPll_72PocOHCzyUsQ14ZMG5e4nw4WXF6zcM_Lu0eiy6vMY0kOQvw4vce_e7wk4sj_815iSlnL_2VM_qSLeWOzMJcEB1LiPMBBd7wzpejaHvghbo-l3ZGr9kV5ynddPFH9nNibBS-oNVT5n9SHyf8aspV92RfgPtcheEKuZ-LmjzKnbQyoKWPFW_N64t04nBEoRvua5PQv6h9j6bI4ST3zHs")'}}></div>
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
             <div className="absolute bottom-3 right-3 bg-black/40 backdrop-blur-md p-1.5 rounded-full flex items-center justify-center">
               <span className="material-symbols-outlined text-white/70" style={{fontSize: '16px'}}>mic_off</span>
             </div>
          </div>
          {/* Peer 4 (You) */}
          <div className="aspect-square relative rounded-2xl overflow-hidden bg-slate-200 dark:bg-surface-dark border-2 border-primary/20">
             {!camOn ? (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-300 dark:bg-[#1c2e28]">
                 <span className="material-symbols-outlined text-slate-400 dark:text-white/20 mb-2" style={{fontSize: '48px'}}>videocam_off</span>
                 <p className="text-xs text-slate-500 dark:text-white/40 font-medium">Camera Off</p>
               </div>
             ) : (
                <div className="absolute inset-0 bg-gray-400 dark:bg-gray-700 flex items-center justify-center text-white/50 text-xs">
                    Camera Preview
                </div>
             )}
             <div className="absolute top-3 left-3 bg-primary/20 backdrop-blur-md px-2 py-0.5 rounded-md flex items-center justify-center">
               <span className="text-[10px] text-primary-content dark:text-primary font-bold uppercase tracking-wider">You</span>
             </div>
          </div>
        </div>
        
        <div className="text-center px-4 max-w-[280px]">
          <p className="text-slate-500 dark:text-white/60 text-sm font-light leading-relaxed">
             You are working with 12 others.<br/>
             <span className="text-primary/80 font-normal">Just presence, no pressure.</span>
          </p>
        </div>
      </div>

      {/* Dock */}
      <div className="shrink-0 p-6 pb-8 bg-gradient-to-t from-background-light via-background-light dark:from-background-dark dark:via-background-dark to-transparent z-20">
        <div className="flex items-center justify-between gap-4 rounded-3xl bg-white dark:bg-surface-dark p-2 pr-6 shadow-2xl border border-slate-200 dark:border-white/5">
           <button onClick={() => setMicOn(!micOn)} className={`flex flex-col items-center justify-center size-14 rounded-2xl transition-all active:scale-95 ${micOn ? 'bg-primary text-primary-content' : 'bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-white/50 hover:text-slate-900 dark:hover:text-white'}`}>
              <span className="material-symbols-outlined" style={{fontSize: '24px'}}>{micOn ? 'mic' : 'mic_off'}</span>
           </button>
           
           <div className="flex flex-col items-center justify-center flex-1">
              <div className="text-4xl font-light tracking-tight text-slate-900 dark:text-white tabular-nums leading-none mb-1">25:00</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-primary/80 font-semibold">Focusing</div>
           </div>

           <button onClick={() => setCamOn(!camOn)} className={`flex flex-col items-center justify-center size-14 rounded-2xl transition-all active:scale-95 ${camOn ? 'bg-primary text-primary-content' : 'bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-white/50 hover:text-slate-900 dark:hover:text-white'}`}>
              <span className="material-symbols-outlined" style={{fontSize: '24px'}}>{camOn ? 'videocam' : 'videocam_off'}</span>
           </button>
        </div>
        
        <div className="mt-6 flex justify-center">
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-400 dark:text-white/30 hover:text-red-500 dark:hover:text-red-400 transition-colors text-xs font-medium uppercase tracking-wider py-2 px-4 rounded-full hover:bg-red-100 dark:hover:bg-red-400/10">
                <span className="material-symbols-outlined" style={{fontSize: '16px'}}>logout</span>
                Leave Room
            </button>
        </div>
      </div>
    </div>
  );
};

export default BodyDouble;
