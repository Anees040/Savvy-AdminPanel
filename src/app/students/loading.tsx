export default function StudentsLoading() {
  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex justify-between items-center mb-6">
        <div className="h-8 w-48 bg-slate-200 rounded animate-pulse" />
        <div className="h-10 w-32 bg-slate-200 rounded animate-pulse" />
      </div>
      <div className="h-16 bg-white rounded-xl border border-slate-100 mb-6 animate-pulse" />
      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
        <div className="h-12 bg-slate-50 border-b border-slate-100" />
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-16 border-b border-slate-100 mx-4 animate-pulse flex items-center">
            <div className="h-8 w-8 rounded-full bg-slate-200" />
            <div className="h-4 w-48 bg-slate-200 rounded ml-4" />
          </div>
        ))}
      </div>
    </div>
  );
}
