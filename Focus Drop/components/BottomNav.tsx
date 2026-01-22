import React from 'react';
import { NavLink } from 'react-router-dom';

const BottomNav: React.FC = () => {
  return (
    <nav className="shrink-0 bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-white/5 pb-safe z-40">
      <div className="flex items-center justify-around h-16 px-2">
        <NavLink 
          to="/backburner" 
          className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full gap-1 ${isActive ? 'text-primary' : 'text-slate-400 dark:text-text-secondary-light'}`}
        >
          <span className="material-symbols-outlined text-2xl">check_circle</span>
          <span className="text-[10px] font-medium">Tasks</span>
        </NavLink>
        
        <NavLink 
          to="/" 
          className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full gap-1 ${isActive ? 'text-primary' : 'text-slate-400 dark:text-text-secondary-light'}`}
        >
           {({ isActive }) => (
             <>
               <span className="material-symbols-outlined text-2xl" style={isActive ? {fontVariationSettings: "'FILL' 1"} : {}}>timer</span>
               <span className="text-[10px] font-medium">Focus</span>
             </>
           )}
        </NavLink>
        
        <NavLink 
          to="/shop" 
          className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full gap-1 relative ${isActive ? 'text-primary' : 'text-slate-400 dark:text-text-secondary-light'}`}
        >
           {({ isActive }) => (
             <>
                {isActive && <div className="absolute -top-1 w-8 h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(19,236,164,0.6)]"></div>}
                <span className="material-symbols-outlined text-2xl" style={isActive ? {fontVariationSettings: "'FILL' 1"} : {}}>storefront</span>
                <span className="text-[10px] font-medium">Shop</span>
             </>
           )}
        </NavLink>
        
        <button className="flex flex-col items-center justify-center w-full h-full text-slate-400 dark:text-text-secondary-light gap-1 opacity-60">
          <span className="material-symbols-outlined text-2xl">person</span>
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
