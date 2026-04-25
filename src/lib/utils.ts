import { format } from 'date-fns';

export const CLASS_LEVELS = [
  'Nursery',
  'PG',
  'KG',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
];

export function sortClassesByLevel<T extends { className: string }>(classes: T[]): T[] {
  return [...classes].sort((a, b) => {
    const indexA = CLASS_LEVELS.indexOf(a.className);
    const indexB = CLASS_LEVELS.indexOf(b.className);
    
    // If not found in the predefined list, put at the end
    const valA = indexA === -1 ? 999 : indexA;
    const valB = indexB === -1 ? 999 : indexB;
    
    return valA - valB;
  });
}

export function formatDate(date: Date | string | number): string {
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return 'N/A';
    return format(d, 'MMM dd, yyyy');
  } catch {
    return 'N/A';
  }
}
