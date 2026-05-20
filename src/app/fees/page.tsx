'use client';

import { useState, useMemo } from 'react';
import { useData } from '@/context/DataContext';
import FeesSummaryBanner from '@/components/fees/FeesSummaryBanner';
import FeesTable from '@/components/fees/FeesTable';
import { CreditCard, Filter } from 'lucide-react';

export default function FeesPage() {
  const { students, classes } = useData();
  const [activeTab, setActiveTab] = useState<'unpaid' | 'paid'>('unpaid');

  const active = useMemo(() => students.filter((s) => s.status === 'active'), [students]);
  const paid = useMemo(() => active.filter((s) => s.feesStatus === 'paid'), [active]);
  const unpaid = useMemo(() => active.filter((s) => s.feesStatus === 'unpaid'), [active]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-black text-savvy-slate-900 tracking-tight flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-savvy-blue" />
            Financial Tracking
          </h1>
          <p className="text-xs text-savvy-slate-400 font-bold uppercase tracking-wider mt-1">Manage fee payments and dues.</p>
        </div>
      </div>

      <FeesSummaryBanner total={active.length} paid={paid.length} unpaid={unpaid.length} />

      {/* Tabs & Content */}
      <div className="bg-white rounded-2xl p-6 border border-savvy-slate-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex gap-1 bg-savvy-slate-100 rounded-xl p-1 w-fit">
            <button
              data-cy="fees-tab-unpaid"
              onClick={() => setActiveTab('unpaid')}
              className={`px-4 py-2 rounded-lg text-xs font-black transition-all duration-200 ${
                activeTab === 'unpaid' 
                ? 'bg-white text-rose-600 shadow-sm' 
                : 'text-savvy-slate-500 hover:text-savvy-slate-900'
              }`}
            >
              Unpaid ({unpaid.length})
            </button>
            <button
              data-cy="fees-tab-paid"
              onClick={() => setActiveTab('paid')}
              className={`px-4 py-2 rounded-lg text-xs font-black transition-all duration-200 ${
                activeTab === 'paid' 
                ? 'bg-white text-savvy-green shadow-sm' 
                : 'text-savvy-slate-500 hover:text-savvy-slate-900'
              }`}
            >
              Paid ({paid.length})
            </button>
          </div>
          
          <div className="flex items-center gap-2 text-savvy-slate-400">
            <Filter className="h-3.5 w-3.5" />
            <span className="text-[10px] font-black uppercase tracking-widest">Filter results</span>
          </div>
        </div>

        <FeesTable
          students={activeTab === 'unpaid' ? unpaid : paid}
          type={activeTab}
          classes={classes}
        />
      </div>
    </div>
  );
}
