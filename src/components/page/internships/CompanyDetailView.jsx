import { Card, CardContent } from "@/components/ui/card";

export default function CompanyDetailView({ organization }) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-8">
        <h4 className="font-bold text-xl mb-4">Tentang Perusahaan</h4>
        <p className="text-slate-600 leading-relaxed mb-6">
          {organization.description}
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-4 rounded-xl">
            <p className="text-xs font-bold text-slate-400 uppercase">
              Website
            </p>
            <p className="font-medium text-orange-600">
              {organization.website}
            </p>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl">
            <p className="text-xs font-bold text-slate-400 uppercase">Email</p>
            <p className="font-medium">{organization.email}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
