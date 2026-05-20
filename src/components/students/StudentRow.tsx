'use client';

import React from 'react';
import { Student } from '@/types';
import Badge from '@/components/ui/Badge';
import { Edit3, Trash2, Phone, User as UserIcon } from 'lucide-react';

interface StudentRowProps {
  student: Student;
  index: number;
  onEdit: (student: Student) => void;
  onArchive: (student: Student) => void;
}

function StudentRow({ student, index, onEdit, onArchive }: StudentRowProps) {
  const isPaid = student.feesStatus === 'paid';
  
  return (
    <tr data-cy="student-row" className="group hover:bg-savvy-slate-50 transition-all duration-200">
      <td className="py-3.5 px-6">
        <span className="text-[10px] font-black text-savvy-slate-300">{String(index + 1).padStart(2, '0')}</span>
      </td>
      <td className="py-3.5 px-6">
        <div className="bg-savvy-blue/5 text-savvy-blue px-2.5 py-1 rounded-lg font-black text-[10px] inline-block border border-savvy-blue/10">
          {student.studentId}
        </div>
      </td>
      <td className="py-3.5 px-6">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-indigo-50 text-savvy-blue flex items-center justify-center font-black border border-indigo-100 group-hover:bg-savvy-blue group-hover:text-white transition-colors duration-200 text-xs">
            {student.name.charAt(0)}
          </div>
          <div>
            <div className="text-sm font-bold text-savvy-slate-900 group-hover:text-savvy-blue transition-colors leading-tight">{student.name}</div>
            <div className="text-[9px] text-savvy-slate-400 font-bold uppercase tracking-wider">{student.gender}</div>
          </div>
        </div>
      </td>
      <td className="py-3.5 px-6">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-savvy-yellow"></div>
          <span className="text-xs font-bold text-savvy-slate-700">{student.className}</span>
        </div>
      </td>
      <td className="py-3.5 px-6">
        <div className="flex items-center gap-1.5 text-savvy-slate-600">
          <UserIcon className="h-3 w-3 text-savvy-slate-400" />
          <span className="text-xs font-medium">{student.guardianName}</span>
        </div>
      </td>
      <td className="py-3.5 px-6">
        <div className="flex items-center gap-1.5 text-savvy-slate-600">
          <Phone className="h-3 w-3 text-savvy-slate-400" />
          <span className="font-mono text-[11px]">{student.contact}</span>
        </div>
      </td>
      <td className="py-3.5 px-6">
        <Badge variant={isPaid ? 'success' : 'danger'} className="scale-90 origin-left">
          {isPaid ? 'Cleared' : 'Pending'}
        </Badge>
      </td>
      <td className="py-3.5 px-6">
        <div className="flex items-center justify-center gap-1.5">
          <button
            data-cy="edit-btn"
            onClick={() => onEdit(student)}
            className="p-2 rounded-lg bg-white border border-savvy-slate-100 text-savvy-slate-400 hover:bg-savvy-blue hover:text-white hover:border-savvy-blue transition-all duration-200"
            title="Edit"
          >
            <Edit3 className="h-3.5 w-3.5" />
          </button>
          <button
            data-cy="archive-btn"
            onClick={() => onArchive(student)}
            className="p-2 rounded-lg bg-white border border-savvy-slate-100 text-savvy-slate-400 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all duration-200"
            title="Archive"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default React.memo(StudentRow);
