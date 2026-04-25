'use client';

import { CheckCircle2, AlertCircle, Users } from 'lucide-react';

interface FeesSummaryBannerProps {
  total: number;
  paid: number;
  unpaid: number;
}

export default function FeesSummaryBanner({ total, paid, unpaid }: FeesSummaryBannerProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div className="bg-savvy-blue p-6 rounded-2xl text-white shadow-lg shadow-savvy-blue/10 flex items-center justify-between group overflow-hidden relative">
        <div className="absolute -right-2 -bottom-2 opacity-5 group-hover:scale-110 transition-transform duration-500">
          <Users size={64} />
        </div>
        <div className="relative z-10">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/60">Total Active</p>
          <h3 className="text-3xl font-black mt-1 tracking-tight">{total}</h3>
        </div>
        <div className="bg-white/10 p-3 rounded-xl relative z-10">
          <Users className="h-5 w-5 text-savvy-yellow" />
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-savvy-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow group overflow-hidden relative">
        <div className="absolute -right-2 -bottom-2 opacity-[0.03] group-hover:scale-110 transition-transform duration-500 text-savvy-green">
          <CheckCircle2 size={64} />
        </div>
        <div className="relative z-10">
          <p className="text-[10px] font-black uppercase tracking-widest text-savvy-slate-400">Total Paid</p>
          <h3 className="text-3xl font-black mt-1 tracking-tight text-savvy-green">{paid}</h3>
        </div>
        <div className="bg-emerald-50 p-3 rounded-xl relative z-10 border border-emerald-100">
          <CheckCircle2 className="h-5 w-5 text-savvy-green" />
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-savvy-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow group overflow-hidden relative">
        <div className="absolute -right-2 -bottom-2 opacity-[0.03] group-hover:scale-110 transition-transform duration-500 text-rose-500">
          <AlertCircle size={64} />
        </div>
        <div className="relative z-10">
          <p className="text-[10px] font-black uppercase tracking-widest text-savvy-slate-400">Total Unpaid</p>
          <h3 className="text-3xl font-black mt-1 tracking-tight text-rose-600">{unpaid}</h3>
        </div>
        <div className="bg-rose-50 p-3 rounded-xl relative z-10 border border-rose-100">
          <AlertCircle className="h-5 w-5 text-rose-600" />
        </div>
      </div>
    </div>
  );
}
