import { Separator } from "../ui/separator";

export const FormSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    {/* Row 1: Selects & Dates (4 Columns) */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="space-y-1.5 w-full">
          {/* Label Skeleton */}
          <div className="h-5 w-20 bg-slate-200 rounded-sm mb-2" />
          {/* Input/Select Skeleton */}
          <div className="h-9 w-full bg-slate-100 rounded-md border border-slate-200" />
        </div>
      ))}
    </div>

    <Separator className="bg-slate-100" />

    {/* Row 2: Rincian Tugas */}
    <div className="space-y-2">
      <div className="h-5 w-20 bg-slate-200 rounded-sm mb-2" />
      <div className="h-[120px] w-full bg-slate-50 rounded-lg border border-slate-200 p-2 space-y-2">
        <div className="flex gap-2 items-center">
          <div className="h-4 w-4 bg-slate-200 rounded" />
          <div className="h-3 w-1/2 bg-slate-100 rounded" />
        </div>
        <div className="flex gap-2 items-center">
          <div className="h-4 w-4 bg-slate-200 rounded" />
          <div className="h-3 w-1/3 bg-slate-100 rounded" />
        </div>
      </div>
    </div>

    {/* Row 3: Deskripsi */}
    <div className="space-y-2">
      <div className="h-5 w-28 bg-slate-200 rounded-sm mb-2" />
      <div className="h-[120px] w-full bg-slate-50 rounded-lg border border-slate-100" />
    </div>

    {/* Row 4: Lampiran */}
    <div className="space-y-2">
      <div className="h-5 w-16 bg-slate-200 rounded-sm mb-2" />
      <div className="flex flex-wrap gap-2">
        <div className="h-10 w-full sm:w-32 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200" />
      </div>
    </div>
  </div>
);
