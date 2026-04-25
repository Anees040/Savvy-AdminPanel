'use client';

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import Skeleton from '@/components/ui/Skeleton';
import { Student } from '@/types';

interface StudentsByClassChartProps {
  students: Student[];
  loading?: boolean;
}

export default function StudentsByClassChart({ students, loading }: StudentsByClassChartProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
        <Skeleton className="h-5 w-40 mb-4" />
        <Skeleton className="h-52 w-full rounded-lg" />
      </div>
    );
  }

  const active = students.filter((s) => s.status === 'active');
  const classMap: Record<string, number> = {};
  active.forEach((s) => {
    classMap[s.className] = (classMap[s.className] || 0) + 1;
  });

  const data = Object.entries(classMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Students by Class</h3>
      {data.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-16">No student data yet</p>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis type="number" tick={{ fontSize: 12, fill: '#64748b' }} />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 12, fill: '#64748b' }}
              width={80}
            />
            <Tooltip
              contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(value: any) => [`${value} students`, 'Count']}
            />
            <Bar dataKey="count" fill="#4338ca" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
