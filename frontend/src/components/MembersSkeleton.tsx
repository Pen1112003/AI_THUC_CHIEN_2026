"use client";

export function MembersSkeleton() {
  return (
    <div
      aria-label="Đang tải danh sách thành viên"
      aria-busy="true"
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
    >
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="animate-pulse rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
        >
          <div className="flex items-start justify-between">
            <div className="h-16 w-16 rounded-2xl bg-slate-800" />
            <div className="h-6 w-12 rounded-full bg-slate-800" />
          </div>
          <div className="mt-4 h-5 w-2/3 rounded bg-slate-800" />
          <div className="mt-2 h-4 w-1/2 rounded bg-slate-800" />
          <div className="mt-4 space-y-2">
            <div className="h-3.5 w-full rounded bg-slate-800" />
            <div className="h-3.5 w-5/6 rounded bg-slate-800" />
          </div>
          <div className="mt-4 flex gap-2">
            <div className="h-6 w-16 rounded bg-slate-800" />
            <div className="h-6 w-20 rounded bg-slate-800" />
          </div>
          <div className="mt-6 h-10 w-full rounded-xl bg-slate-800" />
        </div>
      ))}
    </div>
  );
}
