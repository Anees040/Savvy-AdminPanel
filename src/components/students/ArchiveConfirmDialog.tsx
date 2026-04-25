'use client';

import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import { archiveStudent, deleteStudentRecord } from '@/lib/firestore';
import { Student } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import { AlertTriangle, Trash2, Archive, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

interface ArchiveConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
}

export default function ArchiveConfirmDialog({ isOpen, onClose, student }: ArchiveConfirmDialogProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState<'archive' | 'delete' | null>(null);

  const handleArchive = async () => {
    if (!student) return;
    setLoading('archive');
    try {
      await archiveStudent(student.id, user?.email);
      toast.success('Student marked as Inactive');
      onClose();
    } catch {
      toast.error('Failed to update status.');
    } finally {
      setLoading(null);
    }
  };

  const handleDelete = async () => {
    if (!student) return;
    setLoading('delete');
    try {
      await deleteStudentRecord(student.id, student.name, user?.email);
      onClose();
    } catch {
      toast.error('Failed to delete record.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Manage Student Record"
      maxWidth="max-w-md"
    >
      <div className="space-y-6">
        <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-2xl border border-amber-100">
          <div className="h-12 w-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="h-6 w-6 text-amber-600" />
          </div>
          <div>
            <h4 className="text-sm font-black text-amber-900">Modifying {student?.name}</h4>
            <p className="text-xs text-amber-700 font-medium">Please choose the appropriate action for this record.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {/* Archive Option */}
          <button
            onClick={handleArchive}
            disabled={!!loading}
            className="flex items-center gap-4 p-4 rounded-2xl border-2 border-savvy-slate-100 hover:border-savvy-blue hover:bg-savvy-blue/5 transition-all text-left group"
          >
            <div className="h-10 w-10 rounded-xl bg-savvy-slate-50 flex items-center justify-center group-hover:bg-savvy-blue group-hover:text-white transition-colors">
              <Archive className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-black text-savvy-slate-800">Archive (Set Inactive)</div>
              <div className="text-[10px] text-savvy-slate-500 font-medium">Keeps data but hides it from active lists. Safe for later retrieval.</div>
            </div>
            {loading === 'archive' && <div className="h-4 w-4 border-2 border-savvy-blue border-t-transparent rounded-full animate-spin" />}
          </button>

          {/* Delete Option */}
          <button
            onClick={handleDelete}
            disabled={!!loading}
            className="flex items-center gap-4 p-4 rounded-2xl border-2 border-savvy-slate-100 hover:border-rose-500 hover:bg-rose-50 transition-all text-left group"
          >
            <div className="h-10 w-10 rounded-xl bg-savvy-slate-50 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-colors">
              <Trash2 className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-black text-rose-600">Permanent Delete</div>
              <div className="text-[10px] text-rose-400 font-medium">Removes record completely from database. This cannot be undone.</div>
            </div>
            {loading === 'delete' && <div className="h-4 w-4 border-2 border-rose-500 border-t-transparent rounded-full animate-spin" />}
          </button>
        </div>

        <div className="flex items-center gap-2 p-3 bg-savvy-slate-50 rounded-xl border border-savvy-slate-100">
          <ShieldAlert className="h-4 w-4 text-savvy-slate-400" />
          <span className="text-[9px] font-black uppercase tracking-widest text-savvy-slate-400">Action will be logged in Admin Audit Trail</span>
        </div>
      </div>
    </Modal>
  );
}
