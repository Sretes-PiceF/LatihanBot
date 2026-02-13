import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Badge } from "lucide-react";

export default function JobDetailView({ internship }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="md:col-span-2 rounded-2xl">
        <CardContent className="p-8 space-y-6">
          <div>
            <h4 className="font-bold text-lg mb-3">Deskripsi Pekerjaan</h4>
            <p className="text-slate-600 leading-relaxed">
              {internship.description}
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3">Tanggung Jawab</h4>
            <ul className="space-y-2">
              {internship.responsibilities?.map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-600">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />{" "}
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
      <Card className="p-6 rounded-2xl h-fit">
        <h4 className="font-bold text-sm text-slate-400 mb-4 uppercase">
          Skill
        </h4>
        <div className="flex flex-wrap gap-2">
          {internship.skills_required?.map((s) => (
            <span
              key={s}
              className="bg-slate-100 px-3 py-1 rounded-full text-xs font-medium"
            >
              {s}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}
