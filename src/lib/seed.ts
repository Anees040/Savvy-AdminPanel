import { db } from '@/lib/firebase/config';
import { doc, setDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';

export async function seedDatabase() {
  try {
    // 1. Initial School Settings
    const settingsRef = doc(db, 'settings', 'school');
    await setDoc(settingsRef, {
      schoolName: 'Savvy School',
      campusName: 'Harram Campus',
      updatedAt: serverTimestamp(),
    }, { merge: true });

    // 2. Default Classes
    const classes = ['Pre-School', 'Nursery', 'KG', 'Class 1', 'Class 2', 'Class 3'];
    for (const cls of classes) {
      const q = collection(db, 'classes');
      // We'll just add them if the collection is empty
      await addDoc(q, {
        className: cls,
        createdAt: serverTimestamp(),
      });
    }

    // 3. Sample Student
    const studentsRef = collection(db, 'students');
    await addDoc(studentsRef, {
      studentId: 'S-1001',
      name: 'Sample Student',
      guardianName: 'Guardian Name',
      contact: '03001234567',
      gender: 'Male',
      className: 'KG',
      feesStatus: 'unpaid',
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    console.log('Database seeded successfully');
    return true;
  } catch (error) {
    console.error('Error seeding database:', error);
    return false;
  }
}
