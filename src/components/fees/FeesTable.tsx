'use client';

import { Student, Class as ClassType } from '@/types';
import Button from '@/components/ui/Button';
import { updateStudent } from '@/lib/firestore';
import { useState, useMemo } from 'react';
import toast from 'react-hot-toast';
import { Search } from 'lucide-react';
import Select from '@/components/ui/Select';
import { useDebounce } from '@/hooks/useDebounce';

interface FeesTableProps {
  students: Student[];
  type: 'paid' | 'unpaid';
  classes: ClassType[];
}

export default function FeesTable({ students, type, classes }: FeesTableProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 300);
  const [classFilter, setClassFilter] = useState('');

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const matchSearch = debouncedSearch
        ? s.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          s.studentId.toLowerCase().includes(debouncedSearch.toLowerCase())
        : true;
      const matchClass = classFilter ? s.className === classFilter : true;
      return matchSearch && matchClass;
    });
  }, [students, debouncedSearch, classFilter]);

  const handleToggle = async (student: Student) => {
    setLoadingId(student.id);
    const newStatus = type === 'unpaid' ? 'paid' : 'unpaid';
    
    try {
      await updateStudent(student.id, { feesStatus: newStatus });
      toast.success(`Marked as ${newStatus}`);
    } catch {
      toast.error('Failed to update fees status.');
    } finally {
      setLoadingId(null);
    }
  };

  const classOptions = [
    { value: '', label: 'All Classes' },
    ...classes.map((c) => ({ value: c.className, label: c.className })),
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-savvy-slate-400" />
          <input
            data-cy="fees-search"
            type="text"
            placeholder="Search by name or ID..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full bg-savvy-slate-50 border border-savvy-slate-100 rounded-xl pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-savvy-yellow"
          />
        </div>
        <Select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          options={classOptions}
          className="sm:w-40 bg-savvy-slate-50 border-savvy-slate-100 text-xs"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-savvy-slate-400 text-xs font-black uppercase tracking-widest">
            {type === 'unpaid'
              ? '🎉 All fees cleared'
              : 'No records found'}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-savvy-slate-50 border-b border-savvy-slate-100">
                {['Student ID', 'Full Name', 'Class', 'Guardian', 'Contact', 'Action'].map((h) => (
                  <th key={h} className="py-3 px-4 text-[10px] font-black uppercase tracking-widest text-savvy-slate-400 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-savvy-slate-50">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-savvy-slate-50 transition-colors group">
                  <td className="py-3 px-4">
                    <div className="bg-savvy-blue/5 text-savvy-blue px-2 py-0.5 rounded-lg font-black text-[10px] inline-block border border-savvy-blue/10">
                      {s.studentId}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs font-bold text-savvy-slate-900 group-hover:text-savvy-blue transition-colors">{s.name}</td>
                  <td className="py-3 px-4 text-xs font-bold text-savvy-slate-700">{s.className}</td>
                  <td className="py-3 px-4 text-xs text-savvy-slate-600 font-medium">{s.guardianName}</td>
                  <td className="py-3 px-4 text-xs text-savvy-slate-600 font-mono">{s.contact}</td>
                  <td className="py-3 px-4">
                    <Button
                      data-cy={type === 'unpaid' ? 'mark-paid-btn' : 'mark-unpaid-btn'}
                      variant={type === 'unpaid' ? 'savvy' : 'danger'}
                      className="text-[10px] py-1 px-3 min-w-[100px]"
                      loading={loadingId === s.id}
                      onClick={() => handleToggle(s)}
                    >
                      {type === 'unpaid' ? 'Mark Paid' : 'Mark Unpaid'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
