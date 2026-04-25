'use client';

import { Student } from '@/types';
import StudentRow from './StudentRow';
import Skeleton from '@/components/ui/Skeleton';
import EmptyState from '@/components/ui/EmptyState';
import { Users } from 'lucide-react';

interface StudentTableProps {
  students: Student[];
  loading: boolean;
  onEdit: (student: Student) => void;
  onArchive: (student: Student) => void;
  onAddNew: () => void;
}

export default function StudentTable({ 
  students, 
  loading, 
  onEdit, 
  onArchive,
  onAddNew
}: StudentTableProps) {
  if (loading) {
    return (
      <div className="p-6 space-y-3">
        {[...Array(8)].map((_, i) => (
          <Skeleton key={i} className="h-14 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="py-16">
        <EmptyState
          icon={Users}
          title="No students found"
          description="Try adjusting your filters or add a new student."
          actionLabel="+ Add Student"
          onAction={onAddNew}
        />
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-savvy-slate-50 border-b border-savvy-slate-100">
            <th className="py-4 px-6 text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest">#</th>
            <th className="py-4 px-6 text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest">ID</th>
            <th className="py-4 px-6 text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest">Full Name</th>
            <th className="py-4 px-6 text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest">Class</th>
            <th className="py-4 px-6 text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest">Guardian</th>
            <th className="py-4 px-6 text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest">Contact</th>
            <th className="py-4 px-6 text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest">Fees</th>
            <th className="py-4 px-6 text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-savvy-slate-50">
          {students.map((student, index) => (
            <StudentRow
              key={student.id}
              student={student}
              index={index}
              onEdit={onEdit}
              onArchive={onArchive}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
