'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import MobileHeader from './MobileHeader';
import { useAuth } from '@/hooks/useAuth';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/students': 'Student Database',
  '/classes': 'Class Management',
  '/fees': 'Fees Tracking',
  '/settings': 'Settings',
};

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();
  const title = pageTitles[pathname] ?? 'Savvy Admin';
  const initial = user?.email?.charAt(0).toUpperCase() ?? 'A';

  return (
    <div className="min-h-screen bg-savvy-slate-50 flex">
      {/* Sidebar with mobile control */}
      <Sidebar isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <MobileHeader title={title} onMenuClick={() => setMobileOpen(true)} />

        {/* Desktop Header */}
        <header className="hidden lg:flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-savvy-slate-100 px-8 py-3 sticky top-0 z-30">
          <div>
            <h1 className="text-xl font-black text-savvy-slate-900 tracking-tight">{title}</h1>
            <p className="text-[10px] text-savvy-slate-400 font-bold uppercase tracking-wider">Harram Campus</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-savvy-slate-50 p-1.5 pr-4 rounded-xl border border-savvy-slate-100">
              <div className="h-9 w-9 rounded-lg bg-savvy-blue text-savvy-yellow flex items-center justify-center text-sm font-black shadow-sm">
                {initial}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-black text-savvy-slate-900 leading-none">{user?.email?.split('@')[0]}</p>
                <p className="text-[9px] font-bold text-savvy-blue/60 uppercase tracking-widest mt-0.5">Admin</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 animate-fade-in max-w-[1600px] mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
