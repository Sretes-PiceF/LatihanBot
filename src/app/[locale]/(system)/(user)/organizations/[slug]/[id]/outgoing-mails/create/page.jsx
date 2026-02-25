"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  FileText,
  Send,
  UserCheck,
  LayoutPanelLeft,
  FormInput,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLang } from "@/components/LanguageProvider";

export default function CreateMailPage() {
  const router = useRouter();
  const { locale } = useLang();
  const { id: senderId, slug } = useParams();

  const [step, setStep] = useState(1);
  const [templateList, setTemplateList] = useState([]);
  const [orgList, setOrgList] = useState([]);

  // Data Pilihan User
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedTarget, setSelectedTarget] = useState(null);
  const [formData, setFormData] = useState({});
  const [finalHtml, setFinalHtml] = useState("");

  // Load Data awal
  useEffect(() => {
    fetch(`/${locale}/api/templates`)
      .then((res) => res.json())
      .then(setTemplateList);
    fetch(`/${locale}/api/api/organizations`)
      .then((res) => res.json())
      .then(setOrgList);
  }, [locale]);

  // Fungsi Pindah Step
  const goToStep = (n) => setStep(n);

  // Proses "Membakar" Template menjadi HTML Permanen
  const generatePreview = () => {
    let html = selectedTemplate.html;
    const senderOrg = orgList.find((o) => o.id === parseInt(senderId));

    const replacements = {
      ...formData,
      target_org_name: selectedTarget.name,
      sender_org_name: senderOrg?.name || "Organisasi Kami",
    };

    Object.keys(replacements).forEach((key) => {
      html = html.replaceAll(`{{${key}}}`, replacements[key]);
    });

    setFinalHtml(html);
    goToStep(4);
  };

  const handleSend = async () => {
    const res = await fetch(`/${locale}/api/mails`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        from: parseInt(senderId),
        to: selectedTarget.id,
        subject: selectedTemplate.name,
        description: finalHtml,
        date: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      }),
    });

    if (res.ok) {
      alert("Surat berhasil dikirim!");
      router.push(`/${locale}/organizations/${slug}/${senderId}/mail/sent`);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f8fc] p-8">
      <div className="max-w-4xl mx-auto">
        {/* Navigasi */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => (step > 1 ? goToStep(step - 1) : router.back())}
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-xl font-bold text-slate-800">Buat Surat Baru</h1>
        </div>

        {/* Stepper Indikator */}
        <div className="flex justify-between mb-10 px-6">
          <StepIcon
            active={step >= 1}
            current={step === 1}
            label="Pilih Template"
            icon={<LayoutPanelLeft size={18} />}
          />
          <StepIcon
            active={step >= 2}
            current={step === 2}
            label="Tujuan"
            icon={<UserCheck size={18} />}
          />
          <StepIcon
            active={step >= 3}
            current={step === 3}
            label="Isi Data"
            icon={<FormInput size={18} />}
          />
          <StepIcon
            active={step >= 4}
            current={step === 4}
            label="Preview"
            icon={<Send size={18} />}
          />
        </div>

        {/* Konten Tahapan */}
        <div className="bg-white rounded-2xl border shadow-sm p-8 min-h-[450px]">
          {step === 1 && (
            <div className="grid grid-cols-2 gap-4">
              {templateList.map((t) => (
                <div
                  key={t.id}
                  onClick={() => {
                    setSelectedTemplate(t);
                    goToStep(2);
                  }}
                  className="p-6 border-2 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group"
                >
                  <FileText
                    className="text-slate-400 group-hover:text-blue-500 mb-3"
                    size={32}
                  />
                  <h3 className="font-bold">{t.name}</h3>
                </div>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <p className="font-semibold text-slate-600 mb-4">
                Pilih Organisasi yang dituju:
              </p>
              {orgList
                .filter((o) => o.id !== parseInt(senderId))
                .map((org) => (
                  <div
                    key={org.id}
                    onClick={() => {
                      setSelectedTarget(org);
                      goToStep(3);
                    }}
                    className="p-4 border rounded-lg cursor-pointer hover:bg-slate-50 transition-all flex justify-between items-center group"
                  >
                    <span className="font-medium">{org.name}</span>
                    <ChevronRight
                      size={18}
                      className="text-slate-300 group-hover:text-blue-500"
                    />
                  </div>
                ))}
            </div>
          )}

          {step === 3 && (
            <div className="max-w-md mx-auto space-y-5">
              <h3 className="text-lg font-bold">Lengkapi Data Surat</h3>
              {selectedTemplate.fields.map((field) => (
                <div key={field.id}>
                  <label className="text-sm font-semibold text-slate-700 mb-1 block">
                    {field.label}
                  </label>
                  <Input
                    type={field.type || "text"}
                    placeholder={field.placeholder}
                    onChange={(e) =>
                      setFormData({ ...formData, [field.id]: e.target.value })
                    }
                  />
                </div>
              ))}
              <Button
                className="w-full bg-blue-600 h-11"
                onClick={generatePreview}
              >
                Lihat Preview
              </Button>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium text-slate-500 italic">
                  Preview Surat:
                </p>
                <Button variant="outline" size="sm" onClick={() => goToStep(3)}>
                  Edit Data
                </Button>
              </div>
              <div className="border-2 rounded-xl p-8 bg-slate-50 min-h-[300px]">
                <div dangerouslySetInnerHTML={{ __html: finalHtml }} />
              </div>
              <Button
                className="w-full bg-green-600 hover:bg-green-700 h-12 text-lg gap-2"
                onClick={handleSend}
              >
                <Send size={20} /> Kirim Sekarang
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Komponen Pembantu Stepper
function StepIcon({ active, current, label, icon }) {
  return (
    <div
      className={`flex flex-col items-center gap-2 ${active ? "text-blue-600" : "text-slate-400"}`}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${current ? "bg-blue-600 text-white border-blue-600" : active ? "bg-blue-50 border-blue-600" : "bg-white border-slate-200"}`}
      >
        {active && !current ? <CheckCircle2 size={20} /> : icon}
      </div>
      <span
        className={`text-[11px] uppercase tracking-wider font-bold ${current ? "opacity-100" : "opacity-60"}`}
      >
        {label}
      </span>
    </div>
  );
}
