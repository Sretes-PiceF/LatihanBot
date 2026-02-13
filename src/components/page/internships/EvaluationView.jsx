import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Star, BarChart3, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EvaluationView({ data }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-6">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-orange-500" /> Performa
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Progress Magang</span>
                <span>75%</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl text-center">
                <p className="text-2xl font-bold">24</p>
                <p className="text-xs text-slate-500">Logbook</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl text-center border border-orange-100">
                <p className="text-2xl font-bold text-orange-600">A</p>
                <p className="text-xs text-slate-500">Rating</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl text-center">
                <p className="text-2xl font-bold">0</p>
                <p className="text-xs text-slate-500">Absensi</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <Card className="bg-slate-900 text-white rounded-2xl p-6 h-fit">
        <h4 className="font-bold mb-4">Aksi Cepat</h4>
        <div className="space-y-3">
          <Button className="w-full bg-[#F04E30]">Chat Pembimbing</Button>
          <Button
            variant="outline"
            className="w-full text-white border-white/20 hover:bg-white/10"
          >
            Download Sertifikat
          </Button>
        </div>
      </Card>
    </div>
  );
}
