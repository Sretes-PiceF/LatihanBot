import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  Settings,
  Download,
  Clock,
  MoreHorizontal,
  Globe,
  Github,
  ChevronLeft,
} from "lucide-react";

// --- UI COMPONENTS ---
// Pastikan path ini sesuai dengan struktur project Anda
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

// --- MOCK DATA ---
const GET_USER_DATA = (id) => {
  // Simulasi data berbeda berdasarkan ID (opsional)
  return {
    id: id,
    name: "Luqman Hakim",
    role: "Fullstack Developer",
    email: "ahmad.dhani@example.com",
    phone: "(+62) 812-3456-7890",
    location: "Jakarta Selatan, Indonesia",
    website: "ahmad.dev",
    github: "github.com/ahmaddhani",
    stats: { posts: 184, projects: 32, followers: "4.5K" },
    completion: 66,
    skills: [
      "UI/UX Design",
      "Figma",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Node.js",
      "Laravel",
    ],
    activities: [
      {
        title: "Menyelesaikan Modul: Frontend Mastery",
        date: "2 Desember 2025",
        desc: "Berhasil menyelesaikan 20+ materi pembelajaran termasuk React Hooks, State Management, dan API Integration.",
        type: "course",
        tag: "Certificate",
      },
      {
        title: "Upload Proyek: E-Commerce Dashboard",
        date: "28 November 2025",
        desc: "Desain dan implementasi dashboard admin menggunakan Shadcn UI dan Recharts.",
        type: "project",
        tag: "Design",
      },
      {
        title: "Update Portofolio v2.0",
        date: "25 November 2025",
        desc: "Memperbarui tampilan portofolio pribadi dengan stack teknologi terbaru.",
        type: "update",
        tag: null,
      },
    ],
    history: [
      {
        item: "Paket Premium (Bulanan)",
        date: "12/10/2025",
        amount: "Rp 50.000",
        status: "pending",
      },
      {
        item: "Kelas React Advanced",
        date: "11/13/2025",
        amount: "Rp 150.000",
        status: "paid",
      },
      {
        item: "Sertifikasi Kompetensi",
        date: "10/13/2025",
        amount: "Rp 90.000",
        status: "paid",
      },
      {
        item: "E-Book System Design",
        date: "09/13/2025",
        amount: "Rp 120.000",
        status: "failed",
      },
    ],
    connections: [
      {
        name: "Sarah Wijaya",
        role: "HR at Tokopedia",
        avatar: "https://github.com/shadcn.png", // Dummy img
        status: "connected",
      },
      {
        name: "Budi Santoso",
        role: "Senior Dev at Gojek",
        avatar: "https://github.com/shadcn.png", // Dummy img
        status: "not_connected",
      },
      {
        name: "Andi Pratama",
        role: "Frontend Lead",
        avatar: "https://github.com/shadcn.png", // Dummy img
        status: "connected",
      },
      {
        name: "Dewi Lestari",
        role: "Product Manager",
        avatar: "https://github.com/shadcn.png", // Dummy img
        status: "not_connected",
      },
    ],
  };
};

