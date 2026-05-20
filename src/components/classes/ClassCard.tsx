'use client';

import { Class, Student } from '@/types';
import { Trash2, Users, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface ClassCardProps {
  cls: Class;
  students: Student[];
  onDelete: (cls: Class) => void;
}

export default function ClassCard({ cls, students, onDelete }: ClassCardProps) {
  const classStudents = students.filter((s) => s.className === cls.className && s.status === 'active');
  const paidCount = classStudents.filter((s) => s.feesStatus === 'paid').length;
  const unpaidCount = classStudents.length - paidCount;

  return (
    <div data-cy="class-card" className="bg-white rounded-[2.5rem] p-8 border border-savvy-slate-100 shadow-xl shadow-savvy-slate-200/50 hover-card group">
      <div className="flex justify-between items-start mb-6">
        <div className="bg-savvy-blue/5 p-4 rounded-2xl group-hover:bg-savvy-blue transition-colors duration-300">
          <Users className="h-6 w-6 text-savvy-blue group-hover:text-savvy-yellow" />
        </div>
        <button
          onClick={() => onDelete(cls)}
          className="p-2 text-savvy-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
          title="Delete class"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>

      <div className="mb-6">
        <h3 className="text-2xl font-black text-savvy-slate-900 mb-1 group-hover:text-savvy-blue transition-colors">{cls.className}</h3>
        <p className="text-xs font-black text-savvy-yellow uppercase tracking-widest opacity-80">Section {cls.section || 'N/A'}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-savvy-slate-50 p-4 rounded-2xl">
          <p className="text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest mb-1">Students</p>
          <p className="text-xl font-black text-savvy-slate-900">{classStudents.length}</p>
        </div>
        <div className="bg-emerald-50/50 p-4 rounded-2xl">
          <p className="text-[10px] font-black text-emerald-600/50 uppercase tracking-widest mb-1">Fees Clear</p>
          <p className="text-xl font-black text-emerald-600">{paidCount}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-savvy-slate-50">
        <div className="flex items-center gap-2">
          <div className={`h-2 w-2 rounded-full ${unpaidCount > 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}></div>
          <span className="text-xs font-bold text-savvy-slate-500">
            {unpaidCount > 0 ? `${unpaidCount} Pending Payments` : 'Fully Cleared'}
          </span>
        </div>
        <Link 
          href={`/students?class=${encodeURIComponent(cls.className)}`}
          className="bg-savvy-blue p-2 rounded-xl text-white hover:bg-savvy-yellow hover:text-savvy-blue transition-all active:scale-90"
        >
          <ChevronRight className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}
