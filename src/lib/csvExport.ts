import { Student } from '@/types';

export function generateCSV(students: Student[], filename: string) {
  const headers = [
    'Student ID',
    'Name',
    'Class',
    'Guardian',
    'Contact',
    'Gender',
    'Fees Status',
    'Status',
    'Date Added',
  ];

  const rows = students.map((s) => [
    s.studentId,
    s.name,
    s.className,
    s.guardianName,
    s.contact,
    s.gender,
    s.feesStatus,
    s.status,
    s.createdAt.toLocaleDateString(),
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((r) => r.map((cell) => `"${cell}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
