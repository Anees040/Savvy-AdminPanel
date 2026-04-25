'use client';

type BadgeVariant = 'success' | 'danger' | 'warning' | 'info' | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const styles: Record<BadgeVariant, string> = {
  success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  danger: 'bg-rose-50 text-rose-700 border-rose-100',
  warning: 'bg-savvy-yellow/10 text-savvy-yellow-dark border-savvy-yellow/20',
  info: 'bg-savvy-blue/10 text-savvy-blue border-savvy-blue/20',
  default: 'bg-savvy-slate-100 text-savvy-slate-600 border-savvy-slate-200',
};

export default function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
  return (
    <span className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest border ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
}
