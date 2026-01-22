import React, { useState } from "react";
import {
  Users,
  UserCheck,
  MapPin,
  Calendar,
  ChevronRight,
  Plus,
  Search,
  MoreVertical,
  Flame,
  Zap,
} from "lucide-react";

const OwnerJobDashboard = () => {
  const [activeTab, setActiveTab] = useState("Aktif");

  // Contoh Data sesuai struktur yang diberikan
  const [jobs] = useState([
    {
      id: 1,
      title: "Software Engineer (Intern)",
      organization_id: 1,
      category: "Technology",
      location_type: "Onsite",
      quota: 5,
      total_hired: 1,
      total_applicants: 142,
      work_location: "Malang, Jawa Timur",
      posted_at: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
      is_premium: true,
      is_hot: true,
      is_hiring: true,
    },
    {
      id: 2,
      title: "UI/UX Designer",
      organization_id: 1,
      category: "Design",
      location_type: "Remote",
      quota: 2,
      total_hired: 2,
      total_applicants: 85,
      work_location: "Jakarta Pusat",
      posted_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
      is_premium: false,
      is_hot: false,
      is_hiring: false, // Status Tutup
    },
  ]);

  const tabs = ["Aktif", "Selesai", "Draft"];

  const filteredJobs = jobs.filter((job) => {
    if (activeTab === "Aktif") return job.is_hiring;
    if (activeTab === "Selesai") return !job.is_hiring;
    return false;
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Kelola Lowongan
            </h1>
            <p className="text-sm text-gray-500">
              Pantau progres rekrutmen Anda di sini.
            </p>
          </div>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-md shadow-orange-200">
            <Plus size={20} />
            Buat Lowongan
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Tabs & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex bg-gray-200 p-1 rounded-xl w-fit">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab
                    ? "bg-white text-orange-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Cari posisi..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 w-full md:w-64"
            />
          </div>
        </div>

        {/* Job List */}
        <div className="grid gap-4">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-orange-300 transition-colors shadow-sm"
            >
              <div className="p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-6">
                {/* Info Utama */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-gray-900 hover:text-orange-600 cursor-pointer transition-colors">
                      {job.title}
                    </h3>
                    {job.is_premium && (
                      <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 uppercase tracking-wider border border-amber-200">
                        <Zap size={10} fill="currentColor" /> Premium
                      </span>
                    )}
                    {job.is_hot && (
                      <span className="bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 uppercase tracking-wider border border-orange-200">
                        <Flame size={10} fill="currentColor" /> Hot
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} /> {job.work_location} (
                      {job.location_type})
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> Posting:{" "}
                      {new Date(job.posted_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                    <span className="px-2 py-0.5 bg-gray-100 rounded text-xs font-medium">
                      {job.category}
                    </span>
                  </div>

                  {/* Statistik */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-t pt-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <Users size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 leading-none mb-1">
                          Total Pelamar
                        </p>
                        <p className="text-sm font-bold text-gray-800">
                          {job.total_applicants}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                        <UserCheck size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-end mb-1">
                          <p className="text-xs text-gray-500 leading-none">
                            Terisi
                          </p>
                          <p className="text-[10px] font-bold text-gray-400">
                            {job.total_hired}/{job.quota}
                          </p>
                        </div>
                        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-orange-500 rounded-full"
                            style={{
                              width: `${(job.total_hired / job.quota) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tombol Aksi */}
                <div className="flex md:flex-col gap-2 border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6">
                  <button className="flex-1 md:w-40 bg-orange-50 text-orange-600 hover:bg-orange-100 px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2">
                    Lihat Kandidat
                    <ChevronRight size={16} />
                  </button>
                  <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors border md:border-0">
                    <MoreVertical size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredJobs.length === 0 && (
          <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-200">
            <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-gray-300" size={32} />
            </div>
            <h3 className="text-gray-800 font-bold text-lg">
              Tidak ada lowongan
            </h3>
            <p className="text-gray-500 max-w-xs mx-auto text-sm">
              Sepertinya Anda belum memiliki lowongan di status ini.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default OwnerJobDashboard;
