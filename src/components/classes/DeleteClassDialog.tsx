'use client';

import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { deleteClass } from '@/lib/firestore';
import { Class as ClassType } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';
import toast from 'react-hot-toast';

interface DeleteClassDialogProps {
  isOpen: boolean;
  onClose: () => void;
  cls: ClassType | null;
}

export default function DeleteClassDialog({ isOpen, onClose, cls }: DeleteClassDialogProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (!cls) return;
    setLoading(true);
    try {
      await deleteClass(cls.id, cls.className, user?.email);
      toast.success('Class deleted successfully');
      onClose();
    } catch {
      toast.error('Failed to delete class.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ConfirmDialog
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={handleConfirm}
      title={`Delete ${cls?.className ?? 'Class'}?`}
      message="Removing this class will not delete its students, but they will be marked as having no active class. Continue?"
      confirmLabel="Delete Class"
      loading={loading}
      variant="danger"
    />
  );
}
