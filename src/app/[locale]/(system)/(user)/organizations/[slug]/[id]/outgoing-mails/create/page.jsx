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
  const params = useParams();

  // Ambil ID dan Slug dari URL
  const senderId = params.id;
  const slug = params.slug;

  const [step, setStep] = useState(1);
  const [templateList, setTemplateList] = useState([]);
  const [orgList, setOrgList] = useState([]);

  // Data Pilihan User
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedTarget, setSelectedTarget] = useState(null);
  const [formData, setFormData] = useState({});
  const [finalHtml, setFinalHtml] = useState("");

  // 1. Load Data awal (Template dan Organisasi)
  useEffect(() => {
    // Ambil daftar template
    fetch(`/${locale}/api/templates`)
      .then((res) => res.json())
      .then((data) => setTemplateList(data))
      .catch((err) => console.error("Gagal load templates:", err));

    // Ambil daftar organisasi (Sesuaikan path API kamu)
    fetch(`/${locale}/api/organization`)
      .then((res) => res.json())
      .then((data) => setOrgList(data))
      .catch((err) => console.error("Gagal load organizations:", err));
  }, [locale]);

  // Fungsi Pindah Step
  const goToStep = (n) => setStep(n);

  // 2. Proses "Membakar" Template menjadi HTML Permanen
  const generatePreview = () => {
    if (!selectedTemplate) return;

    let html = selectedTemplate.html;
    const senderOrg = orgList.find((o) => o.id === parseInt(senderId));

    // Siapkan semua data yang akan di-replace
    const replacements = {
      ...formData,
      target_org_name: selectedTarget?.name || "Organisasi Tujuan",
      sender_org_name: senderOrg?.name || "Organisasi Kami",
    };

    // Proses penggantian {{key}} menjadi value asli
    Object.keys(replacements).forEach((key) => {
      const value = replacements[key] || "";
      // Menggunakan replaceAll agar semua tag yang sama terganti semua
      html = html.split(`{{${key}}}`).join(value);
    });

    setFinalHtml(html);
    goToStep(4);
  };

  // 3. Fungsi Kirim Surat (POST ke API)
  const handleSend = async () => {
    if (!selectedTarget || !selectedTemplate) return;

    try {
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
        // Arahkan kembali ke halaman surat keluar (sent)
        router.push(
          `/${locale}/organizations/${slug}/${senderId}/outgoing-mails`,
        );
      } else {
        alert("Gagal mengirim surat");
      }
    } catch (error) {
      console.error("Error sending mail:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f8fc] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Navigasi */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => (step > 1 ? goToStep(step - 1) : router.back())}
            className="rounded-full"
          >
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              Buat Surat Baru
            </h1>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
              Tahap {step} dari 4
            </p>
          </div>
        </div>

        {/* Stepper Indikator Visual */}
        <div className="flex justify-between mb-10 px-2 md:px-10 relative">
          <div className="absolute top-5 left-10 right-10 h-0.5 bg-slate-200 -z-10 hidden md:block" />
          <StepIcon
            active={step >= 1}
            current={step === 1}
            label="Template"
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

        {/* Box Konten Tahapan */}
        <div className="bg-white rounded-3xl border shadow-sm p-6 md:p-10 min-h-[500px] transition-all">
          {/* STEP 1: PILIH TEMPLATE */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-slate-700">
                Pilih Format Surat
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templateList.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => {
                      setSelectedTemplate(t);
                      goToStep(2);
                    }}
                    className={`p-6 border-2 rounded-2xl cursor-pointer transition-all flex items-start gap-4 group ${
                      selectedTemplate?.id === t.id
                        ? "border-blue-600 bg-blue-50"
                        : "border-slate-100 hover:border-blue-300"
                    }`}
                  >
                    <div className="p-3 rounded-xl bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">{t.name}</h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Gunakan template standar ini
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: PILIH TUJUAN */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-slate-700">
                Kirim Ke Siapa?
              </h2>
              <div className="space-y-3">
                {orgList
                  .filter((o) => o.id !== parseInt(senderId))
                  .map((org) => (
                    <div
                      key={org.id}
                      onClick={() => {
                        setSelectedTarget(org);
                        goToStep(3);
                      }}
                      className={`p-4 border-2 rounded-xl cursor-pointer transition-all flex justify-between items-center ${
                        selectedTarget?.id === org.id
                          ? "border-blue-600 bg-blue-50"
                          : "border-slate-100 hover:border-blue-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500 uppercase">
                          {org.name?.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{org.name}</p>
                          <p className="text-xs text-slate-500">{org.email}</p>
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-slate-300" />
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* STEP 3: ISI DATA TEMPLATE */}
          {step === 3 && selectedTemplate && (
            <div className="max-w-md mx-auto space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-slate-800">
                  Lengkapi Data
                </h2>
                <p className="text-sm text-slate-500">
                  Isi informasi sesuai kebutuhan surat
                </p>
              </div>
              <div className="space-y-4">
                {selectedTemplate.fields?.map((field) => (
                  <div key={field.id} className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1">
                      {field.label}
                    </label>
                    <Input
                      type={field.type || "text"}
                      placeholder={field.placeholder}
                      value={formData[field.id] || ""}
                      className="h-12 rounded-xl focus-visible:ring-blue-600"
                      onChange={(e) =>
                        setFormData({ ...formData, [field.id]: e.target.value })
                      }
                    />
                  </div>
                ))}
              </div>
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 h-12 rounded-xl text-base font-bold shadow-lg shadow-blue-200 mt-8"
                onClick={generatePreview}
              >
                Lihat Preview Surat
              </Button>
            </div>
          )}

          {/* STEP 4: PREVIEW & KIRIM */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="flex justify-between items-end border-b pb-4">
                <div>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                    Draf Surat Selesai
                  </p>
                  <h2 className="text-xl font-bold text-slate-800">
                    {selectedTemplate?.name}
                  </h2>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => goToStep(3)}
                >
                  Edit Data
                </Button>
              </div>

              {/* Box Putih untuk Hasil HTML */}
              <div className="border-2 border-slate-100 rounded-2xl p-6 md:p-10 bg-slate-50 shadow-inner">
                <div
                  className="prose prose-slate max-w-none text-slate-800"
                  dangerouslySetInnerHTML={{ __html: finalHtml }}
                />
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  className="w-full bg-green-600 hover:bg-green-700 h-14 rounded-2xl text-lg font-bold gap-3 shadow-lg shadow-green-100 transition-all active:scale-[0.98]"
                  onClick={handleSend}
                >
                  <Send size={20} /> Kirim Sekarang
                </Button>
                <p className="text-center text-xs text-slate-400 italic">
                  Surat akan langsung masuk ke kotak masuk{" "}
                  {selectedTarget?.name}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Komponen Visual Stepper Icon
function StepIcon({ active, current, label, icon }) {
  return (
    <div
      className={`flex flex-col items-center gap-2 z-10 ${active ? "text-blue-600" : "text-slate-400"}`}
    >
      <div
        className={`w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
          current
            ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200 scale-110"
            : active
              ? "bg-blue-50 border-blue-600"
              : "bg-white border-slate-200"
        }`}
      >
        {active && !current ? <CheckCircle2 size={22} /> : icon}
      </div>
      <span
        className={`text-[10px] uppercase tracking-tighter font-black ${current ? "opacity-100" : "opacity-40"}`}
      >
        {label}
      </span>
    </div>
  );
}
