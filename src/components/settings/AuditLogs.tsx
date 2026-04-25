'use client';

import { useEffect, useState } from 'react';
import { getActivityLogs } from '@/lib/firestore';
import { format } from 'date-fns';
import { History, User, Activity, Clock } from 'lucide-react';
import { ActivityLog } from '@/types';
import Skeleton from '@/components/ui/Skeleton';

export default function AuditLogs() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getActivityLogs().then(data => {
      setLogs(data as ActivityLog[]);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-black text-savvy-slate-900 flex items-center gap-2">
          <History className="h-4 w-4 text-savvy-blue" />
          Recent Activity Logs
        </h3>
        <span className="text-[10px] font-black text-savvy-slate-400 uppercase tracking-widest bg-savvy-slate-50 px-3 py-1 rounded-full border border-savvy-slate-100">
          Last 50 Actions
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-savvy-slate-100 divide-y divide-savvy-slate-50 overflow-hidden shadow-sm">
        {logs.length === 0 ? (
          <div className="p-12 text-center">
            <Activity className="h-8 w-8 text-savvy-slate-200 mx-auto mb-3" />
            <p className="text-xs font-bold text-savvy-slate-400">No activity recorded yet.</p>
          </div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="p-4 hover:bg-savvy-slate-50/50 transition-colors group">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  <div className="h-9 w-9 rounded-xl bg-savvy-blue/5 text-savvy-blue flex items-center justify-center flex-shrink-0 border border-savvy-blue/10 group-hover:bg-savvy-blue group-hover:text-white transition-all duration-300">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-savvy-slate-800 uppercase tracking-tight mb-0.5">
                      {log.action.replace('_', ' ')}
                    </div>
                    <p className="text-xs text-savvy-slate-500 font-medium">{log.details}</p>
                    <div className="flex items-center gap-3 mt-1.5">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-savvy-blue">
                        <User className="h-2.5 w-2.5" />
                        {log.user}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-savvy-slate-400">
                        <Clock className="h-2.5 w-2.5" />
                        {format(log.timestamp, 'MMM dd, hh:mm a')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
