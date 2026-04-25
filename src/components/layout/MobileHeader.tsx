'use client';

import { Menu } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface MobileHeaderProps {
  title: string;
  onMenuClick: () => void;
}

export default function MobileHeader({ title, onMenuClick }: MobileHeaderProps) {
  const { user } = useAuth();
  const initial = user?.email?.charAt(0).toUpperCase() ?? 'A';

  return (
    <div className="lg:hidden flex items-center justify-between bg-white border-b border-savvy-slate-200 px-6 py-4 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuClick}
          className="p-2.5 rounded-xl bg-savvy-slate-50 text-savvy-slate-700 active:scale-90 transition-all border border-savvy-slate-100"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-sm font-black text-savvy-slate-900 tracking-tight leading-none">{title}</h1>
          <p className="text-[10px] font-black text-savvy-yellow uppercase tracking-widest mt-1">Savvy School</p>
        </div>
      </div>

      <div className="h-10 w-10 rounded-xl bg-savvy-blue text-savvy-yellow flex items-center justify-center font-black border-2 border-white shadow-md ring-1 ring-savvy-slate-100">
        {initial}
      </div>
    </div>
  );
}
