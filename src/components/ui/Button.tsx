'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'savvy';
  loading?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  loading = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95';

  const variants: Record<string, string> = {
    primary: 'bg-savvy-blue text-white hover:bg-savvy-blue-dark shadow-lg shadow-savvy-blue/20',
    secondary: 'border-2 border-savvy-slate-100 bg-white text-savvy-slate-600 hover:border-savvy-blue hover:text-savvy-blue',
    danger: 'bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-500/20',
    ghost: 'text-savvy-slate-500 hover:bg-savvy-slate-50',
    savvy: 'bg-savvy-yellow text-savvy-blue hover:bg-savvy-blue hover:text-white shadow-lg shadow-savvy-yellow/20',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      disabled={loading || disabled}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin stroke-[3px]" />}
      {children}
    </button>
  );
}
