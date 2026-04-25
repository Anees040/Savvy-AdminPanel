'use client';

import { LucideIcon } from 'lucide-react';
import Button from './Button';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({ 
  icon: Icon, 
  title, 
  description, 
  actionLabel, 
  onAction 
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6 animate-fade-in">
      <div className="bg-savvy-slate-50 p-8 rounded-[2rem] border border-savvy-slate-100 shadow-inner mb-6 transition-transform hover:scale-105 duration-500">
        <Icon className="h-16 w-16 text-savvy-slate-300" />
      </div>
      <h3 className="text-2xl font-black text-savvy-slate-900 tracking-tight mb-2">{title}</h3>
      {description && (
        <p className="max-w-xs text-sm font-medium text-savvy-slate-400 leading-relaxed mb-8">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <Button 
          variant="primary" 
          onClick={onAction}
          className="bg-savvy-blue hover:bg-savvy-yellow hover:text-savvy-blue font-bold px-8 py-3 rounded-xl shadow-lg shadow-savvy-blue/10 transition-all active:scale-95"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
