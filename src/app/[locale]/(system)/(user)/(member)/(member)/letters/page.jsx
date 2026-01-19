"use client";

import React, { useState, useMemo, useRef } from "react";
import { 
  Square, CheckSquare, Star, RotateCw, MoreVertical, 
  ChevronLeft, ChevronRight, Tag, Users, 
  Info, Inbox, Archive, Trash2, Mail, Clock, 
  ArrowLeft, Reply, Forward, Printer, ShieldCheck,
  Search, Filter, PenSquare, Send, X, Paperclip, FileText, Eye,
  Maximize2, Minimize2, Plus, Trash, Download
} from "lucide-react";

// Library PDF yang mendukung warna modern (lab/oklch)
import jsPDF from "jspdf";
import { toPng } from "html-to-image";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

// --- DATA TEMPLATE SURAT ---
const TEMPLATES = {
  biasa: { name: "Pesan Biasa", subject: "", content: "", type: "text" },
  resmi: { 
    name: "Surat Resmi", 
    subject: "UNDANGAN RAPAT KOORDINASI STRATEGIS", 
    content: "Dengan hormat,\n\nSehubungan dengan rencana pengembangan sistem baru, kami mengundang Anda untuk hadir pada rapat koordinasi yang akan dilaksanakan pada...\n\nDemikian surat ini kami sampaikan.",
    type: "text"
  },
  pkl: {
    name: "PKL SMK",
    subject: "Permohonan Tempat Praktik Kerja Lapangan",
    content: "Sesuai dengan program kerja sekolah dan untuk meningkatkan mutu serta relevansi pendidikan sekaligus melatih siswa agar memiliki kemampuan siap kerja, SMK Tamansiswa Kudus akan melaksanakan Program Praktik Kerja Lapangan (PKL) untuk siswa kelas XII Tahun Pelajaran 2024 - 2025.\n\nPelaksanaan Praktik Kerja Lapangan (PKL) siswa di kantor akan dilaksanakan mulai tanggal 30 Agustus 2025 s/d 20 November 2025.",
    type: "table"
  }
};

const INITIAL_EMAILS = [
  { id: 1, sender: "SMK Tamansiswa", email: "admin@smktamansiswa.sch.id", subject: "Permohonan PKL Siswa 2025", snippet: "Sehubungan dengan program kerja sekolah...", date: "12 Ags", isRead: false, isStarred: true, category: "primary" },
  { id: 2, sender: "Google Play", email: "play-support@google.com", subject: "Updates to privacy settings", snippet: "Hello Luqman, We've updated settings...", date: "Dec 10", isRead: true, isStarred: false, category: "primary" },
];

