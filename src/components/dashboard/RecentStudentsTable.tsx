'use client';

import Badge from '@/components/ui/Badge';
import Skeleton from '@/components/ui/Skeleton';
import { Student } from '@/types';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';
import { History, ArrowRight } from 'lucide-react';

interface RecentStudentsTableProps {
  students: Student[];
  loading?: boolean;
}

export default function RecentStudentsTable({ students, loading }: RecentStudentsTableProps) {
  const recent = students
    .filter((s) => s.status === 'active')
    .slice(0, 5);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-savvy-slate-100 p-6 shadow-sm">
        <Skeleton className="h-4 w-32 mb-6 rounded-md" />
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-14 w-full mb-2 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-savvy-slate-100 p-6 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-black text-savvy-slate-900 flex items-center gap-2">
          <History className="h-5 w-5 text-savvy-blue" />
          Recent Enrollments
        </h3>
        <Link 
          href="/students" 
          className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-savvy-blue hover:text-savvy-yellow transition-colors group"
        >
          View All
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {recent.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-savvy-slate-400 font-bold text-xs uppercase tracking-widest">No records</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {recent.map((s) => (
            <div 
              key={s.id} 
              className="flex items-center justify-between p-3 rounded-xl bg-savvy-slate-50 border border-transparent hover:border-savvy-blue/10 hover:bg-white hover:shadow-md transition-all duration-200 group"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-white border border-savvy-slate-100 text-savvy-blue flex items-center justify-center font-black group-hover:bg-savvy-blue group-hover:text-white transition-all duration-200 text-sm">
                  {s.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-savvy-slate-900 group-hover:text-savvy-blue transition-colors truncate max-w-[120px] sm:max-w-none">{s.name}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[9px] font-black text-savvy-yellow uppercase tracking-widest">{s.className}</span>
                    <span className="text-[9px] text-savvy-slate-400 font-bold tracking-tight">• {formatDate(s.createdAt)}</span>
                  </div>
                </div>
              </div>
              <Badge variant={s.feesStatus === 'paid' ? 'success' : 'danger'} className="scale-75 origin-right">
                {s.feesStatus === 'paid' ? 'Paid' : 'Unpaid'}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
