'use client';

import { useState, useEffect, useCallback } from 'react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { Class as ClassType, Student, StudentFormData } from '@/types';
import { addStudent, getNextStudentId } from '@/lib/firestore';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

interface AddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  classes: ClassType[];
  students: Student[];
}

const emptyForm: StudentFormData = {
  studentId: '',
  name: '',
  contact: '',
  gender: '',
  className: '',
  guardianName: '',
  feesStatus: 'unpaid',
  feesAmount: undefined,
  notes: '',
  status: 'active',
};

function getNextStudentIdFromLocal(students: Student[]): string {
  if (!students.length) return 'S-1001';
  let maxNumericPart = 1000;
  students.forEach((student) => {
    const match = String(student.studentId).match(/(\d+)$/);
    if (match) {
      const numericPart = Number(match[1]);
      if (Number.isFinite(numericPart)) maxNumericPart = Math.max(maxNumericPart, numericPart);
    }
  });
  return `S-${maxNumericPart + 1}`;
}

export default function AddStudentModal({ isOpen, onClose, classes, students = [] }: AddStudentModalProps) {
  const { user } = useAuth();
  const [form, setForm] = useState<StudentFormData>({
    ...emptyForm,
    studentId: `STU-${Math.floor(Math.random() * 100000)}`,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const immediateId = getNextStudentIdFromLocal(students);
      setForm({ ...emptyForm, studentId: immediateId });
      setErrors({});
      
      let isCancelled = false;
      if (!students.length) {
        getNextStudentId().then((id) => {
          if (!isCancelled) setForm((prev) => ({ ...prev, studentId: id }));
        }).catch(() => {});
      }
      return () => { isCancelled = true; };
    }
  }, [isOpen, students]);

  const set = useCallback((field: keyof StudentFormData, value: string | number | undefined) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    const trimmedId = form.studentId.trim();
    
    if (!trimmedId) errs.studentId = 'Student ID is required';
    
    // Check for duplicate ID in local cache for instant feedback
    if (students.some(s => s.studentId === trimmedId)) {
      errs.studentId = 'This Student ID already exists';
    }

    if (!form.name.trim()) errs.name = 'Student name is required';
    if (form.name.trim().length < 3) errs.name = 'Name is too short';

    if (!form.contact.trim()) {
      errs.contact = 'Contact number is required';
    } else if (!/^\d{11}$/.test(form.contact.trim())) {
      errs.contact = 'Must be exactly 11 digits (e.g. 03001234567)';
    }

    if (!form.gender) errs.gender = 'Please select gender';
    if (!form.className) errs.className = 'Please select a class';
    if (!form.guardianName.trim()) errs.guardianName = 'Guardian name is required';
    
    if (form.feesStatus === 'paid') {
      if (!form.feesAmount || form.feesAmount <= 0) {
        errs.feesAmount = 'Enter the amount paid';
      }
    }
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSaving(true);
    
    try {
      // We use await here to ensure we catch the backend uniqueness check
      await addStudent(form as StudentFormData & { gender: 'Male' | 'Female' | 'Other' }, user?.email);
      toast.success('Student enrolled successfully!');
      onClose();
    } catch (err) {
      if (err instanceof Error && err.message === 'Student ID already exists') {
        setErrors(prev => ({ ...prev, studentId: 'This Student ID is already taken' }));
      } else {
        toast.error('Could not save student. Check your connection.');
      }
    } finally {
      setSaving(false);
    }
  };

  const classOptions = [
    { value: '', label: 'Select Class' },
    ...classes.map((c) => ({ value: c.className, label: c.className })),
  ];

  const genderOptions = [
    { value: '', label: 'Select Gender' },
    { value: 'Male', label: 'Male' },
    { value: 'Female', label: 'Female' },
    { value: 'Other', label: 'Other' },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="New Student Enrollment"
      maxWidth="max-w-xl"
      footer={
        <>
          <Button variant="secondary" data-cy="modal-cancel-btn" onClick={onClose} disabled={saving} className="rounded-xl px-6">Cancel</Button>
          <Button
            data-cy="modal-save-btn"
            variant="primary"
            onClick={handleSubmit}
            loading={saving}
            className="bg-savvy-blue hover:bg-savvy-blue-dark font-black rounded-xl px-8"
          >
            Confirm Enrollment
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Student ID" value={form.studentId} onChange={(e) => set('studentId', e.target.value)} error={errors.studentId} />
          <Input data-cy="modal-student-name" label="Full Name *" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input data-cy="modal-student-guardian" label="Guardian Name *" value={form.guardianName} onChange={(e) => set('guardianName', e.target.value)} error={errors.guardianName} />
          <Input data-cy="modal-student-contact" label="Contact Number *" value={form.contact} onChange={(e) => set('contact', e.target.value)} error={errors.contact} placeholder="03001234567" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select data-cy="modal-student-gender" label="Gender *" value={form.gender} onChange={(e) => set('gender', e.target.value)} options={genderOptions} error={errors.gender} />
          <Select data-cy="modal-student-class" label="Class *" value={form.className} onChange={(e) => set('className', e.target.value)} options={classOptions} error={errors.className} />
        </div>

        <div>
          <label className="block text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest mb-3">Fees Status</label>
          <div className="flex gap-3">
            {['paid', 'unpaid'].map((status) => (
              <label 
                key={status}
                data-cy={`modal-fees-${status}`}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all ${
                  form.feesStatus === status 
                  ? (status === 'paid' ? 'border-savvy-green bg-savvy-green/5 text-savvy-green' : 'border-rose-500 bg-rose-50 text-rose-600') 
                  : 'border-savvy-slate-100 bg-savvy-slate-50 text-savvy-slate-400'
                }`}
              >
                <input 
                  type="radio" 
                  name="feesStatus" 
                  value={status} 
                  checked={form.feesStatus === status} 
                  onChange={() => {
                    set('feesStatus', status);
                    if (status === 'unpaid') set('feesAmount', undefined);
                  }} 
                  className="sr-only" 
                />
                <span className="text-xs font-black uppercase tracking-widest">{status}</span>
              </label>
            ))}
          </div>
        </div>

        {form.feesStatus === 'paid' && (
          <div className="animate-fade-in">
            <Input
              label="Amount Paid (PKR) *"
              type="number"
              value={form.feesAmount?.toString() ?? ''}
              onChange={(e) => {
                const val = e.target.value;
                set('feesAmount', val ? Number(val) : undefined);
              }}
              error={errors.feesAmount}
              placeholder="e.g. 5000"
              min="1"
            />
          </div>
        )}

        <div className="space-y-1.5">
          <label className="block text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest">Notes (Optional)</label>
          <textarea
            data-cy="modal-student-notes"
            value={form.notes || ''}
            onChange={(e) => set('notes', e.target.value)}
            rows={2}
            placeholder="Additional notes about the student..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 focus:border-transparent transition-all resize-none"
          />
        </div>
      </div>
    </Modal>
  );
}
