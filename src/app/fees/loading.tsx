export default function FeesLoading() {
  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex justify-between items-center mb-6">
        <div className="h-8 w-48 bg-slate-200 rounded animate-pulse" />
      </div>
      <div className="flex gap-4 mb-6">
        <div className="h-10 w-24 bg-slate-200 rounded-full animate-pulse" />
        <div className="h-10 w-24 bg-slate-200 rounded-full animate-pulse" />
        <div className="h-10 w-24 bg-slate-200 rounded-full animate-pulse" />
      </div>
      <div className="bg-white rounded-xl border border-slate-100 h-96 animate-pulse" />
    </div>
  );
}
