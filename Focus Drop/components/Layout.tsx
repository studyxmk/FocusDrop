import React from 'react';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const isTimer = location.pathname === '/timer';
  
  return (
    <div className="relative h-full w-full max-w-md mx-auto flex flex-col bg-background-light dark:bg-background-dark overflow-hidden shadow-2xl">
       {/* Ambient Background Glows - varying slightly based on route */}
       <div className="fixed top-[-20%] right-[-10%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
       <div className="fixed bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] pointer-events-none z-0"></div>
       
       {isTimer && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0 animate-pulse-slow"></div>
       )}

      <div className="relative z-10 flex flex-col h-full w-full overflow-hidden">
        {children}
      </div>
      
      {/* Texture overlay for that premium feel */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-[50]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAnB_aZJPepeBVCjyF9jCrHn-p4LHO3zj58yOokoablV8IXXJrLYpHdzg-gszelO__l0U18xTuJ3S3EIxbIZJnNrdvcXZOeWaijlcM5_tURi2brFaWiTHn0np3Gee6T_3HtoBH-8zlejv6BYUrRpjSJIJDRkFWXaFvce36uoF13Iv-hQr1rsGZSLpeGcDMqciqXU3IOIo9oG8ciTXygmcqTA6b2Ls48FrSy1jeaYl2wtNeBWG0_eNYAS1ib3-uijXwYg6ftoFmaDfg')" }}></div>
    </div>
  );
};

export default Layout;
