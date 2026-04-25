'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Skeleton from '@/components/ui/Skeleton';

interface FeesDonutChartProps {
  paid: number;
  unpaid: number;
  loading?: boolean;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    payload: unknown;
  }>;
}

const COLORS = ['#10b981', '#f43f5e']; // Emerald 500 and Rose 500

const CustomTooltip = ({ active, payload }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-sm text-white px-4 py-3 rounded-xl shadow-xl shadow-slate-900/20 border border-slate-700/50 pointer-events-none">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">{payload[0].name}</p>
        <p className="text-lg font-bold">
          {payload[0].value} <span className="text-sm font-medium text-slate-400">students</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function FeesDonutChart({ paid, unpaid, loading }: FeesDonutChartProps) {
  const data = [
    { name: 'Paid', value: paid },
    { name: 'Unpaid', value: unpaid },
  ];
  const total = paid + unpaid;

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-100/60 p-6 md:p-8 animate-pulse h-full">
        <Skeleton className="h-6 w-40 rounded-md mb-6" />
        <Skeleton className="h-[240px] w-[240px] rounded-full mx-auto" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-slate-100/60 p-6 md:p-8 h-full flex flex-col relative overflow-hidden group">
      {/* Decorative gradient blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-t from-emerald-100/30 to-rose-100/30 rounded-full blur-3xl opacity-50 z-0"></div>

      <h3 className="text-xl font-bold text-slate-800 tracking-tight z-10 mb-2">Fees Overview</h3>
      <p className="text-sm text-slate-500 font-medium mb-6 z-10">Real-time tuition collection status</p>
      
      {total === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1 py-12 z-10">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4">
            <div className="w-8 h-8 border-4 border-slate-200 rounded-full border-t-slate-300 animate-spin"></div>
          </div>
          <p className="text-sm font-medium text-slate-400">No enrollment data yet</p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-center min-h-[240px] z-10">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={6}
                dataKey="value"
                stroke="none"
                cornerRadius={8}
              >
                {data.map((_, i) => (
                  <Cell key={`cell-${i}`} fill={COLORS[i]} className="hover:opacity-80 transition-opacity duration-300" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          
          <div className="flex justify-center gap-8 mt-6 w-full">
            <div className="flex items-center gap-2.5 px-4 py-2 bg-emerald-50/50 rounded-xl border border-emerald-100/50">
              <div className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-sm shadow-emerald-500/30" />
              <span className="text-sm font-bold text-slate-700">Paid: <span className="text-emerald-600">{paid}</span></span>
            </div>
            <div className="flex items-center gap-2.5 px-4 py-2 bg-rose-50/50 rounded-xl border border-rose-100/50">
              <div className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-rose-400 to-rose-600 shadow-sm shadow-rose-500/30" />
              <span className="text-sm font-bold text-slate-700">Unpaid: <span className="text-rose-600">{unpaid}</span></span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
