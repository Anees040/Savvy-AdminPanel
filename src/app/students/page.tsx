'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { useData } from '@/context/DataContext';
import { useDebounce } from '@/hooks/useDebounce';
import StudentFilters from '@/components/students/StudentFilters';
import StudentTable from '@/components/students/StudentTable';
import AddStudentModal from '@/components/students/AddStudentModal';
import EditStudentModal from '@/components/students/EditStudentModal';
import ArchiveConfirmDialog from '@/components/students/ArchiveConfirmDialog';
import Button from '@/components/ui/Button';
import { Student } from '@/types';
import { Plus, Users, Search } from 'lucide-react';

export default function StudentsPage() {
  const { students, classes, loading } = useData();
  const searchParams = useSearchParams();

  // Search input and its debounced version
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 300);

  // Initialize from URL params
  const [classFilter, setClassFilter] = useState(() => searchParams.get('class') || '');
  const [feesFilter, setFeesFilter] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('active');

  const [showAddModal, setShowAddModal] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [archiveStudent, setArchiveStudent] = useState<Student | null>(null);

  // Keep filter in sync if URL changes externally
  useEffect(() => {
    const cls = searchParams.get('class');
    if (cls && cls !== classFilter) {
      setClassFilter(cls);
    }
  }, [searchParams, classFilter]);

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const matchSearch = debouncedSearch
        ? s.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          s.studentId.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          s.guardianName.toLowerCase().includes(debouncedSearch.toLowerCase())
        : true;
      const matchClass = classFilter ? s.className === classFilter : true;
      const matchFees = feesFilter ? s.feesStatus === feesFilter : true;
      const matchGender = genderFilter ? s.gender === genderFilter : true;
      const matchStatus = statusFilter ? s.status === statusFilter : true;
      return matchSearch && matchClass && matchFees && matchGender && matchStatus;
    });
  }, [students, debouncedSearch, classFilter, feesFilter, genderFilter, statusFilter]);

  const hasActiveFilters = !!(searchInput || classFilter || feesFilter || genderFilter || statusFilter !== 'active');

  const clearFilters = useCallback(() => {
    setSearchInput('');
    setClassFilter('');
    setFeesFilter('');
    setGenderFilter('');
    setStatusFilter('active');
  }, []);

  const handleEdit = useCallback((s: Student) => setEditStudent(s), []);
  const handleArchive = useCallback((s: Student) => setArchiveStudent(s), []);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-savvy-slate-900 tracking-tight flex items-center gap-3">
            <Users className="h-8 w-8 text-savvy-blue" />
            Student Database
          </h1>
          <p className="text-savvy-slate-500 font-medium mt-1">Manage enrollments, records and academic status.</p>
        </div>
        <Button 
          variant="primary" 
          data-cy="add-student-btn"
          onClick={() => setShowAddModal(true)}
          className="bg-savvy-blue hover:bg-savvy-blue-dark text-white font-bold py-3.5 px-8 rounded-2xl shadow-xl shadow-savvy-blue/20 transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-2"
        >
          <Plus className="h-5 w-5 stroke-[3px]" /> Enroll New Student
        </Button>
      </div>

      {/* Filter Section */}
      <div className="bg-white rounded-[2rem] p-8 border border-savvy-slate-100 shadow-xl shadow-savvy-slate-200/50">
        <div className="flex items-center gap-2 mb-6">
          <Search className="h-5 w-5 text-savvy-yellow" />
          <h3 className="font-black text-savvy-slate-800 uppercase tracking-widest text-xs">Search & Filter</h3>
        </div>
        <StudentFilters
          search={searchInput}
          onSearchChange={setSearchInput}
          classFilter={classFilter}
          onClassFilterChange={setClassFilter}
          feesFilter={feesFilter}
          onFeesFilterChange={setFeesFilter}
          genderFilter={genderFilter}
          onGenderFilterChange={setGenderFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          classes={classes}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />
      </div>

      {/* Table Section */}
      <div data-cy="students-table" className="bg-white rounded-[2rem] border border-savvy-slate-100 shadow-xl shadow-savvy-slate-200/50 overflow-hidden">
        <StudentTable
          students={filtered}
          loading={loading && students.length === 0}
          onEdit={handleEdit}
          onArchive={handleArchive}
          onAddNew={() => setShowAddModal(true)}
        />
      </div>

      <AddStudentModal 
        isOpen={showAddModal} 
        onClose={() => setShowAddModal(false)} 
        classes={classes} 
        students={students}
      />
      
      {editStudent && (
        <EditStudentModal 
          isOpen={!!editStudent} 
          onClose={() => setEditStudent(null)} 
          student={editStudent} 
          classes={classes} 
        />
      )}

      {archiveStudent && (
        <ArchiveConfirmDialog 
          isOpen={!!archiveStudent} 
          onClose={() => setArchiveStudent(null)} 
          student={archiveStudent} 
        />
      )}
    </div>
  );
}
