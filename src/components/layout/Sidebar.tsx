'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  CreditCard, 
  Settings, 
  LogOut,
  ChevronRight,
  X,
  FileText
} from 'lucide-react';
import { logoutAdmin } from '@/lib/auth';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard', cy: 'nav-dashboard' },
  { icon: Users, label: 'Students', href: '/students', cy: 'nav-students' },
  { icon: BookOpen, label: 'Classes', href: '/classes', cy: 'nav-classes' },
  { icon: CreditCard, label: 'Fees Control', href: '/fees', cy: 'nav-fees' },
  { icon: FileText, label: 'Reports', href: '/reports', cy: 'nav-reports' },
  { icon: Settings, label: 'Settings', href: '/settings', cy: 'nav-settings' },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-savvy-slate-900/60 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed lg:sticky top-0 left-0 z-50 flex flex-col w-64 bg-savvy-blue text-white h-screen 
        transition-transform duration-300 ease-in-out border-r border-white/5 shadow-xl
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Section */}
        <div className="p-6 pb-8 flex items-center justify-between">
          <div className="flex items-center gap-3 group">
            <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 overflow-hidden">
              <Image 
                src="/logo.png" 
                alt="Savvy School" 
                width={28}
                height={28}
                className="object-contain mix-blend-multiply brightness-125" 
              />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight leading-none mb-0.5">Savvy School</h2>
              <p className="text-[9px] font-black text-savvy-yellow uppercase tracking-[0.15em] opacity-70">Harram Campus</p>
            </div>
          </div>
          {onClose && (
            <button onClick={onClose} className="lg:hidden p-2 hover:bg-white/10 rounded-lg">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1.5 mt-2 overflow-y-auto no-scrollbar">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                prefetch={true}
                data-cy={item.cy}
                className={`flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group relative overflow-hidden ${
                  isActive 
                    ? 'bg-savvy-yellow text-savvy-blue font-black shadow-lg shadow-savvy-yellow/10' 
                    : 'text-white/60 hover:bg-white/5 hover:text-white font-bold text-sm'
                }`}
              >
                <div className="flex items-center gap-3 relative z-10">
                  <item.icon className={`h-4.5 w-4.5 transition-transform duration-300 ${isActive ? 'stroke-[3px] scale-110' : 'stroke-[2px] group-hover:scale-110'}`} />
                  <span className="tracking-wide">{item.label}</span>
                </div>
                {isActive && <ChevronRight className="h-3.5 w-3.5 animate-in slide-in-from-left-2 relative z-10" />}
                
                {/* Active Highlight Animation */}
                {isActive && (
                  <div className="absolute inset-0 bg-white/10 animate-pulse-slow"></div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-3 mt-auto border-t border-white/5 bg-white/2">
          <button
            data-cy="nav-signout"
            onClick={() => logoutAdmin()}
            className="w-full flex items-center gap-3 px-4 py-4 text-rose-300 font-bold hover:bg-rose-500/10 rounded-xl transition-all group"
          >
            <div className="h-9 w-9 bg-rose-500/10 rounded-xl flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-all duration-300 shadow-sm">
              <LogOut className="h-4 w-4" />
            </div>
            <div className="flex flex-col items-start">
              <span className="tracking-[0.2em] uppercase text-[9px] font-black">Admin Session</span>
              <span className="text-[10px] opacity-60">Sign Out Securely</span>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}

export default React.memo(Sidebar);
