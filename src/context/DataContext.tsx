'use client';

import React, { createContext, useContext, useEffect, useState, useMemo, useRef } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { useAuth } from '@/hooks/useAuth';
import { sortClassesByLevel } from '@/lib/utils';
import type { Student, Class } from '@/types';

const STUDENTS_CACHE_KEY = 'savvy-students-cache-v4';
const CLASSES_CACHE_KEY = 'savvy-classes-cache-v4';

function toDate(value: unknown): Date {
  if (value instanceof Date) return value;
  const parsed = typeof value === 'string' || typeof value === 'number'
    ? new Date(value)
    : new Date();
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

function getInitialData<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const cached = localStorage.getItem(key);
    if (!cached) return [];
    const parsed = JSON.parse(cached) as Array<Record<string, unknown>>;
    return parsed.map((item) => ({
      ...item,
      createdAt: toDate(item.createdAt),
      updatedAt: item.updatedAt ? toDate(item.updatedAt) : undefined,
    })) as T[];
  } catch {
    return [];
  }
}

interface DataContextType {
  students: Student[];
  classes: Class[];
  loading: boolean;
  stats: {
    activeStudents: number;
    totalRecords: number;
    paidStudents: number;
    unpaidStudents: number;
    totalClasses: number;
    studentsByClass: { name: string; count: number }[];
  };
}

const DataContext = createContext<DataContextType>({
  students: [],
  classes: [],
  loading: true,
  stats: {
    activeStudents: 0,
    totalRecords: 0,
    paidStudents: 0,
    unpaidStudents: 0,
    totalClasses: 0,
    studentsByClass: [],
  }
});

export function DataProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [students, setStudents] = useState<Student[]>(() => getInitialData<Student>(STUDENTS_CACHE_KEY));
  const [classes, setClasses] = useState<Class[]>(() => getInitialData<Class>(CLASSES_CACHE_KEY));
  const [initialFetchDone, setInitialFetchDone] = useState(false);
  
  const resCount = useRef(0);

  useEffect(() => {
    if (!user) {
      setStudents([]);
      setClasses([]);
      setInitialFetchDone(false);
      return;
    }

    resCount.current = 0;
    const markDone = () => {
      resCount.current++;
      if (resCount.current >= 2) setInitialFetchDone(true);
    };

    const safetyTimer = setTimeout(() => {
      if (!initialFetchDone) setInitialFetchDone(true);
    }, 4000);

    const q1 = query(collection(db, 'students'), orderBy('studentId', 'asc'));
    const unsubStudents = onSnapshot(q1, (snap) => {
      const nextStudents = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.() ?? toDate(doc.data().createdAt),
        updatedAt: doc.data().updatedAt?.toDate?.() ?? toDate(doc.data().updatedAt),
      })) as Student[];

      setStudents(nextStudents);
      try { localStorage.setItem(STUDENTS_CACHE_KEY, JSON.stringify(nextStudents)); } catch {}
      markDone();
    }, (err) => {
      console.error('Students snapshot error:', err);
      markDone();
    });

    const unsubClasses = onSnapshot(collection(db, 'classes'), (snap) => {
      const nextClasses = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.() ?? toDate(doc.data().createdAt),
      })) as Class[];

      // SORTING BY LEVEL
      const sortedClasses = sortClassesByLevel(nextClasses);
      setClasses(sortedClasses);
      try { localStorage.setItem(CLASSES_CACHE_KEY, JSON.stringify(sortedClasses)); } catch {}
      markDone();
    }, (err) => {
      console.error('Classes snapshot error:', err);
      markDone();
    });

    return () => {
      clearTimeout(safetyTimer);
      unsubStudents();
      unsubClasses();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const stats = useMemo(() => {
    const active = students.filter(s => s.status === 'active');
    
    // Sort studentsByClass by the predefined levels
    const classMap: Record<string, number> = {};
    active.forEach(s => {
      classMap[s.className] = (classMap[s.className] || 0) + 1;
    });

    const studentsByClass = sortClassesByLevel(
      Object.entries(classMap).map(([name, count]) => ({ className: name, count }))
    ).map(item => ({ name: item.className, count: item.count }));

    return {
      activeStudents: active.length,
      totalRecords: students.length,
      paidStudents: active.filter(s => s.feesStatus === 'paid').length,
      unpaidStudents: active.filter(s => s.feesStatus === 'unpaid').length,
      totalClasses: classes.length,
      studentsByClass,
    };
  }, [students, classes]);

  const isLoading = !initialFetchDone && students.length === 0 && classes.length === 0;

  return (
    <DataContext.Provider value={{ students, classes, loading: isLoading, stats }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
