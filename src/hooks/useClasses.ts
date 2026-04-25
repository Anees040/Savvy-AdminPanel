'use client';

import { useData } from '@/context/DataContext';

export function useClasses() {
  const { classes, loading } = useData();
  return { classes, loading };
}
