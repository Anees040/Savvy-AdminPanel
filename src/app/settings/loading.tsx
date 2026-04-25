export default function SettingsLoading() {
  return (
    <div className="animate-in fade-in duration-300 max-w-2xl max-w-2xl">
      <div className="h-8 w-32 bg-slate-200 rounded animate-pulse mb-8" />
      {[...Array(3)].map((_, i) => (
        <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mb-6 animate-pulse">
           <div className="h-6 w-48 bg-slate-200 rounded mb-6" />
           <div className="h-10 w-full bg-slate-100 rounded mb-4" />
           <div className="h-10 w-full bg-slate-100 rounded" />
        </div>
      ))}
    </div>
  );
}
