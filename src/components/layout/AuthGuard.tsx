'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter, usePathname } from 'next/navigation';
import Spinner from '@/components/ui/Spinner';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Memoize the public status of the current page
  const isPublicPage = useMemo(() => pathname === '/login', [pathname]);

  useEffect(() => {
    // Stability Check: Only trigger redirection logic when loading is done
    if (loading) return;

    if (!user && !isPublicPage && !isRedirecting) {
      setIsRedirecting(true);
      router.replace('/login');
    } else if (user && isPublicPage && !isRedirecting) {
      // If user is already logged in and tries to go to login page, send to dashboard
      setIsRedirecting(true);
      router.replace('/dashboard');
    }
  }, [user, loading, isPublicPage, router, isRedirecting]);

  // Reset redirecting state if we reached the target page
  useEffect(() => {
    if (isPublicPage && !user) setIsRedirecting(false);
    if (!isPublicPage && user) setIsRedirecting(false);
  }, [pathname, user, isPublicPage]);

  const showSpinner = (loading && !user) || isRedirecting;

  if (showSpinner) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-savvy-slate-50 animate-fade-in">
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <div className="absolute inset-0 bg-savvy-blue/10 rounded-full blur-xl animate-pulse"></div>
            <Spinner className="h-12 w-12 text-savvy-blue relative z-10" />
          </div>
          <div className="text-center space-y-1">
            <p className="text-sm font-black text-savvy-slate-900 tracking-tight uppercase">Securing Session</p>
            <p className="text-[10px] font-bold text-savvy-slate-400 tracking-widest uppercase">Harram Campus Cloud</p>
          </div>
        </div>
      </div>
    );
  }

  // Prevent flash of content for unauthenticated users on private routes
  if (!user && !isPublicPage) return null;

  return <>{children}</>;
}
