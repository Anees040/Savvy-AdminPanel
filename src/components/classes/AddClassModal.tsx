'use client';

import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { addClass } from '@/lib/firestore';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

interface AddClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingNames: string[];
}

export default function AddClassModal({ isOpen, onClose, existingNames }: AddClassModalProps) {
  const { user } = useAuth();
  const [className, setClassName] = useState('');
  const [section, setSection] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    const trimmedName = className.trim();
    if (!trimmedName) {
      setError('Class name is required');
      return;
    }
    
    // INSTANT LOCAL CHECK
    if (existingNames.some(name => name.toLowerCase() === trimmedName.toLowerCase())) {
      setError('A class with this name already exists');
      return;
    }

    setSaving(true);
    try {
      // Backend check is also performed in addClass
      await addClass({ className: trimmedName, section: section.trim() }, user?.email);
      toast.success('Class created successfully');
      setClassName('');
      setSection('');
      setError('');
      onClose();
    } catch (err) {
      if (err instanceof Error && err.message === 'Class already exists') {
        setError('Class name already exists');
      } else {
        toast.error('Failed to add class. Check your connection.');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Class"
      maxWidth="max-w-md"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving} className="rounded-xl">Cancel</Button>
          <Button 
            variant="primary" 
            data-cy="save-class-btn"
            onClick={handleSubmit} 
            loading={saving}
            className="bg-savvy-blue hover:bg-savvy-blue-dark font-black rounded-xl px-8"
          >
            Create Class
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Input
          data-cy="class-name-input"
          label="Class Name *"
          value={className}
          onChange={(e) => { setClassName(e.target.value); setError(''); }}
          placeholder="e.g., Grade 5, Nursery"
          error={error}
        />
        <Input
          data-cy="class-section-input"
          label="Section / Stream (Optional)"
          value={section}
          onChange={(e) => setSection(e.target.value)}
          placeholder="e.g., Pink, Blue, Morning"
        />
        <p className="text-[10px] text-savvy-slate-400 font-medium bg-savvy-slate-50 p-3 rounded-lg border border-savvy-slate-100">
          Note: System will automatically organize classes by level (Nursery, PG, KG, Class 1...) in all views.
        </p>
      </div>
    </Modal>
  );
}
