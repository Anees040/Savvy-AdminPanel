export default function DashboardLoading() {
  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-300">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-32 bg-white rounded-xl border border-slate-100 animate-pulse" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 h-64 bg-white rounded-xl border border-slate-100 animate-pulse" />
        <div className="lg:col-span-3 h-64 bg-white rounded-xl border border-slate-100 animate-pulse" />
      </div>
      <div className="h-64 bg-white rounded-xl border border-slate-100 animate-pulse" />
    </div>
  );
}
