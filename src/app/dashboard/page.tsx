'use client';

import { useData } from '@/context/DataContext';
import StatsCard from '@/components/dashboard/StatsCard';
import RecentStudentsTable from '@/components/dashboard/RecentStudentsTable';
import Button from '@/components/ui/Button';
import AddStudentModal from '@/components/students/AddStudentModal';
import { Users, CheckCircle, AlertCircle, BookOpen, Plus, Sparkles } from 'lucide-react';
import { useState } from 'react';
import dynamic from 'next/dynamic';

const StudentsByClassChart = dynamic(
  () => import('@/components/dashboard/StudentsByClassChart'),
  { 
    loading: () => <div className="h-64 bg-white rounded-xl animate-pulse border border-slate-100" />,
    ssr: false 
  }
);

export default function DashboardPage() {
  const { students, loading, stats, classes } = useData();
  const [showAddModal, setShowAddModal] = useState(false);

  const showSkeleton = loading && students.length === 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-savvy-blue rounded-2xl p-6 md:p-10 text-white shadow-xl shadow-savvy-blue/10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
              <Sparkles className="h-4 w-4 text-savvy-yellow" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-savvy-yellow/80">Campus Overview</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-black tracking-tight mb-2">
              Welcome to <span className="text-savvy-yellow">Savvy Portal</span>
            </h1>
            <p className="text-indigo-100/70 max-w-lg text-base leading-relaxed font-medium">
              Academic operations hub for Harram Campus.
            </p>
          </div>
          <Button 
            variant="savvy" 
            onClick={() => setShowAddModal(true)}
            className="py-3 px-6 rounded-xl text-sm"
          >
            <Plus className="h-4 w-4 mr-2 stroke-[3px]" /> New Enrollment
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div data-cy="stat-total">
          <StatsCard
            title="Total Students"
            value={stats.activeStudents}
            icon={Users}
            color="indigo"
            loading={showSkeleton}
          />
        </div>
        <div data-cy="stat-paid">
          <StatsCard
            title="Fees Cleared"
            value={stats.paidStudents}
            icon={CheckCircle}
            color="green"
            loading={showSkeleton}
          />
        </div>
        <div data-cy="stat-unpaid">
          <StatsCard
            title="Pending Fees"
            value={stats.unpaidStudents}
            icon={AlertCircle}
            color="rose"
            loading={showSkeleton}
          />
        </div>
        <div data-cy="stat-classes">
          <StatsCard
            title="Active Classes"
            value={stats.totalClasses}
            icon={BookOpen}
            color="yellow"
            loading={showSkeleton}
          />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <div className="bg-white rounded-2xl p-6 border border-savvy-slate-100 shadow-sm">
            <h3 className="text-lg font-black text-savvy-slate-900 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-savvy-yellow rounded-full"></span>
              Class Distribution
            </h3>
            <StudentsByClassChart students={students} loading={showSkeleton} />
          </div>
        </div>

        <div className="space-y-6">
          <div data-cy="recent-students-table">
            <RecentStudentsTable students={students} loading={showSkeleton} />
          </div>
        </div>
      </div>

      <AddStudentModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        classes={classes}
        students={students}
      />
    </div>
  );
}
