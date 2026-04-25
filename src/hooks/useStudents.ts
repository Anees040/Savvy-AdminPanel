'use client';

import { useData } from '@/context/DataContext';

export function useStudents() {
  const { students, loading } = useData();
  return { students, loading };
}
