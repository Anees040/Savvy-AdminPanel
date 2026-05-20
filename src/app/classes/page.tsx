'use client';

import { useState } from 'react';
import { useData } from '@/context/DataContext';
import ClassCard from '@/components/classes/ClassCard';
import AddClassModal from '@/components/classes/AddClassModal';
import DeleteClassDialog from '@/components/classes/DeleteClassDialog';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import Skeleton from '@/components/ui/Skeleton';
import { Class as ClassType } from '@/types';
import { Plus, BookOpen } from 'lucide-react';

export default function ClassesPage() {
  const { classes, students, loading } = useData();
  const [showAddModal, setShowAddModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ClassType | null>(null);

  if (loading && classes.length === 0) {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="h-8 w-48 bg-slate-200 rounded-lg animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-56 w-full rounded-[2.5rem]" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-savvy-slate-900 tracking-tight flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-savvy-blue" />
            Class Management
          </h1>
          <p className="text-savvy-slate-500 font-medium mt-1">Organize student groups, sections and distributions.</p>
        </div>
        <Button 
          variant="primary" 
          data-cy="add-class-btn"
          onClick={() => setShowAddModal(true)}
          className="bg-savvy-blue hover:bg-savvy-blue-dark text-white font-bold py-3.5 px-8 rounded-2xl shadow-xl shadow-savvy-blue/20 transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-2"
        >
          <Plus className="h-5 w-5 stroke-[3px]" /> Create New Class
        </Button>
      </div>

      {classes.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] p-12 border border-savvy-slate-100 shadow-xl shadow-savvy-slate-200/50">
          <EmptyState
            icon={BookOpen}
            title="No classes established yet"
            description="Start by creating classes to organize your student database."
            actionLabel="+ Add Class"
            onAction={() => setShowAddModal(true)}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((cls) => (
            <ClassCard
              key={cls.id}
              cls={cls}
              students={students}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      <AddClassModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        existingNames={classes.map((c) => c.className)}
      />
      <DeleteClassDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        cls={deleteTarget}
      />
    </div>
  );
}
