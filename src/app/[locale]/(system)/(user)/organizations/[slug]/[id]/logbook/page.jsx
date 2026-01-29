"use client";

import React, { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { Loader2 } from "lucide-react";
import MemberIndustry from "@/components/page/logbook/memberIndustry";
import MemberEducation from "@/components/page/logbook/memberEducation";
import { useParams } from "next/navigation";

export default function DailyReportPage() {
  const { locale } = useLang();
  const params = useParams();
  const orgIdFromUrl = params.id;

  const [config, setConfig] = useState({
    role: null,
    orgStatus: null, // Kita ganti orgType jadi orgStatus biar sesuai JSON
    loading: true,
  });

  useEffect(() => {
    const fetchUserContext = async () => {
      try {
        const sessionData = localStorage.getItem("session_user");
        if (!sessionData) throw new Error("No session");
        const session = JSON.parse(sessionData);

        // 1. Fetch
        const [resOrg, resRoles] = await Promise.all([
          // Pastikan endpoint ini mengembalikan JSON organization seperti yg kamu kirim
          fetch(`/${locale}/api/organization?id=${orgIdFromUrl}`),
          fetch(`/${locale}/api/roles`),
        ]);

        let orgDetail = await resOrg.json();
        const rolesData = await resRoles.json();

        // Handle jika API mengembalikan array (jika filter ?id belum jalan di backend)
        if (Array.isArray(orgDetail)) {
          const found = orgDetail.find(
            (o) => String(o.id) === String(orgIdFromUrl),
          );
          orgDetail = found || {};
        }

        // 2. AMBIL STATUS DARI ARRAY JSON
        // JSON: "status": ["Pendidikan"]
        let rawStatus = "";
        if (Array.isArray(orgDetail.status) && orgDetail.status.length > 0) {
          rawStatus = orgDetail.status[0]; // Ambil "Pendidikan"
        } else if (typeof orgDetail.status === "string") {
          rawStatus = orgDetail.status;
        }

        // Ubah jadi lowercase: "pendidikan"
        const finalOrgStatus = rawStatus.toLowerCase();

        // 3. Cari Role User
        const rolesList = Array.isArray(rolesData)
          ? rolesData
          : rolesData?.roles || [];

        const userRole = rolesList.find((r) => {
          // Handle variasi penulisan key (camelCase atau snake_case)
          const userId = r.userId || r.user_id;
          const orgId = r.organizationId || r.organization_id;

          return (
            String(userId) === String(session.id) &&
            String(orgId) === String(orgIdFromUrl)
          );
        });

        // Debugging (Cek di Console Browser)
        console.log("DEBUG LOGBOOK:");
        console.log("- Org Status Raw:", orgDetail.status);
        console.log("- Org Status Final:", finalOrgStatus);
        console.log("- User Role:", userRole?.role);

        setConfig({
          role: userRole?.role || null, // e.g., "member", "admin"
          orgStatus: finalOrgStatus, // e.g., "pendidikan", "industri"
          loading: false,
        });
      } catch (err) {
        console.error("Context Error:", err);
        setConfig({ role: null, orgStatus: null, loading: false });
      }
    };

    if (orgIdFromUrl) fetchUserContext();
  }, [locale, orgIdFromUrl]);

  if (config.loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <Loader2 className="animate-spin text-orange-500 h-8 w-8" />
      </div>
    );
  }

  // --- LOGIKA FILTER TAMPILAN ---

  // 1. Cek Role dulu
  if (!config.role) {
    return (
      <div className="p-20 text-center text-slate-500 border rounded-lg m-4">
        <h2 className="text-lg font-bold text-red-500">Akses Ditolak</h2>
        <p>Anda tidak terdaftar sebagai anggota di organisasi ini.</p>
      </div>
    );
  }

  // 2. Logika Pendidikan
  // (Cek apakah string mengandung kata 'pendidikan' atau 'sekolah')
  if (
    config.role === "member" &&
    (config.orgStatus === "pendidikan" || config.orgStatus === "sekolah")
  ) {
    return <MemberEducation locale={locale} orgId={orgIdFromUrl} />;
  }

  // 3. Logika Industri
  // (Asumsi jika bukan pendidikan, maka industri, atau cek eksplisit)
  if (
    config.role === "member" &&
    (config.orgStatus === "industri" || config.orgStatus === "perusahaan")
  ) {
    return <MemberIndustry locale={locale} orgId={orgIdFromUrl} />;
  }

  // 4. Admin / Owner (Bisa akses versi Industri + fitur delete)
  if (config.role === "admin" || config.role === "owner") {
    return (
      <MemberIndustry locale={locale} orgId={orgIdFromUrl} canDelete={true} />
    );
  }

  // Fallback jika status organisasi tidak dikenali
  return (
    <div className="p-10 text-center border-2 border-dashed border-orange-200 m-10 rounded-xl">
      <p className="font-bold text-slate-700">
        Status Organisasi Tidak Dikenali
      </p>
      <p className="text-sm text-slate-500 mt-2">
        Role Anda: <b>{config.role}</b> <br />
        Status Org: <b>{config.orgStatus || "Kosong"}</b>
      </p>
    </div>
  );
}
