export default function ClassesLoading() {
  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex justify-between items-center mb-6">
        <div className="h-8 w-48 bg-slate-200 rounded animate-pulse" />
        <div className="h-10 w-32 bg-slate-200 rounded animate-pulse" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-48 bg-white rounded-xl border border-slate-100 animate-pulse flex flex-col justify-between p-6">
             <div className="h-6 w-32 bg-slate-200 rounded" />
             <div className="h-4 w-48 bg-slate-200 rounded" />
             <div className="h-10 w-full bg-slate-200 rounded mt-4" />
          </div>
        ))}
      </div>
    </div>
  );
}
