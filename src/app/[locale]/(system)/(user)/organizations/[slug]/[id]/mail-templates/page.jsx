"use client";

import { Layout } from "lucide-react";

export default function TemplateIndexPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-orange-200 h-full">
      <Layout size={64} className="mb-4 opacity-10" />
      <p className="text-sm font-bold uppercase tracking-widest">
        Pilih template untuk dikelola
      </p>
    </div>
  );
}
