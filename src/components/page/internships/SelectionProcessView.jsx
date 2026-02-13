import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SelectionProcessView({ role }) {
  const steps = [
    { title: "Lamaran Terkirim", done: true },
    { title: "Review HR", done: true },
    { title: "Wawancara", done: false },
    { title: "Keputusan", done: false },
  ];

  return (
    <Card className="rounded-2xl">
      <CardContent className="p-8">
        <h4 className="font-bold text-xl mb-8">Alur Pengajuan Magang</h4>
        <div className="space-y-8 relative">
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-100" />
          {steps.map((s, i) => (
            <div key={i} className="flex gap-6 relative z-10">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center",
                  s.done
                    ? "bg-emerald-500 text-white"
                    : "bg-slate-100 text-slate-400",
                )}
              >
                {s.done ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <Clock className="w-5 h-5" />
                )}
              </div>
              <div>
                <h5
                  className={cn(
                    "font-bold",
                    s.done ? "text-slate-900" : "text-slate-400",
                  )}
                >
                  {s.title}
                </h5>
                <p className="text-sm text-slate-500">
                  Proses tahap ke-{i + 1}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