export default function OrangeEmailClient() {
  const [emails, setEmails] = useState(INITIAL_EMAILS);
  const [currentView, setCurrentView] = useState("list"); 
  const [activeEmailId, setActiveEmailId] = useState(null);
  const [selectedTab, setSelectedTab] = useState("primary");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // --- State Isi Surat (Dinamis / Tidak Hardcode) ---
  const [composeSubject, setComposeSubject] = useState("");
  const [composeMessage, setComposeMessage] = useState("");
  const [nomorSurat, setNomorSurat] = useState("051/A-VIII/TKM/2025");
  const [tanggalSurat, setTanggalSurat] = useState("12 Agustus 2025");
  const [namaPenerima, setNamaPenerima] = useState("Manager Matahari Department Store");
  const [alamatPenerima, setAlamatPenerima] = useState("Jln. Lukmonohadi, Ploso, Kec. Jati, Kudus");
  
  const [activeTemplateType, setActiveTemplateType] = useState("text");
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  
  const [students, setStudents] = useState([
    { id: 1, nama: "Mochamad Arsyah Pratama", lp: "L", nis: "10617", keahlian: "BDP" }
  ]);

  const printRef = useRef();

  // --- HANDLER PDF (Fix Error Lab Color) ---
  const handleDownloadPDF = async () => {
    if (!printRef.current) return;
    try {
      const dataUrl = await toPng(printRef.current, { quality: 0.95, pixelRatio: 2 });
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(dataUrl);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${composeSubject || 'Surat'}.pdf`);
    } catch (err) {
      console.error("Gagal export PDF:", err);
    }
  };

  const filteredEmails = useMemo(() => {
    return emails.filter(email => {
      const matchesSearch = email.sender.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            email.subject.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = email.category === selectedTab;
      if (filterStatus === "unread") return matchesSearch && matchesTab && !email.isRead;
      if (filterStatus === "starred") return matchesSearch && matchesTab && email.isStarred;
      return matchesSearch && matchesTab;
    });
  }, [emails, searchQuery, selectedTab, filterStatus]);

  const activeEmail = emails.find(e => e.id === activeEmailId);

  // --- HANDLERS ---
  const handleOpenEmail = (id) => {
    setActiveEmailId(id);
    setCurrentView("detail");
    setEmails(prev => prev.map(em => em.id === id ? { ...em, isRead: true } : em));
  };

  const handleSelectTemplate = (key) => {
    const template = TEMPLATES[key];
    setComposeSubject(template.subject);
    setComposeMessage(template.content);
    setActiveTemplateType(template.type);
  };

  const addStudentRow = () => {
    setStudents([...students, { id: Date.now(), nama: "", lp: "", nis: "", keahlian: "" }]);
  };

  const updateStudent = (id, field, value) => {
    setStudents(students.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  return (
    <TooltipProvider>
      <div className="flex w-full h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100 overflow-hidden font-sans">
        
        {/* ================= SIDEBAR (Tampilan Sama) ================= */}
        <div className="hidden lg:flex flex-col w-64 border-r border-gray-100 dark:border-gray-800 p-4 gap-4 print:hidden">
          <Button 
            onClick={() => setIsComposeOpen(true)}
            className="bg-[#F04E30] hover:bg-[#d64225] text-white rounded-2xl h-9 shadow-lg shadow-orange-500/20 gap-3 text-sm"
          >
            <PenSquare className="w-2 h-2" /> Tulis Surat
          </Button>

          <div className="flex flex-col gap-1">
             <SideNavItem icon={<Inbox className="w-4 h-4"/>} label="Kotak Masuk" active count={emails.filter(e => !e.isRead).length} />
             <SideNavItem icon={<Star className="w-4 h-4"/>} label="Berbintang" />
             <SideNavItem icon={<Send className="w-4 h-4"/>} label="Terkirim" />
             <SideNavItem icon={<Trash2 className="w-4 h-4"/>} label="Sampah" />
          </div>
        </div>

        {/* ================= MAIN CONTENT (Tampilan Sama) ================= */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#f8f9fa] dark:bg-[#050505] p-2">
          <div className="flex flex-col flex-1 bg-white dark:bg-[#0a0a0a] rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
            <div className="h-16 flex items-center justify-between px-4 border-b border-gray-50 dark:border-gray-900 shrink-0">
               <div className="flex items-center gap-2 flex-1 max-w-xl">
                  {currentView === "detail" && (
                    <IconButton onClick={() => setCurrentView("list")} icon={<ArrowLeft className="w-5 h-5" />} tooltip="Kembali" />
                  )}
                  <div className="relative flex-1 group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#F04E30]" />
                    <Input 
                      placeholder="Cari surat..." 
                      className="pl-10 bg-gray-100 dark:bg-gray-900 border-none rounded-xl h-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
               </div>
            </div>

            {currentView === "list" ? (
              <div className="flex-1 overflow-y-auto">
                <table className="w-full border-collapse">
                  <tbody>
                    {filteredEmails.map((email) => (
                      <tr key={email.id} onClick={() => handleOpenEmail(email.id)} className={`group border-b border-gray-50 dark:border-gray-900/50 cursor-pointer hover:shadow-md ${email.isRead ? 'bg-white dark:bg-black' : 'bg-orange-50/30 dark:bg-orange-900/5 font-bold'}`}>
                        <td className="w-12 pl-4 py-4"><Square className="w-4 h-4 text-gray-300" /></td>
                        <td className="w-48 text-sm truncate px-2">{email.sender}</td>
                        <td className="text-sm truncate px-2"><span>{email.subject}</span><span className="text-gray-400 font-normal"> — {email.snippet}</span></td>
                        <td className="w-24 text-right pr-4 text-xs text-gray-500">{email.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-8">
                <div className="max-w-4xl mx-auto">
                   <div className="flex justify-between mb-8">
                      <h2 className="text-2xl font-normal">{activeEmail.subject}</h2>
                      <Button onClick={() => window.print()} variant="outline" className="gap-2"><Printer className="w-4 h-4"/> Cetak</Button>
                   </div>
                   <div className="text-sm leading-relaxed whitespace-pre-wrap font-serif">
                      {activeEmail.snippet}...
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ================= COMPOSE MODAL (Tombol PDF di Atas) ================= */}
        {isComposeOpen && (
          <>
            {isMaximized && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" onClick={() => setIsMaximized(false)} />}
            
            <div className={`fixed bg-white dark:bg-[#1a1a1a] shadow-2xl border border-gray-200 dark:border-gray-800 z-50 transition-all duration-300 flex flex-col
              ${isMaximized ? 'inset-4 rounded-xl' : 'bottom-0 right-8 w-[600px] h-[600px] rounded-t-xl'}`}>
              
              <div className="bg-[#202124] text-white px-4 py-2 flex justify-between items-center shrink-0 rounded-t-xl">
                <span className="text-sm font-bold">{isPreviewMode ? 'Pratinjau Surat Resmi' : 'Tulis Surat'}</span>
                <div className="flex items-center gap-1">
                  
                  {/* TOMBOL UNDUH PDF DI SEBELAH EDIT (HANYA MUNCUL DI PREVIEW) */}
                  {isPreviewMode && (
                    <button onClick={handleDownloadPDF} className="flex items-center gap-2 text-[11px] px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded mr-1">
                      <Download className="w-3.5 h-3.5"/> Unduh PDF
                    </button>
                  )}

                  <button onClick={() => { setIsPreviewMode(!isPreviewMode); if(!isPreviewMode) setIsMaximized(true); }} className="flex items-center gap-2 text-[11px] px-3 py-1 bg-orange-600 rounded mr-2">
                    {isPreviewMode ? <PenSquare className="w-3.5 h-3.5"/> : <Eye className="w-3.5 h-3.5"/>}
                    {isPreviewMode ? 'Edit' : 'Pratinjau'}
                  </button>
                  <button onClick={() => setIsMaximized(!isMaximized)} className="p-1.5 hover:bg-gray-700 rounded"><Maximize2 className="w-4 h-4"/></button>
                  <button onClick={() => setIsComposeOpen(false)} className="p-1.5 hover:bg-gray-700 rounded"><X className="w-4 h-4"/></button>
                </div>
              </div>

              {!isPreviewMode ? (
                <form onSubmit={(e) => e.preventDefault()} className="flex flex-col flex-1 overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-2 border-b bg-gray-50 dark:bg-gray-900">
                    <span className="text-[10px] font-bold text-gray-400">TEMPLATE:</span>
                    {Object.keys(TEMPLATES).map(key => (
                      <button key={key} type="button" onClick={() => handleSelectTemplate(key)} className="text-[10px] px-2 py-0.5 rounded border border-gray-300 hover:bg-orange-50">{TEMPLATES[key].name}</button>
                    ))}
                  </div>
                  
                  {/* SEMUA FIELD DARI SURAT (DINAMIS) */}
                  <div className="grid grid-cols-2 border-b">
                    <input placeholder="Nomor Surat" className="px-4 py-2 text-[11px] border-r outline-none dark:bg-transparent" value={nomorSurat} onChange={(e)=>setNomorSurat(e.target.value)} />
                    <input placeholder="Tanggal Surat" className="px-4 py-2 text-[11px] outline-none dark:bg-transparent" value={tanggalSurat} onChange={(e)=>setTanggalSurat(e.target.value)} />
                  </div>
                  <input placeholder="Kepada (Yth. ...)" className="w-full px-4 py-2 text-sm border-b outline-none dark:bg-transparent" value={namaPenerima} onChange={(e)=>setNamaPenerima(e.target.value)} />
                  <input placeholder="Alamat Penerima" className="w-full px-4 py-2 text-[11px] border-b outline-none dark:bg-transparent" value={alamatPenerima} onChange={(e)=>setAlamatPenerima(e.target.value)} />
                  <input placeholder="Subjek" className="w-full px-4 py-3 text-sm border-b outline-none dark:bg-transparent font-medium" value={composeSubject} onChange={(e) => setComposeSubject(e.target.value)} />
                  
                  <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                    <textarea 
                      placeholder="Isi surat..."
                      className="w-full h-32 text-sm outline-none resize-none dark:bg-transparent font-sans leading-relaxed border-b border-gray-100" 
                      value={composeMessage} 
                      onChange={(e) => setComposeMessage(e.target.value)} 
                    />

                    {activeTemplateType === "table" && (
                      <div className="mt-2">
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-xs font-bold text-orange-600 uppercase tracking-wider">Daftar Siswa PKL</label>
                          <Button type="button" onClick={addStudentRow} size="sm" variant="outline" className="h-7 text-[10px] gap-1"><Plus className="w-3 h-3"/> Tambah</Button>
                        </div>
                        <div className="border rounded-lg overflow-hidden">
                          <table className="w-full text-xs">
                            <thead className="bg-gray-50 dark:bg-zinc-800">
                              <tr>
                                <th className="p-2 border-b text-left">Nama</th>
                                <th className="p-2 border-b text-left w-12">L/P</th>
                                <th className="p-2 border-b text-left w-24">NIS</th>
                                <th className="p-2 border-b text-left w-8"></th>
                              </tr>
                            </thead>
                            <tbody>
                              {students.map((s, idx) => (
                                <tr key={s.id}>
                                  <td className="p-1 border-b"><input className="w-full bg-transparent outline-none" value={s.nama} onChange={(e) => updateStudent(s.id, 'nama', e.target.value)} /></td>
                                  <td className="p-1 border-b"><input className="w-full bg-transparent outline-none text-center" value={s.lp} onChange={(e) => updateStudent(s.id, 'lp', e.target.value)} /></td>
                                  <td className="p-1 border-b"><input className="w-full bg-transparent outline-none text-center" value={s.nis} onChange={(e) => updateStudent(s.id, 'nis', e.target.value)} /></td>
                                  <td className="p-1 border-b text-center"><button type="button" onClick={() => setStudents(students.filter(x=>x.id!==s.id))} className="text-red-500"><Trash className="w-3 h-3"/></button></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-4 border-t bg-white dark:bg-[#1a1a1a]">
                    <Button className="bg-[#F04E30] hover:bg-[#d64225] text-white px-8 font-bold w-full md:w-auto">Kirim Surat</Button>
                  </div>
                </form>
              ) : (
                /* ================= PRATINJAU (DINAMIS DARI FORM) ================= */
                <div className="flex-1 p-10 bg-gray-200 dark:bg-zinc-900 overflow-y-auto flex flex-col items-center">
                   <div ref={printRef} className="bg-white text-black w-full max-w-[210mm] p-[15mm] shadow-2xl font-serif min-h-[297mm] relative animate-in fade-in zoom-in-95">
                      
                      {/* KOP SURAT */}
                      <div className="flex items-center border-b-[3px] border-double border-black pb-4 mb-6">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mr-4 border border-black text-[8px] italic">LOGO SMK</div>
                        <div className="flex-1 text-center">
                          <h1 className="text-2xl font-bold tracking-widest">SMK TAMANSISWA KUDUS</h1>
                          <p className="text-lg font-bold">Tamansiswa Vocational High School Kudus</p>
                          <p className="text-[10px] font-sans">Jl. Veteran No.3 Telpon/Fax. (0291) 438963 Demaan - Kudus 59313</p>
                          <p className="text-[10px] font-sans text-blue-600">E-mail : tamansiswa_smk_kudus@yahoo.com</p>
                        </div>
                      </div>
                      
                      {/* DATA DARI STATE */}
                      <div className="flex justify-between text-[13px] font-sans mb-6">
                        <div className="space-y-0.5">
                          <p>Nomor : {nomorSurat}</p>
                          <p>Lamp. : -</p>
                          <p>Hal : <span className="font-bold underline italic ml-1">{composeSubject || 'Pesan'}</span></p>
                        </div>
                        <p>{tanggalSurat}</p>
                      </div>

                      <div className="text-[13px] font-sans mb-8">
                        <p>Kepada</p>
                        <p className="font-bold">Yth. {namaPenerima}</p>
                        <p className="max-w-xs">{alamatPenerima}</p>
                      </div>

                      <div className="text-[14px] leading-[1.6] mb-6">
                        <p className="mb-4">Dengan hormat,</p>
                        <p className="whitespace-pre-wrap mb-4">{composeMessage}</p>
                        {activeTemplateType === "table" && <p>Sehubungan dengan hal tersebut, maka dengan ini kami mohon agar siswa kami dapat melaksanakan Praktik Kerja Lapangan (PKL) di kantor Bapak/Ibu/Saudara. Adapun siswa yang akan melaksanakan pelatihan adalah sebagai berikut.</p>}
                      </div>

                      {activeTemplateType === "table" && (
                        <table className="w-full border-collapse border border-black text-[13px] mb-8 font-sans">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="border border-black p-1 w-10">No</th>
                              <th className="border border-black p-1">Nama</th>
                              <th className="border border-black p-1 w-12">L/P</th>
                              <th className="border border-black p-1 w-24">NIS</th>
                            </tr>
                          </thead>
                          <tbody>
                            {students.map((s, idx) => (
                              <tr key={s.id}>
                                <td className="border border-black p-1 text-center">{idx + 1}</td>
                                <td className="border border-black p-1 px-3">{s.nama || '-'}</td>
                                <td className="border border-black p-1 text-center">{s.lp || '-'}</td>
                                <td className="border border-black p-1 text-center">{s.nis || '-'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}

                      <div className="ml-auto w-64 text-center text-[14px] font-sans mt-12">
                          <p className="mb-20">Hormat kami,<br/>Kepala Sekolah,</p>
                          <p className="font-bold underline">Drs. Untung Sutrisno</p>
                      </div>
                   </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </TooltipProvider>
  );
}

// --- HELPERS (Tampilan Sama) ---
function SideNavItem({ icon, label, active, count }) {
  return (
    <div className={`flex items-center justify-between px-4 py-2 rounded-r-full cursor-pointer transition-colors group ${active ? 'bg-orange-100/50 text-[#F04E30] font-bold' : 'hover:bg-gray-100 text-gray-600'}`}>
      <div className="flex items-center gap-4">{icon}<span className="text-sm">{label}</span></div>
      {count > 0 && <span className="text-xs">{count}</span>}
    </div>
  );
}

function IconButton({ icon, tooltip, onClick }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button onClick={onClick} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 hover:text-[#F04E30] outline-none">
          {icon}
        </button>
      </TooltipTrigger>
      {tooltip && <TooltipContent className="bg-gray-800 text-white border-none text-[10px]">{tooltip}</TooltipContent>}
    </Tooltip>
  );
}