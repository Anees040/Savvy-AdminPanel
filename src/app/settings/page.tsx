'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import Button from '@/components/ui/Button';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import AuditLogs from '@/components/settings/AuditLogs';
import { archiveAllUnpaid } from '@/lib/firestore';
import toast from 'react-hot-toast';
import { 
  Settings as SettingsIcon, 
  ShieldCheck, 
  Trash2, 
  User, 
  Users, 
  Activity,
  LogOut,
  Database
} from 'lucide-react';
import { logoutAdmin } from '@/lib/auth';

export default function SettingsPage() {
  const { user } = useAuth();
  const [showArchiveAll, setShowArchiveAll] = useState(false);
  const [archiving, setArchiving] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'logs' | 'danger'>('profile');

  const handleArchiveAll = async () => {
    setArchiving(true);
    try {
      const count = await archiveAllUnpaid(user?.email);
      toast.success(`${count} defaulter records archived successfully.`);
      setShowArchiveAll(false);
    } catch {
      toast.error('Archival process failed. Check your connection.');
    } finally {
      setArchiving(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Admin Profile', icon: User },
    { id: 'logs', label: 'Activity Logs', icon: Activity },
    { id: 'danger', label: 'System Maintenance', icon: Database },
  ] as const;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-savvy-slate-900 tracking-tight flex items-center gap-3">
            <SettingsIcon className="h-8 w-8 text-savvy-blue" />
            System Administration
          </h1>
          <p className="text-savvy-slate-500 font-medium mt-1">Configure portal preferences and monitor security logs.</p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex p-1.5 bg-white rounded-2xl border border-savvy-slate-100 shadow-sm w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === tab.id 
                ? 'bg-savvy-blue text-white shadow-lg shadow-savvy-blue/20' 
                : 'text-savvy-slate-400 hover:text-savvy-slate-600 hover:bg-savvy-slate-50'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="bg-white rounded-[2rem] p-8 border border-savvy-slate-100 shadow-xl shadow-savvy-slate-200/50">
                <h3 className="text-xl font-black text-savvy-slate-900 mb-8 flex items-center gap-3">
                  <span className="w-2 h-8 bg-savvy-yellow rounded-full"></span>
                  Active Administrator
                </h3>
                
                <div className="flex flex-col md:flex-row items-center gap-8 p-8 bg-savvy-slate-50 rounded-[2rem] border border-savvy-slate-100">
                  <div className="h-32 w-32 rounded-3xl bg-savvy-blue text-savvy-yellow flex items-center justify-center font-black text-5xl shadow-2xl shadow-savvy-blue/20 rotate-3 group hover:rotate-0 transition-transform duration-500">
                    {user?.email?.charAt(0).toUpperCase() ?? 'A'}
                  </div>
                  <div className="text-center md:text-left space-y-2">
                    <label className="text-[10px] font-black text-savvy-slate-400 uppercase tracking-[0.2em]">Authorized Identity</label>
                    <p className="text-2xl font-black text-savvy-slate-900 break-all">{user?.email ?? 'Not Identified'}</p>
                    <div className="flex items-center gap-2 justify-center md:justify-start">
                      <div className="h-2 w-2 rounded-full bg-savvy-green animate-pulse"></div>
                      <span className="text-[10px] font-black text-savvy-green uppercase tracking-widest">System Authenticated</span>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-savvy-slate-50 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-savvy-slate-50 rounded-2xl border border-savvy-slate-100">
                    <h4 className="text-sm font-black text-savvy-slate-900 mb-2 flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-savvy-green" />
                      Role: Super Admin
                    </h4>
                    <p className="text-xs text-savvy-slate-500 font-medium">Full read/write access to all campus data, financial records, and security logs.</p>
                  </div>
                  <div className="p-6 bg-savvy-slate-50 rounded-2xl border border-savvy-slate-100">
                    <h4 className="text-sm font-black text-savvy-slate-900 mb-2 flex items-center gap-2">
                      <Users className="h-4 w-4 text-savvy-blue" />
                      Sub-Admin Management
                    </h4>
                    <p className="text-xs text-savvy-slate-500 font-medium italic">Contact technical support to register additional staff members with restricted access.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="animate-slide-up">
              <AuditLogs />
            </div>
          )}

          {activeTab === 'danger' && (
            <div className="space-y-6 animate-slide-up">
              <div className="bg-white rounded-[2rem] p-8 border border-rose-100 shadow-xl shadow-rose-200/20">
                <h3 className="text-xl font-black text-rose-600 mb-6 flex items-center gap-3">
                  <Trash2 className="h-6 w-6" />
                  Database Cleanup
                </h3>
                <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100 mb-8">
                  <p className="text-sm font-bold text-rose-900 mb-2">Batch Archive Defaulters</p>
                  <p className="text-xs text-rose-700/70 font-medium leading-relaxed">
                    This utility will automatically find every student with &quot;Unpaid&quot; fees status across all classes and mark them as Inactive. 
                    Their data remains in the database for auditing but they will no longer appear in active classroom lists.
                  </p>
                </div>
                <Button 
                  variant="danger" 
                  onClick={() => setShowArchiveAll(true)}
                  className="w-full sm:w-auto px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs shadow-lg shadow-rose-600/20"
                >
                  Initiate Batch Archival
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Help Area */}
        <div className="space-y-6">
          <div className="bg-savvy-blue rounded-[2rem] p-8 text-white shadow-2xl shadow-savvy-blue/30 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <ShieldCheck size={160} />
            </div>
            <div className="relative z-10">
              <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6 text-savvy-yellow" />
              </div>
              <h3 className="text-lg font-black mb-3">Security Notice</h3>
              <p className="text-xs font-medium text-white/70 leading-relaxed mb-6">
                Every action taken in this portal is recorded in the permanent audit log. Do not share your administrator credentials with anyone.
              </p>
              <button 
                onClick={() => logoutAdmin()}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-savvy-yellow hover:text-white transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Secure Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showArchiveAll}
        onClose={() => setShowArchiveAll(false)}
        onConfirm={handleArchiveAll}
        title="Confirm Batch Archive"
        message="This action will process all students marked as 'Unpaid'. Continue with system cleanup?"
        confirmLabel="Process Records"
        loading={archiving}
        variant="danger"
      />
    </div>
  );
}
