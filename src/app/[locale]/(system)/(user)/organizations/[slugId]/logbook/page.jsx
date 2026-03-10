"use client";

import React, { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";

// IMPORTS KOMPONEN
import MemberIndustry from "@/components/page/logbook/memberIndustry";
import MemberEducation from "@/components/page/logbook/memberEducation";
// Asumsi path komponen admin ada di sini
import AdminEducation from "@/components/page/logbook/adminEducation";
import AdminIndustry from "@/components/page/logbook/adminIndustry";

export default function DailyReportPage() {
  const params = useParams();
  const slugId = params?.slugId;
  const { t, locale } = useLang();
  const parts = slugId
    ? typeof slugId === "string"
      ? slugId.split("-")
      : []
    : [];
  const id = parts[parts.length - 1]; // Ambil bagian terakhir sebagai ID
  const orgIdFromUrl = id;

  const [config, setConfig] = useState({
    role: null,
    orgStatus: null,
    userId: null, // TAMBAHAN: State untuk menyimpan ID User
    loading: true,
  });

  useEffect(() => {
    const fetchUserContext = async () => {
      try {
        const sessionData = localStorage.getItem("session_user");
        if (!sessionData) throw new Error("No session");
        const session = JSON.parse(sessionData);

        // TAMBAHAN: Ambil ID dari session
        const currentUserId = session.id;

        const [resOrg, resRoles] = await Promise.all([
          fetch(`/${locale}/api/organization?id=${orgIdFromUrl}`),
          fetch(`/${locale}/api/roles`),
        ]);

        let orgDataJson = await resOrg.json();
        const rolesData = await resRoles.json();

        // Normalisasi orgDetail
        let orgDetail = orgDataJson.data || orgDataJson;
        if (Array.isArray(orgDetail)) {
          orgDetail =
            orgDetail.find((o) => String(o.id) === String(orgIdFromUrl)) || {};
        }

        // 1. Ambil Status & Normalisasi
        let rawStatus = "";
        const statusField = orgDetail.status || orgDetail.organization_status;

        if (Array.isArray(statusField) && statusField.length > 0) {
          rawStatus = statusField[0];
        } else if (typeof statusField === "string") {
          rawStatus = statusField;
        }
        const finalOrgStatus = rawStatus.trim().toLowerCase();

        // 2. Cari Role & Normalisasi
        const rolesList = Array.isArray(rolesData)
          ? rolesData
          : rolesData?.roles || rolesData?.data || [];

        const foundRoleObj = rolesList.find((r) => {
          const rUserId = r.userId || r.user_id;
          const rOrgId = r.organizationId || r.organization_id;
          return (
            String(rUserId) === String(currentUserId) && // Gunakan ID dari session
            String(rOrgId) === String(orgIdFromUrl)
          );
        });

        const finalRole = foundRoleObj?.role?.toLowerCase() || null;

        setConfig({
          role: finalRole,
          orgStatus: finalOrgStatus,
          userId: currentUserId, // Simpan ke state
          loading: false,
        });
      } catch (err) {
        console.error("Context Error:", err);
        setConfig({
          role: null,
          orgStatus: null,
          userId: null,
          loading: false,
        });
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

  if (!config.role) {
    return (
      <div className="p-20 text-center text-slate-500 border rounded-lg m-4">
        <h2 className="text-lg font-bold text-red-500">Akses Ditolak</h2>
        <p>Anda tidak terdaftar sebagai anggota di organisasi ini.</p>
      </div>
    );
  }

  const isMember = config.role === "member";
  const isEducation = ["pendidikan", "sekolah", "education"].includes(
    config.orgStatus,
  );
  const isIndustry = [
    "industry",
    "industri",
    "perusahaan",
    "perkantoran",
  ].includes(config.orgStatus);

  // KIRIM PROPS userId KE SEMUA KOMPONEN
  if (isEducation) {
    return isMember ? (
      <MemberEducation
        locale={locale}
        orgId={orgIdFromUrl}
        userId={config.userId}
      />
    ) : (
      <AdminEducation
        locale={locale}
        orgId={orgIdFromUrl}
        userId={config.userId}
        canDelete={true}
      />
    );
  } else if (isIndustry) {
    return isMember ? (
      <MemberIndustry
        locale={locale}
        orgId={orgIdFromUrl}
        userId={config.userId}
      />
    ) : (
      <AdminIndustry
        locale={locale}
        orgId={orgIdFromUrl}
        userId={config.userId}
        canDelete={true}
      />
    );
  }

  // Fallback
  return (
    <div className="p-10 text-center border-2 border-dashed border-orange-200 m-10 rounded-xl">
      <p className="font-bold text-slate-700">
        Status Organisasi Tidak Dikenali
      </p>
    </div>
  );
}
