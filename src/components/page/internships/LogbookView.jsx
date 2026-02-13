import { Card } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export default function LogbookView() {
  return (
    <Card className="p-10 text-center border-dashed rounded-2xl">
      <BookOpen className="w-12 h-12 mx-auto mb-4 text-slate-300" />
      <p className="text-slate-500 font-medium">
        Belum ada aktivitas yang dicatat hari ini.
      </p>
    </Card>
  );
}
