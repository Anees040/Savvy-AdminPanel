'use client';

import { useMemo } from 'react';
import { Student, Class, DashboardStats } from '@/types';

export function useDashboardStats(students: Student[], classes: Class[]): DashboardStats {
  return useMemo(() => {
    const active = students.filter((s) => s.status === 'active');
    
    return {
      activeStudents: active.length,
      totalRecords: students.length,
      paidStudents: active.filter((s) => s.feesStatus === 'paid').length,
      unpaidStudents: active.filter((s) => s.feesStatus === 'unpaid').length,
      totalClasses: classes.length,
    };
  }, [students, classes]);
}
