"use client";

import { useEffect, useState, use, useRef } from "react";
import Link from "next/link";
import {
  Briefcase,
  GraduationCap,
  Award,
  ExternalLink,
  CheckCircle2,
  FileText,
  Calendar,
  Clock,
  UserPlus,
  ArrowLeft,
  MapPin,
  Mail,
  Users,
  Building2,
  ShieldCheck,
  Medal,
  Heart,
  Download,
  Globe,
  Github,
  Linkedin,
  BadgeCheck,
  Plus,
  Pencil,
  Settings,
  Camera,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";

// --- UI COMPONENTS ---
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useDateFormatter } from "@/utils/formatDate";
import { useLang } from "@/components/LanguageProvider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ApplicationDialog } from "@/components/ApplicationDialog";

// IMPORT UNTUK PDF
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import { convertToWebP } from "@/lib/imageConverter";

const slugify = (text) => {
  if (!text) return "user";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-");
};

export default function ProfileDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { locale, slug, id } = params;
  const { formatDate } = useDateFormatter();
  const resumeRef = useRef(null);

  const [data, setData] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [connections, setConnections] = useState([]);
  const [userBlogs, setUserBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [allUsers, setAllUsers] = useState([]);
  const [isOwner, setIsOwner] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(null);
  const [activeSection, setActiveSection] = useState(null);
  const [isSavingForm, setIsSavingForm] = useState(false);
  const [newItem, setNewItem] = useState({});
  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // PUBLIC BUTTON STATES (verification dialog)
  const [isPublishVerifyOpen, setIsPublishVerifyOpen] = useState(false);
  const [isProcessingPublic, setIsProcessingPublic] = useState(false);
  // MAKE PRIVATE DIALOG STATE
  const [isMakePrivateDialogOpen, setIsMakePrivateDialogOpen] = useState(false);
  const [isProcessingMakePrivate, setIsProcessingMakePrivate] = useState(false);
  const [userRoles, setUserRoles] = useState([]); // State untuk menyimpan data dari api/roles

  const handleImageUpload = async (e, type) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      // 1. Konversi ke WebP
      const webpFile = await convertToWebP(file);

      // 2. Baca file WebP sebagai Base64 untuk ditampilkan di UI
      const reader = new FileReader();
      reader.readAsDataURL(webpFile);

      reader.onloadend = async () => {
        const base64data = reader.result;

        // 3. OPTIMISTIC UPDATE (Ubah di layar dulu agar user langsung lihat hasilnya)
        const updatedLocalData = { ...data };
        if (type === "avatar") updatedLocalData.avatar = base64data;
        if (type === "banner") updatedLocalData.bannerUrl = base64data;

        setData(updatedLocalData); // Update state seketika

        // 4. KIRIM KE SERVER
        // Catatan: Jika API kamu menolak karena "Payload Too Large",
        // kamu harus mengecilkan kualitas WebP (misal dari 0.8 ke 0.5)
        try {
          const res = await fetch(`/${locale}/api/users/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...updatedLocalData,
              // Kirim data spesifik saja jika perlu untuk menghindari Payload besar
            }),
          });

          if (res.ok) {
            console.log("Upload Berhasil");
            // Update localStorage session agar sinkron
            const session = JSON.parse(localStorage.getItem("session_user"));
            if (session && String(session.id) === String(id)) {
              localStorage.setItem(
                "session_user",
                JSON.stringify(updatedLocalData),
              );
            }
          } else {
            const errorText = await res.text();
            console.error("API Error:", errorText);
            alert(
              "Gagal menyimpan ke server. Mungkin ukuran gambar terlalu besar.",
            );
            // Jika gagal, bisa kembalikan ke data lama (opsional)
          }
        } catch (err) {
          console.error("Network Error:", err);
        }
      };
    } catch (error) {
      console.error("Gagal konversi:", error);
      alert("Terjadi kesalahan saat memproses gambar.");
    } finally {
      setIsUploadingImage(false);
      // Reset input file agar bisa pilih file yang sama lagi jika perlu
      e.target.value = "";
    }
  };

  const openAddDialog = (section, initialData = {}) => {
    setActiveSection(section);
    setNewItem(initialData);
  };

  // Status Profil Helper
  const getProfileStatus = () => {
    if (data?.isPublicPending) {
      return {
        label: "Under Review",
        variant: "warning",
        icon: <Clock className="w-3 h-3 mr-1" />,
        className:
          "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400",
      };
    }
    if (data?.isPublic) {
      return {
        label: "Public",
        variant: "success",
        icon: <Globe className="w-3 h-3 mr-1" />,
        className:
          "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400",
      };
    }
    return {
      label: "Private",
      variant: "secondary",
      icon: <EyeOff className="w-3 h-3 mr-1" />,
      className:
        "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-400",
    };
  };

  const status = getProfileStatus();

  // Request publish: set `isPublicPending` on user -> show "Proses verifikasi"
  const handleConfirmPublish = async () => {
    setIsPublishVerifyOpen(false);
    setIsProcessingPublic(true);
    try {
      const updatedData = { ...data, isPublicPending: true };
      const res = await fetch(`/${locale}/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      if (res.ok) {
        setData(updatedData);
      } else {
        console.error("Publish request failed");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessingPublic(false);
    }
  };

  // Confirmed make private (used by confirmation dialog)
  const handleConfirmMakePrivate = async () => {
    setIsMakePrivateDialogOpen(false);
    setIsProcessingMakePrivate(true);
    try {
      const updatedData = { ...data, isPublic: false, isPublicPending: false };
      const res = await fetch(`/${locale}/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      if (res.ok) {
        setData(updatedData);
      } else {
        console.error("Make private failed");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessingMakePrivate(false);
    }
  };

  useEffect(() => {
    const session = JSON.parse(localStorage.getItem("session_user"));
    // Cek jika ID di session sama dengan ID di URL
    if (session && String(session.id) === String(id)) {
      setIsOwner(true);
    }
  }, [id]);

  const getBase64Image = async (url) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      console.error("CORS error pada gambar:", e);
      return url;
    }
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      try {
        // 1. Fetch User Data
        const userRes = await fetch(`/${locale}/api/users/${id}`);
        const userResult = await userRes.json();

        if (userResult.status === "success") {
          const currentUser = userResult.data;
          setData(currentUser);

          // 2. Fetch Roles & Organizations secara paralel
          const [rolesRes, orgsRes, blogRes] = await Promise.all([
            fetch(`/${locale}/api/roles`),
            fetch(`/${locale}/api/organization`),
            fetch(`/${locale}/api/blog`),
          ]);

          const rolesJson = await rolesRes.json();
          const orgsJson = await orgsRes.json();
          const blogResult = await blogRes.json();

          // Ambil data array (biasanya ada di .data atau langsung array)
          const allRoles = rolesJson.data || rolesJson;
          const allOrgs = orgsJson.data || orgsJson;

          // 3. Filter roles milik user ini, pastikan rolenya 'member', & gabungkan dengan nama organisasi
          // 3. Filter roles: Milik user ini + Role 'member' + Organisasi tipe 'Industri'
          const filteredRoles = allRoles
            .filter((roleItem) => {
              // Cek User ID dan Role Member
              const isUserMember =
                String(roleItem.userId) === String(id) &&
                roleItem.role.toLowerCase() === "member";

              if (!isUserMember) return false;

              // Cari detail organisasi untuk mengecek status/tipe
              const orgDetail = allOrgs.find(
                (o) => String(o.id) === String(roleItem.organizationId),
              );

              if (!orgDetail) return false;

              // Normalisasi status (handle jika string atau array)
              const orgStatus = Array.isArray(orgDetail.status)
                ? orgDetail.status.map((s) => s.toLowerCase())
                : [orgDetail.status?.toLowerCase()];

              // Hanya lolos jika organisasinya adalah 'industri' atau 'industry'
              return (
                orgStatus.includes("industri") || orgStatus.includes("industry")
              );
            })
            .map((roleItem) => {
              // Map data untuk kebutuhan display
              const orgDetail = allOrgs.find(
                (o) => String(o.id) === String(roleItem.organizationId),
              );
              return {
                ...roleItem,
                orgName: orgDetail
                  ? orgDetail.name
                  : "Organisasi Tidak Diketahui",
                orgLogo: orgDetail ? orgDetail.logo : null,
              };
            })
            .sort((a, b) => new Date(b.joined_at) - new Date(a.joined_at));

          setUserRoles(filteredRoles);

          // 4. Proses Blog (tetap sama)
          if (blogResult.status === "success") {
            const filteredBlogs = blogResult.data.filter(
              (b) => String(b.authorId) === String(currentUser.id),
            );
            setUserBlogs(filteredBlogs);
          }

          const allRes = await fetch(`/${locale}/api/users`);
          const allResult = await allRes.json();

          if (allResult.status === "success") {
            const usersData = allResult.data;
            setAllUsers(usersData);

            const pool = usersData.filter(
              (u) => u.id !== currentUser.id && u.isPublic,
            );
            const scoredPool = pool.map((u) => ({
              ...u,
              slug: slugify(u.name),
              score: 0,
            }));

            const finalSuggestions = scoredPool
              .sort((a, b) => b.score - a.score)
              .slice(0, 10)
              .sort(() => Math.random() - 0.5)
              .slice(0, 5);

            setSuggestions(finalSuggestions);

            if (currentUser.connectionList?.length > 0) {
              const matchedConnections = usersData
                .filter((u) => currentUser.connectionList.includes(u.id))
                .map((u) => ({ ...u, slug: slugify(u.name) }));
              setConnections(matchedConnections.slice(0, 5));
            }
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, [id, locale]);

  const handleAddItem = async () => {
    setIsSavingForm(true);
    try {
      const updatedData = { ...data };
      if (!updatedData[activeSection]) {
        updatedData[activeSection] = [];
      }
      if (activeSection === "portfolio" && typeof newItem.tools === "string") {
        newItem.tools = newItem.tools.split(",").map((t) => t.trim());
      }
      updatedData[activeSection] = [...updatedData[activeSection], newItem];
      const res = await fetch(`/${locale}/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      if (res.ok) {
        setData(updatedData);
        setActiveSection(null);
        setNewItem({});
      }
    } catch (error) {
      console.error("Gagal menambah data:", error);
    } finally {
      setIsSavingForm(false);
    }
  };

  const downloadCV = async () => {
    if (!data) return;
    setIsDownloading(true);
    const element = resumeRef.current;
    if (!element) return;
    try {
      element.style.display = "block";
      element.style.position = "fixed";
      element.style.left = "-9999px";
      const avatarImg = element.querySelector("#pdf-avatar");
      if (avatarImg && data.avatar) {
        avatarImg.src = await getBase64Image(data.avatar);
      }
      await new Promise((resolve) => setTimeout(resolve, 800));
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const margin = 15;
      const contentWidth = pdfWidth - margin * 2;
      let currentY = margin;
      const sections = element.querySelectorAll(".pdf-section");
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        const canvas = await toPng(section, {
          pixelRatio: 2,
          backgroundColor: "#ffffff",
        });
        const imgProps = pdf.getImageProperties(canvas);
        const sectionHeightInMm =
          (imgProps.height * contentWidth) / imgProps.width;
        if (currentY + sectionHeightInMm > pdfHeight - margin) {
          pdf.addPage();
          currentY = margin;
        }
        pdf.addImage(
          canvas,
          "PNG",
          margin,
          currentY,
          contentWidth,
          sectionHeightInMm,
        );
        currentY += sectionHeightInMm + 5;
      }
      pdf.save(`CV_${data.name.replace(/\s+/g, "_")}.pdf`);
    } catch (error) {
      console.error("Gagal cetak PDF:", error);
    } finally {
      element.style.display = "none";
      setIsDownloading(false);
    }
  };

  const followingList = allUsers.filter((u) =>
    data?.connectionList?.includes(u.id),
  );

  const UserListModal = ({ title, users }) => (
    <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="text-center border-b pb-4">{title}</DialogTitle>
      </DialogHeader>
      <div className="space-y-4 pt-4">
        {users.length > 0 ? (
          users.map((user) => (
            <Link
              key={user.id}
              href={`/members/${slugify(user.name)}/${user.id}`}
              className="flex items-center justify-between group"
              prefetch={false}
            >
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.avatar} className="object-cover" />
                  <AvatarFallback>
                    {user.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-bold group-hover:text-orange-600 transition-colors">
                    {user.name}
                  </span>
                  <span className="text-xs text-gray-500 line-clamp-1">
                    {user.role_display || user.headline}
                  </span>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-center text-sm text-gray-500 py-10">
            Tidak ada data ditemukan.
          </p>
        )}
      </div>
    </DialogContent>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F3F2EF]">
        <h2 className="text-xl font-bold">User tidak ditemukan</h2>
        <Link href="/members" className="text-orange-600 hover:underline mt-2" prefetch={false}>
          Kembali ke daftar
        </Link>
      </div>
    );
  }

  const DynamicFormDialog = () => {
    if (!activeSection) return null;
    const configs = {
      internship_activity: [
        {
          key: "place",
          label: "Nama Perusahaan/Instansi",
          type: "input",
          placeholder: "Contoh: Google Indonesia",
        },
        {
          key: "startDate",
          label: "Tanggal Mulai",
          type: "input",
          placeholder: "Contoh: Jan 2023",
        },
        {
          key: "endDate",
          label: "Tanggal Selesai",
          type: "input",
          placeholder: "Contoh: Des 2023",
        },
      ],
      experience: [
        {
          key: "title",
          label: "Posisi/Jabatan",
          type: "input",
          placeholder: "Contoh: Senior Developer",
        },
        {
          key: "organization",
          label: "Nama Perusahaan",
          type: "input",
          placeholder: "Contoh: PT. Maju Jaya",
        },
        {
          key: "period",
          label: "Periode",
          type: "input",
          placeholder: "Contoh: 2022 - Sekarang",
        },
        {
          key: "location",
          label: "Lokasi (Opsional)",
          type: "input",
          placeholder: "Contoh: Jakarta / Remote",
        },
        {
          key: "desc",
          label: "Deskripsi Pekerjaan",
          type: "textarea",
          placeholder: "Jelaskan tanggung jawab dan pencapaian Anda...",
        },
      ],
      education: [
        {
          key: "school",
          label: "Nama Sekolah/Kampus",
          type: "input",
          placeholder: "Contoh: Universitas Indonesia",
        },
        {
          key: "degree",
          label: "Jurusan/Gelar",
          type: "input",
          placeholder: "Contoh: S1 Teknik Informatika",
        },
        {
          key: "year",
          label: "Tahun",
          type: "input",
          placeholder: "Contoh: 2019 - 2023",
        },
        {
          key: "details",
          label: "Detail Tambahan",
          type: "textarea",
          placeholder: "IPK, Organisasi, atau Konsentrasi...",
        },
      ],
      portfolio: [
        {
          key: "title",
          label: "Nama Proyek",
          type: "input",
          placeholder: "Contoh: E-Commerce App",
        },
        {
          key: "link",
          label: "Link Proyek",
          type: "input",
          placeholder: "https://github.com/...",
        },
        {
          key: "desc",
          label: "Deskripsi Proyek",
          type: "textarea",
          placeholder: "Jelaskan tentang proyek ini...",
        },
        {
          key: "tools",
          label: "Tools (Pisahkan dengan koma)",
          type: "input",
          placeholder: "React, Tailwind, Node.js",
        },
      ],
    };
    const fields = configs[activeSection] || [];
    return (
      <Dialog
        open={!!activeSection}
        onOpenChange={() => setActiveSection(null)}
      >
        <DialogContent className="sm:max-w-[550px] p-0 overflow-hidden border-none shadow-2xl">
          <DialogHeader className="px-6 pt-6 pb-4 bg-gray-50/50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-800">
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <div className="h-6 w-1 bg-orange-600 rounded-full"></div>
              <span className="capitalize">
                Tambah {activeSection.replace("_", " ")}
              </span>
            </DialogTitle>
          </DialogHeader>
          <div className="px-6 py-6 space-y-5 max-h-[70vh] overflow-y-auto">
            {fields.map((field) => (
              <div key={field.key} className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-0.5">
                  {field.label}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    className="flex min-h-[120px] w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600/20 focus-visible:border-orange-600 transition-all resize-none"
                    placeholder={field.placeholder}
                    value={newItem[field.key] || ""}
                    onChange={(e) =>
                      setNewItem({ ...newItem, [field.key]: e.target.value })
                    }
                  />
                ) : (
                  <input
                    className="flex h-11 w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-background px-4 py-2 text-sm focus-visible:ring-2 focus-visible:ring-orange-600/20 focus-visible:border-orange-600 transition-all"
                    placeholder={field.placeholder}
                    value={newItem[field.key] || ""}
                    onChange={(e) =>
                      setNewItem({ ...newItem, [field.key]: e.target.value })
                    }
                  />
                )}
              </div>
            ))}
          </div>
          <div className="px-6 py-4 bg-gray-50/50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-3">
            <Button
              className="bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold px-8 shadow-lg shadow-orange-600/20 transition-all active:scale-95"
              onClick={handleAddItem}
              disabled={isSavingForm}
            >
              {isSavingForm ? "Menyimpan..." : "Simpan Data"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="min-h-screen bg-[#F3F2EF] dark:bg-slate-950 font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 px-4">
        {/* === LEFT COLUMN === */}
        <div className="lg:col-span-8 space-y-4">
          <Card className="border-none shadow-sm overflow-hidden bg-white dark:bg-gray-900 pt-0 gap-0">
            <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-400 mt-0"></div>
            <div
              className="h-40 bg-cover bg-center relative group"
              style={{
                backgroundImage: `url(${data.bannerUrl || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073"})`,
              }}
            >
              <div className="w-full h-full bg-black/20 backdrop-blur-[2px]"></div>

              {/* Input File Tersembunyi untuk Banner */}
              <input
                type="file"
                ref={bannerInputRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, "banner")}
              />

              {isOwner && (
                <button
                  onClick={() => bannerInputRef.current.click()}
                  disabled={isUploadingImage}
                  className="absolute top-4 right-4 p-2 bg-white/80 dark:bg-gray-800/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  {isUploadingImage ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Camera className="w-5 h-5 text-gray-700 dark:text-gray-200" />
                  )}
                </button>
              )}
            </div>

            <div className="px-8 pb-10">
              <div className="relative md:flex-row gap-6 -mt-20 mb-8 items-end">
                <div className="relative inline-block group">
                  {/* --- 4b. JSX AVATAR SECTION --- */}
                  <Avatar className="w-32 h-32 border-4 border-white dark:border-gray-900 shadow-lg relative overflow-hidden">
                    {isUploadingImage && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
                        <Loader2 className="w-8 h-8 text-white animate-spin" />
                      </div>
                    )}
                    <AvatarImage src={data.avatar} className="object-cover" />
                    <AvatarFallback className="text-2xl font-bold bg-orange-100 text-orange-600">
                      {data.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  {/* Input File Tersembunyi untuk Avatar */}
                  <input
                    type="file"
                    ref={avatarInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, "avatar")}
                  />

                  {isOwner && (
                    <button
                      onClick={() => avatarInputRef.current.click()}
                      disabled={isUploadingImage}
                      className="absolute bottom-2 right-2 p-1.5 bg-orange-600 text-white rounded-full border-2 border-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start gap-6 pb-2 pt-4">
                  <div className="flex-1 space-y-4">
                    <div className="group relative">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                          {data.name}
                        </h1>
                        <BadgeCheck className="w-6 h-6 text-blue-500" />

                        {/* PROFILE STATUS INDICATOR */}
                        {isOwner && (
                          <Badge
                            variant="outline"
                            className={`ml-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider flex items-center ${status.className}`}
                          >
                            {status.icon}
                            {status.label}
                          </Badge>
                        )}
                      </div>
                      <p className="text-lg font-bold text-orange-600">
                        {data.role_display || data.headline}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-sm text-gray-500 font-medium">
                      <MapPin className="w-4 h-4" />
                      <span>
                        {data.district ? `${data.district}, ` : ""}
                        {data.city}
                      </span>
                    </div>

                    <div className="flex gap-6 text-sm">
                      <div className="flex gap-1.5">
                        <span className="font-bold">{userBlogs.length}</span>
                        <span className="text-gray-500">Blog</span>
                      </div>
                      <Dialog>
                        <DialogTrigger asChild>
                          <button className="flex gap-1.5 hover:underline transition-all">
                            <span className="font-bold">
                              {data.connections || 0}
                            </span>
                            <span className="text-gray-500">Pengikut</span>
                          </button>
                        </DialogTrigger>
                        <UserListModal title="Pengikut" users={suggestions} />
                      </Dialog>
                      <Dialog>
                        <DialogTrigger asChild>
                          <button className="flex gap-1.5 hover:underline transition-all">
                            <span className="font-bold">
                              {data.connectionList?.length || 0}
                            </span>
                            <span className="text-gray-500">Diikuti</span>
                          </button>
                        </DialogTrigger>
                        <UserListModal title="Diikuti" users={followingList} />
                      </Dialog>
                    </div>

                    <div className="flex gap-2 pt-2 flex-wrap">
                      {isOwner ? (
                        <>
                          <Link href="/pengaturan/profil" prefetch={false}>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold px-6 gap-2">
                              <Settings className="w-4 h-4" /> Edit Profile
                            </Button>
                          </Link>

                          <Button
                            onClick={() =>
                              data?.isPublic
                                ? setIsMakePrivateDialogOpen(true)
                                : setIsPublishVerifyOpen(true)
                            }
                            disabled={
                              data?.isPublicPending ||
                              isProcessingPublic ||
                              isProcessingMakePrivate
                            }
                            variant={data?.isPublic ? "outline" : "default"}
                            className={`rounded-full font-bold px-6 transition-all ${
                              data?.isPublic
                                ? "border-gray-300 text-gray-700 hover:bg-gray-100 dark:text-gray-300"
                                : "bg-orange-600 hover:bg-orange-700 text-white"
                            }`}
                          >
                            {isProcessingPublic ||
                            data?.isPublicPending ||
                            isProcessingMakePrivate ? (
                              <div className="flex items-center gap-2">
                                <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                <span>
                                  {data?.isPublicPending
                                    ? "Verifying..."
                                    : "Processing..."}
                                </span>
                              </div>
                            ) : data?.isPublic ? (
                              <div className="flex items-center gap-2">
                                <EyeOff className="w-4 h-4" /> Set Private
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                <Globe className="w-4 h-4" /> Go Public
                              </div>
                            )}
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full font-bold px-6">
                            Ikuti
                          </Button>
                          <Button
                            variant="outline"
                            className="border-orange-600 text-orange-600 hover:bg-orange-50 rounded-full font-bold px-6"
                          >
                            Kirim Pesan
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-4 w-full md:w-auto">
                    <Button
                      onClick={downloadCV}
                      disabled={isDownloading}
                      variant="outline"
                      className="border-orange-600 text-orange-600 hover:bg-orange-50 rounded-full font-bold gap-2 w-full md:w-auto shadow-sm"
                    >
                      {isDownloading ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-orange-600 border-t-transparent"></div>
                      ) : (
                        <Download className="w-4 h-4" />
                      )}
                      {isDownloading ? "Generating..." : "Download CV"}
                    </Button>
                  </div>
                </div>
              </div>

              <Separator className="my-8" />

              {/* Sections (Summary, Internship, Experience, etc.) */}
              <section className="mb-10 group relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Summary
                    </h2>
                  </div>
                  {isOwner && (
                    <Link href="/pengaturan/profil" prefetch={false}>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                    </Link>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-[15px]">
                  {data.about || "Belum ada informasi ringkasan."}
                </p>
              </section>

              <section className="mb-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Internship Activities
                    </h2>
                  </div>
                </div>
                <div className="space-y-4">
                  {userRoles.length > 0 ? (
                    userRoles.map((roleItem, i) => (
                      <div key={i} className="flex gap-4 group relative">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center overflow-hidden border border-orange-100 dark:border-orange-800">
                            {roleItem.orgLogo ? (
                              <img
                                src={roleItem.orgLogo}
                                alt="logo"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Building2 className="w-5 h-5 text-orange-600" />
                            )}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                            <div>
                              <h4 className="font-bold text-gray-900 dark:text-white leading-tight">
                                {roleItem.orgName}
                              </h4>
                              {/* BAGIAN ROLE DIHAPUS DARI SINI */}
                            </div>
                            <span className="text-[11px] font-bold text-gray-500 md:bg-gray-100 dark:md:bg-gray-800 md:px-2 md:py-1 rounded mt-1 md:mt-0">
                              {formatDate(roleItem.joined_at)} -{" "}
                              {roleItem.ended_at
                                ? formatDate(roleItem.ended_at)
                                : "Present"}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400 italic">
                      Belum ada riwayat aktivitas.
                    </p>
                  )}
                </div>
              </section>

              <section className="mb-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Experience
                    </h2>
                  </div>
                  {isOwner && (
                    <div className="flex gap-1">
                      <Link href={`${id}/details/experiences`} prefetch={false}>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openAddDialog("experience")}
                        className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                      >
                        <Plus className="w-5 h-5" />
                      </Button>
                    </div>
                  )}
                </div>
                <div className="space-y-8">
                  {data.experience?.map((exp, i) => (
                    <div key={i} className="flex gap-4 group relative">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded bg-slate-50 dark:bg-slate-800 flex items-center justify-center border border-slate-100 dark:border-slate-700">
                          <Briefcase className="w-6 h-6 text-orange-600" />
                        </div>
                      </div>
                      <div
                        className={`flex-1 ${
                          i !== data.experience.length - 1
                            ? "border-b border-slate-100 dark:border-slate-800 pb-8"
                            : ""
                        }`}
                      >
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-1">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                            {exp.title}
                          </h3>
                          <span className="text-xs font-bold px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-500">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-orange-600 mb-2">
                          {exp.organization}{" "}
                          {exp.location && `• ${exp.location}`}
                        </p>
                        <p className="text-sm text-gray-500 leading-relaxed italic">
                          {exp.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mb-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Education
                    </h2>
                  </div>
                  {isOwner && (
                    <div className="flex gap-1">
                      <Link href={`${id}/details/educations`} prefetch={false}>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openAddDialog("education")}
                        className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                      >
                        <Plus className="w-5 h-5" />
                      </Button>
                    </div>
                  )}
                </div>
                <div className="space-y-8">
                  {data.education?.map((edu, i) => (
                    <div key={i} className="flex gap-4 group relative">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                          <GraduationCap className="w-7 h-7 text-orange-600" />
                        </div>
                      </div>
                      <div
                        className={`flex-1 ${
                          i !== data.education.length - 1
                            ? "border-b border-slate-100 dark:border-slate-800 pb-8"
                            : ""
                        }`}
                      >
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-1">
                          <h4 className="font-bold text-gray-900 dark:text-white text-base">
                            {edu.school}
                          </h4>
                          <span className="text-xs font-bold text-orange-600">
                            {edu.year}
                          </span>
                        </div>
                        <p className="text-gray-700 dark:text-slate-300 text-sm font-medium">
                          {edu.degree}
                        </p>
                        {edu.details && (
                          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed italic">
                            {edu.details}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mb-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Honors & Awards
                    </h2>
                  </div>
                  {isOwner && (
                    <div className="flex gap-1">
                      <Link href={`${id}/details/awards`} prefetch={false}>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openAddDialog("award")}
                        className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                      >
                        <Plus className="w-5 h-5" />
                      </Button>
                    </div>
                  )}
                </div>
                <div className="space-y-6">
                  {data.honors_awards?.map((award, i) => (
                    <div key={i} className="flex gap-4 group relative">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center">
                          <Medal className="w-5 h-5 text-amber-500" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-1">
                          <h4 className="font-bold text-gray-900 dark:text-white">
                            {award.title}
                          </h4>
                          <span className="text-xs font-bold text-amber-600">
                            {award.date}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-gray-500">
                          {award.issuer}
                        </p>
                        <p className="text-sm text-gray-500 mt-2 italic">
                          {award.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mb-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Volunteering
                    </h2>
                  </div>
                  {isOwner && (
                    <div className="flex gap-1">
                      <Link href={`${id}/details/volunteers`} prefetch={false}>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openAddDialog("volunteer")}
                        className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                      >
                        <Plus className="w-5 h-5" />
                      </Button>
                    </div>
                  )}
                </div>
                <div className="space-y-8">
                  {data.volunteering?.map((vol, i) => (
                    <div key={i} className="flex gap-4 group relative">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-rose-50 dark:bg-rose-950/30 flex items-center justify-center">
                          <Heart className="w-5 h-5 text-rose-500" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-1">
                          <h4 className="font-bold text-gray-900 dark:text-white">
                            {vol.role}
                          </h4>
                          <span className="text-xs font-bold text-slate-400">
                            {vol.period}
                          </span>
                        </div>
                        <p className="text-sm text-rose-600 font-semibold mb-2">
                          {vol.organization}
                        </p>
                        <p className="text-sm text-gray-500 leading-relaxed italic">
                          {vol.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <div className="grid grid-cols-1 gap-10 mb-10">
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                      <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                        Technical Skills
                      </h2>
                    </div>
                    {isOwner && (
                      <div className="flex gap-1">
                        <Link href={`${id}/details/skills`} prefetch={false}>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openAddDialog("skill")}
                          className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                        >
                          <Plus className="w-5 h-5" />
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {data.skills?.map((skill, i) => (
                      <Badge
                        key={i}
                        className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-orange-600 hover:text-white border-none px-3 py-1 transition-colors"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </section>

                <section>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                      <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                        Languages
                      </h2>
                    </div>
                    {isOwner && (
                      <div className="flex gap-1">
                        <Link href={`${id}/details/languages`} prefetch={false}>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                  <div className="space-y-3">
                    {data.languages?.map((lang, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center text-sm border-b border-dotted border-slate-200 dark:border-slate-700 pb-2"
                      >
                        <span className="font-bold text-slate-700 dark:text-slate-200">
                          {lang.name}
                        </span>
                        <span className="text-slate-400 text-xs">
                          {lang.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <section className="mb-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Licenses & Certifications
                    </h2>
                  </div>
                  {isOwner && (
                    <div className="flex gap-1">
                      <Link href={`${id}/details/licenses`} prefetch={false}>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openAddDialog("license")}
                        className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                      >
                        <Plus className="w-5 h-5" />
                      </Button>
                    </div>
                  )}
                </div>
                <div className="space-y-6">
                  {data.licenses?.map((license, i) => (
                    <div key={i} className="flex gap-4 group relative">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded bg-slate-50 dark:bg-slate-800 flex items-center justify-center border border-slate-100 dark:border-slate-700">
                          <ShieldCheck className="w-7 h-7 text-green-500" />
                        </div>
                      </div>
                      <div
                        className={`flex-1 ${
                          i !== data.licenses.length - 1
                            ? "border-b border-slate-100 dark:border-slate-800 pb-6"
                            : ""
                        }`}
                      >
                        <h4 className="font-bold text-gray-900 dark:text-white text-base leading-snug">
                          {license.title}
                        </h4>
                        <p className="text-gray-700 dark:text-slate-300 text-sm">
                          {license.provider}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mb-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                    <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                      Portfolio / Projects
                    </h2>
                  </div>
                  {isOwner && (
                    <div className="flex gap-1">
                      <Link href={`${id}/details/portfolios`} prefetch={false}>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openAddDialog("portfolio")}
                        className="text-orange-600 hover:bg-orange-50 h-8 w-8 p-0 rounded-full"
                      >
                        <Plus className="w-5 h-5" />
                      </Button>
                    </div>
                  )}
                </div>
                <div className="space-y-8">
                  {data.portfolio?.map((project, i) => (
                    <div key={i} className="flex gap-4 group relative">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded bg-slate-50 dark:bg-slate-800 flex items-center justify-center border border-slate-100 dark:border-slate-700">
                          <ExternalLink className="w-6 h-6 text-orange-600" />
                        </div>
                      </div>
                      <div
                        className={`flex-1 ${
                          i !== data.portfolio.length - 1
                            ? "border-b border-slate-100 dark:border-slate-800 pb-8"
                            : ""
                        }`}
                      >
                        {project.link && (
                          <Link href={project.link} target="_blank" prefetch={false}>
                            <div className="flex justify-between items-start">
                              <h4 className="font-bold text-gray-900 dark:text-white text-base leading-snug group-hover:text-orange-600 transition-colors">
                                {project.title}
                              </h4>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                              {project.desc}
                            </p>
                            {project.tools && project.tools.length > 0 && (
                              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-3">
                                <span className="text-xs font-bold text-gray-500">
                                  Skills:
                                </span>
                                {project.tools.map((tool, j) => (
                                  <span
                                    key={j}
                                    className="text-xs text-slate-500 dark:text-slate-400 font-medium"
                                  >
                                    • {tool}
                                  </span>
                                ))}
                              </div>
                            )}
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {userBlogs.length > 0 && (
                <section className="mb-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-1 bg-orange-600 rounded-full"></div>
                      <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-400">
                        My Blogs
                      </h2>
                    </div>
                    <Link
                      href={`/${locale}/members/${slug}/${id}/blogs`}
                      className="text-xs font-bold text-orange-600 hover:underline" prefetch={false}
                    >
                      Lihat semua
                    </Link>
                  </div>
                  <div className="space-y-6">
                    {userBlogs.map((blog) => (
                      <Link
                        key={blog.id}
                        href={`/blog/${blog.slug || blog.id}`}
                        className="group block" prefetch={false}
                      >
                        <div className="flex gap-4 items-start">
                          <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                            <img
                              src={blog.image || "/placeholder-blog.webp"}
                              alt={blog.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </div>
                          <div className="flex flex-col gap-1.5 justify-center py-0.5">
                            <h4 className="font-bold text-[15px] md:text-base text-slate-900 dark:text-slate-100 group-hover:text-orange-600 line-clamp-2">
                              {blog.title}
                            </h4>
                            <div className="flex items-center gap-2 text-slate-400">
                              <Calendar className="w-4 h-4" />
                              <span className="text-xs font-medium">
                                {formatDate(blog.date)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </Card>
        </div>

        {/* === RIGHT COLUMN === */}
        <div className="lg:col-span-4 space-y-3">
          <Card className="border-none shadow-sm bg-white dark:bg-gray-900 overflow-hidden pb-0 pt-0">
            <CardContent className="pt-6">
              <h4 className="font-bold text-sm mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
                <Users className="w-4 h-4 text-orange-600" /> Koneksi
              </h4>
              <div className="flex flex-col">
                {connections.length > 0 ? (
                  <>
                    {connections.map((person) => (
                      <Link
                        key={person.id}
                        href={`/members/${slugify(person.name)}/${person.id}`}
                        className="group flex gap-3 items-start p-3 -mx-2 rounded-lg transition-all hover:bg-orange-50 dark:hover:bg-orange-950/30" prefetch={false}
                      >
                        <Avatar className="w-12 h-12 border border-gray-100">
                          <AvatarImage
                            src={person.avatar}
                            className="object-cover"
                          />
                          <AvatarFallback className="bg-orange-100 text-orange-600 font-bold">
                            {person.name.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <h5 className="text-sm font-bold group-hover:text-orange-600 truncate">
                            {person.name}
                          </h5>
                          <p className="text-xs text-gray-500 line-clamp-2">
                            {person.role_display || person.headline}
                          </p>
                        </div>
                      </Link>
                    ))}
                    {data.connectionList?.length > 0 && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <button className="w-full text-center mt-4 pt-4 border-t text-xs font-bold text-gray-500 hover:text-orange-600">
                            Lihat semua ({data.connectionList.length})
                          </button>
                        </DialogTrigger>
                        <UserListModal title="Koneksi" users={followingList} />
                      </Dialog>
                    )}
                  </>
                ) : (
                  <p className="py-8 text-center text-xs text-gray-400 italic">
                    Belum memiliki koneksi.
                  </p>
                )}
              </div>
            </CardContent>
            <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-500"></div>
          </Card>

          <Card className="border-none shadow-sm bg-white dark:bg-gray-900 overflow-hidden pb-0 pt-0">
            <CardContent className="pt-6">
              <h4 className="font-bold text-sm mb-4">Kandidat Serupa</h4>
              <div className="flex flex-col">
                {suggestions.map((person) => (
                  <Link
                    key={person.id}
                    href={`/members/${slugify(person.name)}/${person.id}`}
                    className="group flex gap-3 items-start p-3 -mx-2 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-950/30" prefetch={false}
                  >
                    <Avatar className="w-12 h-12 border border-gray-100">
                      <AvatarImage
                        src={person.avatar}
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-orange-100 text-orange-600 font-bold">
                        {person.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <h5 className="text-sm font-bold group-hover:text-orange-600 truncate">
                        {person.name}
                      </h5>
                      <p className="text-xs text-gray-500 line-clamp-2">
                        {person.role_display || person.headline}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                href="/members"
                className="block text-center mt-4 pt-4 border-t text-xs font-bold text-gray-500 hover:text-orange-600" prefetch={false}
              >
                Semua Kandidat
              </Link>
            </CardContent>
            <div className="h-2 w-full bg-gradient-to-r from-orange-500 to-amber-500"></div>
          </Card>
        </div>
      </div>

      {/* --- RENDER PDF (HIDDEN) --- */}
      <div
        ref={resumeRef}
        style={{
          display: "none",
          width: "180mm", // Lebar konten sedikit lebih kecil dari A4 (210mm) agar aman
          backgroundColor: "#ffffff",
          fontFamily: "'Helvetica', Arial, sans-serif",
          color: "#333",
        }}
      >
        {/* 1. HEADER SECTION */}
        <div
          className="pdf-section"
          style={{
            paddingBottom: "15px",
            borderBottom: "3px solid #ea580c",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <div style={{ flex: 1 }}>
              <h1
                style={{
                  fontSize: "26pt",
                  fontWeight: "bold",
                  margin: 0,
                  color: "#111",
                }}
              >
                {data.name.toUpperCase()}
              </h1>
              <p
                style={{
                  fontSize: "14pt",
                  color: "#ea580c",
                  fontWeight: "bold",
                  margin: "5px 0",
                }}
              >
                {data.role_display || data.headline}
              </p>
              <div
                style={{ fontSize: "9pt", color: "#666", marginTop: "10px" }}
              >
                <span>
                  📍 {data.district ? `${data.district}, ` : ""}
                  {data.city}
                </span>
                <span style={{ margin: "0 8px" }}>|</span>
                <span>✉️ {data.email || "N/A"}</span>
                {data.portfolio_url && (
                  <>
                    <span style={{ margin: "0 8px" }}>|</span>
                    <span>🔗 {data.portfolio_url}</span>
                  </>
                )}
              </div>
            </div>
            <img
              id="pdf-avatar"
              src={data.avatar}
              style={{
                width: "30mm",
                height: "30mm",
                borderRadius: "8px",
                objectFit: "cover",
                border: "1px solid #eee",
              }}
            />
          </div>
        </div>

        {/* 2. SUMMARY (About) */}
        {data.about && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2
              style={{
                fontSize: "12pt",
                fontWeight: "bold",
                color: "#ea580c",
                borderBottom: "1px solid #eee",
                paddingBottom: "3px",
                marginBottom: "8px",
                textTransform: "uppercase",
              }}
            >
              Summary
            </h2>
            <p
              style={{
                fontSize: "10pt",
                lineHeight: "1.5",
                textAlign: "justify",
                margin: 0,
              }}
            >
              {data.about}
            </p>
          </div>
        )}

        {/* 3. INTERNSHIP ACTIVITY */}
        {/* 3. INTERNSHIP ACTIVITY (PDF VERSION) */}
        {/* 3. INTERNSHIP ACTIVITY (PDF VERSION) */}
        {userRoles.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2
              style={{
                fontSize: "12pt",
                fontWeight: "bold",
                color: "#ea580c",
                borderBottom: "1px solid #eee",
                paddingBottom: "3px",
                marginBottom: "10px",
                textTransform: "uppercase",
              }}
            >
              Internship & Organization
            </h2>
            {userRoles.map((roleItem, i) => (
              <div key={i} style={{ marginBottom: "10px", padding: "5px 0" }}>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span style={{ fontWeight: "bold", fontSize: "10.5pt" }}>
                    {roleItem.orgName}
                  </span>
                  <span style={{ fontSize: "9pt", color: "#666" }}>
                    {formatDate(roleItem.joined_at)} -{" "}
                    {roleItem.ended_at
                      ? formatDate(roleItem.ended_at)
                      : "Present"}
                  </span>
                </div>
                {/* BAGIAN ROLE DI SINI SUDAH DIHAPUS */}
              </div>
            ))}
          </div>
        )}

        {/* 4. EXPERIENCE */}
        {data.experience?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2
              style={{
                fontSize: "12pt",
                fontWeight: "bold",
                color: "#ea580c",
                borderBottom: "1px solid #eee",
                paddingBottom: "3px",
                marginBottom: "10px",
                textTransform: "uppercase",
              }}
            >
              Experience
            </h2>
            {data.experience.map((exp, i) => (
              <div key={i} style={{ marginBottom: "15px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontWeight: "bold",
                    fontSize: "11pt",
                  }}
                >
                  <span>{exp.title}</span>
                  <span style={{ color: "#666", fontSize: "9pt" }}>
                    {exp.period}
                  </span>
                </div>
                <div
                  style={{
                    color: "#444",
                    fontSize: "10pt",
                    fontWeight: "bold",
                  }}
                >
                  {exp.organization} {exp.location && `| ${exp.location}`}
                </div>
                <p
                  style={{
                    fontSize: "9.5pt",
                    color: "#555",
                    marginTop: "4px",
                    lineHeight: "1.4",
                  }}
                >
                  • {exp.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* 5. TECHNICAL SKILLS */}
        <div className="pdf-section" style={{ marginBottom: "20px" }}>
          <h2
            style={{
              fontSize: "12pt",
              fontWeight: "bold",
              color: "#ea580c",
              borderBottom: "1px solid #eee",
              paddingBottom: "3px",
              marginBottom: "10px",
              textTransform: "uppercase",
            }}
          >
            Technical Skills
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {data.skills?.map((s, i) => (
              <span
                key={i}
                style={{
                  fontSize: "8.5pt",
                  padding: "3px 10px",
                  backgroundColor: "#f3f4f6",
                  borderRadius: "4px",
                  border: "1px solid #e5e7eb",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* 6. LANGUAGES */}
        {data.languages?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2
              style={{
                fontSize: "12pt",
                fontWeight: "bold",
                color: "#ea580c",
                borderBottom: "1px solid #eee",
                paddingBottom: "3px",
                marginBottom: "10px",
                textTransform: "uppercase",
              }}
            >
              Languages
            </h2>
            {data.languages.map((lang, i) => (
              <div
                key={i}
                style={{
                  fontSize: "10pt",
                  marginBottom: "5px",
                  display: "flex",
                  justifyContent: "space-between",
                  borderBottom: "1px dotted #ddd",
                  paddingBottom: "2px",
                }}
              >
                <span style={{ fontWeight: "bold" }}>{lang.name}</span>
                <span style={{ color: "#666" }}>{lang.level}</span>
              </div>
            ))}
          </div>
        )}

        {/* 7. LICENSES & CERTIFICATIONS */}
        {data.licenses?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2
              style={{
                fontSize: "12pt",
                fontWeight: "bold",
                color: "#ea580c",
                borderBottom: "1px solid #eee",
                paddingBottom: "3px",
                marginBottom: "10px",
                textTransform: "uppercase",
              }}
            >
              Licenses & Certifications
            </h2>
            {data.licenses.map((lic, i) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                <div style={{ fontWeight: "bold", fontSize: "10.5pt" }}>
                  {lic.title}
                </div>
                <div style={{ fontSize: "9pt", color: "#555" }}>
                  {lic.provider}{" "}
                  {lic.credentialId && `| ID: ${lic.credentialId}`}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 8. EDUCATION */}
        {data.education?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2
              style={{
                fontSize: "12pt",
                fontWeight: "bold",
                color: "#ea580c",
                borderBottom: "1px solid #eee",
                paddingBottom: "3px",
                marginBottom: "10px",
                textTransform: "uppercase",
              }}
            >
              Education
            </h2>
            {data.education.map((edu, i) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontWeight: "bold",
                    fontSize: "11pt",
                  }}
                >
                  <span>{edu.school}</span>
                  <span style={{ color: "#ea580c", fontSize: "10pt" }}>
                    {edu.year}
                  </span>
                </div>
                <div style={{ fontSize: "10pt" }}>{edu.degree}</div>
                {edu.details && (
                  <p
                    style={{ fontSize: "9pt", color: "#777", marginTop: "2px" }}
                  >
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 9. HONORS & AWARDS */}
        {data.honors_awards?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2
              style={{
                fontSize: "12pt",
                fontWeight: "bold",
                color: "#ea580c",
                borderBottom: "1px solid #eee",
                paddingBottom: "3px",
                marginBottom: "10px",
                textTransform: "uppercase",
              }}
            >
              Honors & Awards
            </h2>
            {data.honors_awards.map((award, i) => (
              <div
                key={i}
                style={{
                  marginBottom: "8px",
                  padding: "8px",
                  borderLeft: "3px solid #f59e0b",
                  backgroundColor: "#fffbeb",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "10pt" }}>
                  {award.title}
                </div>
                <div style={{ fontSize: "9pt", color: "#666" }}>
                  {award.issuer} • {award.date}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 10. VOLUNTEERING */}
        {data.volunteering?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2
              style={{
                fontSize: "12pt",
                fontWeight: "bold",
                color: "#ea580c",
                borderBottom: "1px solid #eee",
                paddingBottom: "3px",
                marginBottom: "10px",
                textTransform: "uppercase",
              }}
            >
              Volunteering
            </h2>
            {data.volunteering.map((vol, i) => (
              <div key={i} style={{ marginBottom: "10px" }}>
                <div style={{ fontWeight: "bold", fontSize: "10.5pt" }}>
                  {vol.role}
                </div>
                <div style={{ fontSize: "9pt", color: "#555" }}>
                  {vol.organization} | {vol.period}
                </div>
                <p style={{ fontSize: "9pt", color: "#666", margin: "2px 0" }}>
                  {vol.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* 11. PORTFOLIO / PROJECTS */}
        {data.portfolio?.length > 0 && (
          <div className="pdf-section" style={{ marginBottom: "20px" }}>
            <h2
              style={{
                fontSize: "12pt",
                fontWeight: "bold",
                color: "#ea580c",
                borderBottom: "1px solid #eee",
                paddingBottom: "3px",
                marginBottom: "10px",
                textTransform: "uppercase",
              }}
            >
              Portfolio / Projects
            </h2>
            {data.portfolio.map((proj, i) => (
              <div key={i} style={{ marginBottom: "15px" }}>
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "11pt",
                    color: "#111",
                  }}
                >
                  {proj.title}
                </div>
                <p
                  style={{ fontSize: "9.5pt", color: "#555", margin: "3px 0" }}
                >
                  {proj.desc}
                </p>
                {proj.tools && (
                  <div
                    style={{
                      fontSize: "8.5pt",
                      color: "#ea580c",
                      fontWeight: "bold",
                    }}
                  >
                    Tools: {proj.tools.join(", ")}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* FOOTER SECTION */}
        <div
          className="pdf-section"
          style={{
            marginTop: "40px",
            borderTop: "1px solid #eee",
            paddingTop: "10px",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "8pt", color: "#999" }}>
            Generated via TalentNet Profile -{" "}
            {new Date().toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      <DynamicFormDialog />

      <ApplicationDialog
        open={isPublishVerifyOpen}
        onOpenChange={setIsPublishVerifyOpen}
        jobTitle="Publikasikan Profil"
        onSubmit={handleConfirmPublish}
      />

      <Dialog
        open={isMakePrivateDialogOpen}
        onOpenChange={setIsMakePrivateDialogOpen}
      >
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-red-600 flex items-center gap-2">
              <EyeOff className="w-5 h-5" /> Jadikan Private?
            </DialogTitle>
          </DialogHeader>
          <div className="py-4 text-sm text-gray-600">
            Profil Anda akan disembunyikan dari daftar publik dan pencarian.
            Anda tetap dapat mengaksesnya secara pribadi. Lanjutkan?
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="ghost"
              onClick={() => setIsMakePrivateDialogOpen(false)}
            >
              Batal
            </Button>
            <Button
              onClick={handleConfirmMakePrivate}
              className="bg-slate-900 hover:bg-black text-white rounded-full"
            >
              Ya, Sembunyikan
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
