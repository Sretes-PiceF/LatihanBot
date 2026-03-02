import { Mail } from "lucide-react";

export default function MailEmptyPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-slate-300 h-full font-sans">
      <Mail size={48} className="mb-4 opacity-10" />
      <p className="text-sm font-medium">Pilih pesan untuk dibaca</p>
    </div>
  );
}