export default async function ProfileDetailPage({ params }) {
  // 1. Await params untuk Next.js 15 compatibility
  const { id } = await params;

  // 2. Ambil data
  const data = GET_USER_DATA(id);

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-slate-950 font-sans p-4 md:p-8 animate-in fade-in duration-500 pb-20">
      {/* Header & Back Button */}
      <div className="max-w-7xl mx-auto mb-8">
        <Link
          href="/anggota"
          className="inline-flex items-center text-sm text-gray-500 hover:text-orange-600 mb-4 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Kembali ke Daftar
        </Link>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-950 dark:text-white tracking-tight">
              Detail Profil
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Melihat detail data anggota dengan ID:{" "}
              <span className="font-mono text-orange-600">{id}</span>
            </p>
          </div>
        </div>
      </div>

      {/* --- GRID LAYOUT --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ================= KIRI (SIDEBAR) ================= */}
        <div className="space-y-6 lg:col-span-1">
          {/* 1. PROFILE CARD */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <Avatar className="w-28 h-28 border-4 border-white dark:border-gray-800 shadow-lg">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
                <div className="absolute bottom-0 right-0 bg-green-500 w-5 h-5 rounded-full border-4 border-white dark:border-gray-900"></div>
              </div>

              <div className="mt-4">
                <h2 className="text-xl font-bold text-gray-950 dark:text-white flex items-center justify-center gap-2">
                  {data.name}
                  <Badge
                    variant="secondary"
                    className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-1.5 py-0 text-[10px] border-blue-100"
                  >
                    PRO
                  </Badge>
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                  {data.role}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 w-full mt-6 border-t border-b border-gray-100 dark:border-gray-800 py-4">
                <div>
                  <h4 className="font-bold text-gray-950 dark:text-white">
                    {data.stats.posts}
                  </h4>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">
                    Post
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-950 dark:text-white">
                    {data.stats.projects}
                  </h4>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">
                    Projects
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-950 dark:text-white">
                    {data.stats.followers}
                  </h4>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">
                    Followers
                  </p>
                </div>
              </div>

              {/* Contact Info */}
              <div className="w-full mt-6 space-y-4 text-sm">
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="truncate">{data.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{data.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{data.location}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Globe className="w-4 h-4 text-gray-400" />
                  <a
                    href="#"
                    className="hover:text-orange-600 transition-colors"
                  >
                    {data.website}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <Github className="w-4 h-4 text-gray-400" />
                  <a
                    href="#"
                    className="hover:text-orange-600 transition-colors"
                  >
                    {data.github}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 2. PROFILE COMPLETION */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-gray-950 dark:text-white mb-4">
              Kelengkapan Profil
            </h3>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div></div>
                <div className="text-right">
                  <span className="text-xs font-semibold inline-block text-orange-600">
                    {data.completion}%
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-gray-100 dark:bg-gray-800">
                <div
                  style={{ width: `${data.completion}%` }}
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-orange-600 to-orange-400"
                ></div>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Lengkapi portofolio dan sertifikat Anda untuk meningkatkan
              visibilitas.
            </p>
          </div>

          {/* 3. SKILLS */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-gray-950 dark:text-white mb-4">
              Keahlian
            </h3>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ================= KANAN (CONTENT) ================= */}
        <div className="lg:col-span-2 space-y-6">
          {/* HEADER TABS & SETTINGS */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex gap-1 overflow-x-auto w-full sm:w-auto scrollbar-hide pb-2 sm:pb-0">
              {["Overview", "Projects", "Activities", "Members"].map(
                (tab, idx) => (
                  <button
                    key={tab}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                      idx === 0
                        ? "bg-orange-50 dark:bg-orange-900/20 text-orange-600"
                        : "text-gray-500 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
            <Button className="w-full sm:w-auto bg-gray-950 dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200">
              <Settings className="w-4 h-4 mr-2" />
              Pengaturan
            </Button>
          </div>

          {/* 4. LATEST ACTIVITY */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-950 dark:text-white">
                Aktivitas Terbaru
              </h3>
              <a href="#" className="text-xs text-orange-600 hover:underline">
                Lihat Semua
              </a>
            </div>

            <div className="space-y-8 relative">
              {/* Vertical Line */}
              <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gray-100 dark:bg-gray-800"></div>

              {data.activities.map((act, index) => (
                <div key={index} className="relative pl-10">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center z-10">
                    <div className="w-2 h-2 rounded-full bg-orange-600"></div>
                  </div>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                      <h4 className="text-sm font-bold text-gray-950 dark:text-white">
                        {act.title}
                      </h4>
                      {act.tag && (
                        <span className="px-2 py-0.5 rounded text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 font-medium w-fit">
                          {act.tag}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                      <Clock className="w-3 h-3" />
                      {act.date}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                      {act.desc}
                    </p>
                    {act.type === "course" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 text-xs rounded-lg border-gray-200 dark:border-gray-700 hover:text-orange-600 hover:border-orange-200"
                      >
                        <Download className="w-3 h-3 mr-2" />
                        Download Sertifikat
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SPLIT ROW: HISTORY & CONNECTIONS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 5. TRANSACTION HISTORY */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col">
              <h3 className="font-bold text-gray-950 dark:text-white mb-4">
                Riwayat Transaksi
              </h3>
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-sm text-left">
                  <thead className="text-gray-400 font-medium border-b border-gray-100 dark:border-gray-800">
                    <tr>
                      <th className="pb-3 font-medium">Item</th>
                      <th className="pb-3 font-medium text-center">Status</th>
                      <th className="pb-3 font-medium text-right">Harga</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {data.history.map((hist, idx) => (
                      <tr
                        key={idx}
                        className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                      >
                        <td className="py-3 pr-2">
                          <p className="font-medium text-gray-950 dark:text-white">
                            {hist.item}
                          </p>
                          <p className="text-xs text-gray-500">{hist.date}</p>
                        </td>
                        <td className="py-3 text-center">
                          <Badge
                            variant="outline"
                            className={`
                              ${
                                hist.status === "paid"
                                  ? "bg-green-50 text-green-600 border-green-200 dark:bg-green-900/20 dark:border-green-800"
                                  : ""
                              }
                              ${
                                hist.status === "pending"
                                  ? "bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-900/20 dark:border-orange-800"
                                  : ""
                              }
                              ${
                                hist.status === "failed"
                                  ? "bg-red-50 text-red-600 border-red-200 dark:bg-red-900/20 dark:border-red-800"
                                  : ""
                              }
                              capitalize font-normal
                            `}
                          >
                            {hist.status}
                          </Badge>
                        </td>
                        <td className="py-3 text-right text-gray-600 dark:text-gray-300 font-medium">
                          {hist.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 6. CONNECTIONS */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-950 dark:text-white">
                  Koneksi
                </h3>
                <div className="flex gap-1">
                  <button className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                {data.connections.map((conn, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border border-gray-100 dark:border-gray-700">
                        <AvatarImage src={conn.avatar} />
                        <AvatarFallback className="bg-gray-100 dark:bg-gray-800 text-gray-500 text-xs">
                          {conn.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="text-sm font-bold text-gray-950 dark:text-white line-clamp-1">
                          {conn.name}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                          {conn.role}
                        </p>
                      </div>
                    </div>
                    {conn.status === "not_connected" ? (
                      <Button className="h-8 text-xs bg-gray-950 dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 rounded-lg px-3">
                        Connect
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        className="h-8 text-xs border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg px-3"
                      >
                        Message
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-gray-50 dark:border-gray-800 text-center">
                <a
                  href="#"
                  className="text-xs text-gray-500 hover:text-orange-600 transition-colors"
                >
                  Lihat semua koneksi
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
