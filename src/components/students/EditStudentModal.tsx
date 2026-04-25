'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { Student, StudentFormData, Class as ClassType } from '@/types';
import { updateStudent } from '@/lib/firestore';
import toast from 'react-hot-toast';

interface EditStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
  classes: ClassType[];
}

export default function EditStudentModal({ isOpen, onClose, student, classes }: EditStudentModalProps) {
  const [form, setForm] = useState<StudentFormData>({
    studentId: '',
    name: '',
    contact: '',
    gender: '',
    className: '',
    guardianName: '',
    feesStatus: 'unpaid',
    notes: '',
    status: 'active',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (student && isOpen) {
      setForm({
        studentId: student.studentId,
        name: student.name,
        contact: student.contact,
        gender: student.gender,
        className: student.className,
        guardianName: student.guardianName,
        feesStatus: student.feesStatus,
        notes: student.notes,
        status: student.status,
      });
      setErrors({});
    }
  }, [student, isOpen]);

  const set = (field: keyof StudentFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!form.studentId.trim()) errs.studentId = 'Student ID is required';
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!form.contact.trim()) errs.contact = 'Contact is required';
    else if (!/^\d+$/.test(form.contact.replace(/-/g, ''))) errs.contact = 'Contact must be numeric';
    if (!form.gender) errs.gender = 'Gender is required';
    if (!form.className) errs.className = 'Class is required';
    if (!form.guardianName.trim()) errs.guardianName = 'Guardian name is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!student || !validate()) return;
    setSaving(true);
    try {
      await updateStudent(student.id, form as StudentFormData & { gender: 'Male' | 'Female' | 'Other' });
      toast.success('Student updated successfully');
      onClose();
    } catch {
      toast.error('Failed to update student. Please try again.');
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
      title={`Edit Student — ${student?.name ?? ''}`}
      maxWidth="max-w-xl"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>Cancel</Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            loading={saving}
            className="rounded-xl px-5 font-semibold shadow-lg shadow-indigo-600/25"
          >
            Update Student
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <Input label="Student ID" value={form.studentId} onChange={(e) => set('studentId', e.target.value)} error={errors.studentId} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Full Name *" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
          <Input label="Contact Number *" value={form.contact} onChange={(e) => set('contact', e.target.value)} error={errors.contact} />
        </div>
        <Input label="Guardian Name *" value={form.guardianName} onChange={(e) => set('guardianName', e.target.value)} error={errors.guardianName} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select label="Gender *" value={form.gender} onChange={(e) => set('gender', e.target.value)} options={genderOptions} error={errors.gender} />
          <Select label="Class *" value={form.className} onChange={(e) => set('className', e.target.value)} options={classOptions} error={errors.className} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Fees Status *</label>
          <div className="flex gap-4">
            <label className={`flex items-center gap-2 px-4 py-2 rounded-xl border cursor-pointer transition-colors ${form.feesStatus === 'paid' ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : 'border-slate-200 text-slate-600 bg-slate-50'}`}>
              <input type="radio" name="editFeesStatus" value="paid" checked={form.feesStatus === 'paid'} onChange={() => set('feesStatus', 'paid')} className="sr-only" />
              <div className={`h-4 w-4 rounded-full border-2 ${form.feesStatus === 'paid' ? 'border-emerald-500 bg-emerald-500' : 'border-slate-300'}`}>
                {form.feesStatus === 'paid' && <div className="h-full w-full rounded-full bg-white scale-[0.4]" />}
              </div>
              Paid
            </label>
            <label className={`flex items-center gap-2 px-4 py-2 rounded-xl border cursor-pointer transition-colors ${form.feesStatus === 'unpaid' ? 'border-rose-400 bg-rose-50 text-rose-700' : 'border-slate-200 text-slate-600 bg-slate-50'}`}>
              <input type="radio" name="editFeesStatus" value="unpaid" checked={form.feesStatus === 'unpaid'} onChange={() => set('feesStatus', 'unpaid')} className="sr-only" />
              <div className={`h-4 w-4 rounded-full border-2 ${form.feesStatus === 'unpaid' ? 'border-rose-500 bg-rose-500' : 'border-slate-300'}`}>
                {form.feesStatus === 'unpaid' && <div className="h-full w-full rounded-full bg-white scale-[0.4]" />}
              </div>
              Unpaid
            </label>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
          <button
            type="button"
            onClick={() => set('status', form.status === 'active' ? 'inactive' : 'active')}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${form.status === 'active' ? 'bg-emerald-600' : 'bg-slate-300'}`}
          >
            <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${form.status === 'active' ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
          <span className="ml-3 text-sm text-slate-600">{form.status === 'active' ? 'Active' : 'Inactive'}</span>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Notes (optional)</label>
          <textarea
            rows={3}
            value={form.notes}
            onChange={(e) => set('notes', e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
      </div>
    </Modal>
  );
}
