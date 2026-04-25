'use client';

import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import Skeleton from '@/components/ui/Skeleton';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isUp: boolean;
  };
  loading?: boolean;
  color?: 'blue' | 'yellow' | 'green' | 'rose' | 'indigo';
}

export default function StatsCard({ title, value, icon: Icon, trend, loading, color = 'blue' }: StatsCardProps) {
  const colorMap = {
    blue: 'text-savvy-blue bg-savvy-blue/5 border-savvy-blue/10',
    yellow: 'text-savvy-yellow bg-savvy-yellow/5 border-savvy-yellow/10',
    green: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    rose: 'text-rose-600 bg-rose-50 border-rose-100',
    indigo: 'text-indigo-600 bg-indigo-50 border-indigo-100',
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-savvy-slate-100 shadow-sm animate-pulse">
        <Skeleton className="h-3 w-20 mb-3 rounded-md" />
        <Skeleton className="h-8 w-12 mb-1 rounded-lg" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-savvy-slate-100 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
      <div className="flex items-start justify-between relative z-10">
        <div className={`p-3 rounded-xl border ${colorMap[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${trend.isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            {trend.isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {trend.value}
          </div>
        )}
      </div>

      <div className="mt-4 relative z-10">
        <p className="text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest mb-0.5">{title}</p>
        <h3 className="text-2xl font-black text-savvy-slate-900 tracking-tight group-hover:text-savvy-blue transition-colors">
          {value}
        </h3>
      </div>
    </div>
  );
}
