import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc,
  query, 
  where, 
  orderBy, 
  limit, 
  serverTimestamp,
  writeBatch,
  FirestoreError,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase/config';
import { Student, Settings, StudentFormData } from '@/types';
import toast from 'react-hot-toast';

// --- LOGGING UTILITY ---
async function logActivity(action: string, details: string, userEmail: string | null | undefined) {
  try {
    await addDoc(collection(db, 'activity'), {
      action,
      details,
      user: userEmail ?? 'System',
      timestamp: serverTimestamp(),
    });
  } catch (err) {
    console.error('Failed to log activity:', err);
  }
}

// Helper to check for offline/connection errors
export function isFirebaseOfflineError(error: unknown): boolean {
  if (error instanceof Error) {
    const fError = error as FirestoreError;
    return (
      error.message.toLowerCase().includes('offline') || 
      error.message.toLowerCase().includes('unavailable') ||
      fError.code === 'unavailable' ||
      fError.code === 'failed-precondition'
    );
  }
  return false;
}

// --- STUDENTS CRUD ---
export async function addStudent(data: StudentFormData & { gender: 'Male' | 'Female' | 'Other' }, userEmail?: string | null) {
  try {
    const studentsRef = collection(db, 'students');
    const q = query(studentsRef, where('studentId', '==', data.studentId.trim()));
    const existing = await getDocs(q);
    
    if (!existing.empty) {
      const error = new Error('Student ID already exists');
      throw error;
    }

    const docRef = await addDoc(studentsRef, {
      ...data,
      studentId: data.studentId.trim(),
      feesAmount: data.feesAmount ?? 0,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await logActivity('ADD_STUDENT', `Added student ${data.name} (${data.studentId})`, userEmail);
    return docRef;
  } catch (error) {
    if (isFirebaseOfflineError(error)) {
      toast.error('Connection issue — check your internet');
    }
    throw error;
  }
}

export async function updateStudent(id: string, data: Partial<Student>, userEmail?: string | null) {
  try {
    const studentRef = doc(db, 'students', id);
    await updateDoc(studentRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
    await logActivity('UPDATE_STUDENT', `Updated student details (ID: ${id})`, userEmail);
  } catch (error) {
    if (isFirebaseOfflineError(error)) {
      toast.error('Connection issue — check your internet');
    } else {
      toast.error('Failed to update student');
    }
    throw error;
  }
}

export async function deleteStudentRecord(id: string, name: string, userEmail?: string | null) {
  try {
    const studentRef = doc(db, 'students', id);
    await deleteDoc(studentRef);
    await logActivity('DELETE_STUDENT', `Permanently deleted student ${name}`, userEmail);
    toast.success('Student record permanently deleted');
  } catch (error) {
    toast.error('Failed to delete student');
    throw error;
  }
}

export async function archiveStudent(id: string, userEmail?: string | null) {
  try {
    const studentRef = doc(db, 'students', id);
    await updateDoc(studentRef, {
      status: 'inactive',
      updatedAt: serverTimestamp(),
    });
    await logActivity('ARCHIVE_STUDENT', `Archived student (ID: ${id})`, userEmail);
  } catch (error) {
    if (isFirebaseOfflineError(error)) {
      toast.error('Connection issue — check your internet');
    } else {
      toast.error('Failed to archive student');
    }
    throw error;
  }
}

export async function archiveAllUnpaid(userEmail?: string | null) {
  try {
    const q = query(
      collection(db, 'students'), 
      where('feesStatus', '==', 'unpaid'),
      where('status', '==', 'active')
    );
    const snap = await getDocs(q);
    const batch = writeBatch(db);
    
    snap.docs.forEach((d) => {
      batch.update(d.ref, { 
        status: 'inactive', 
        updatedAt: serverTimestamp() 
      });
    });
    
    await batch.commit();
    await logActivity('BATCH_ARCHIVE', `Archived ${snap.size} unpaid students`, userEmail);
    return snap.size;
  } catch (error) {
    if (isFirebaseOfflineError(error)) {
      toast.error('Connection issue — check your internet');
    } else {
      toast.error('Failed to archive students');
    }
    throw error;
  }
}

// --- CLASSES CRUD ---
export async function addClass(data: { className: string; section?: string }, userEmail?: string | null) {
  try {
    const classesRef = collection(db, 'classes');
    const q = query(classesRef, where('className', '==', data.className.trim()));
    const existing = await getDocs(q);
    
    if (!existing.empty) {
      throw new Error('Class already exists');
    }

    const docRef = await addDoc(classesRef, {
      ...data,
      className: data.className.trim(),
      createdAt: serverTimestamp(),
    });

    await logActivity('ADD_CLASS', `Created class ${data.className}`, userEmail);
    return docRef;
  } catch (error) {
    if (isFirebaseOfflineError(error)) {
      toast.error('Connection issue — check your internet');
    }
    throw error;
  }
}

export async function deleteClass(id: string, name: string, userEmail?: string | null) {
  try {
    const classRef = doc(db, 'classes', id);
    await deleteDoc(classRef);
    await logActivity('DELETE_CLASS', `Deleted class ${name}`, userEmail);
  } catch (error) {
    toast.error('Failed to delete class');
    throw error;
  }
}

// --- SETTINGS & ADMINS ---
export async function getSettings() {
  try {
    const settingsRef = doc(db, 'settings', 'school');
    const snap = await getDoc(settingsRef);
    if (snap.exists()) return snap.data() as Settings;
    return null;
  } catch {
    return null;
  }
}

export async function updateSettings(data: Settings, userEmail?: string | null) {
  try {
    const settingsRef = doc(db, 'settings', 'school');
    await setDoc(settingsRef, {
      ...data,
      updatedAt: serverTimestamp(),
    }, { merge: true });
    await logActivity('UPDATE_SETTINGS', `Updated school settings`, userEmail);
  } catch (error) {
    toast.error('Failed to update settings');
    throw error;
  }
}

export async function getActivityLogs() {
  try {
    const q = query(collection(db, 'activity'), orderBy('timestamp', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: (doc.data().timestamp as Timestamp)?.toDate() ?? new Date(),
    }));
  } catch (err) {
    console.error('Error fetching logs:', err);
    return [];
  }
}

// --- ID GENERATOR ---
export async function getNextStudentId() {
  try {
    const q = query(collection(db, 'students'), orderBy('studentId', 'desc'), limit(1));
    const snap = await getDocs(q);
    if (snap.empty) return 'S-1001';
    
    const lastId = snap.docs[0].data().studentId as string;
    const parts = lastId.split('-');
    const num = parseInt(parts[1] || '1000');
    return `S-${num + 1}`;
  } catch {
    return `S-${Math.floor(Math.random() * 9000) + 1000}`;
  }
}
