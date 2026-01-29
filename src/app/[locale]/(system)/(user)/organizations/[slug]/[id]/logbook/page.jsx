"use client";

import React, { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";

// IMPORTS KOMPONEN
import MemberIndustry from "@/components/page/logbook/memberIndustry";
import MemberEducation from "@/components/page/logbook/memberEducation";
// Asumsi path komponen admin ada di sini (sesuaikan jika berbeda)
import AdminEducation from "@/components/page/logbook/adminEducation";
import AdminIndustry from "@/components/page/logbook/adminIndustry";

export default function DailyReportPage() {
  const { locale } = useLang();
  const params = useParams();
  const orgIdFromUrl = params.id;

  const [config, setConfig] = useState({
    role: null,
    orgStatus: null,
    loading: true,
  });

  useEffect(() => {
    const fetchUserContext = async () => {
      try {
        const sessionData = localStorage.getItem("session_user");
        if (!sessionData) throw new Error("No session");
        const session = JSON.parse(sessionData);

        const [resOrg, resRoles] = await Promise.all([
          fetch(`/${locale}/api/organization?id=${orgIdFromUrl}`),
          fetch(`/${locale}/api/roles`),
        ]);

        let orgDataJson = await resOrg.json();
        const rolesData = await resRoles.json();

        // Normalisasi orgDetail (menangani jika data dibungkus dalam properti .data)
        let orgDetail = orgDataJson.data || orgDataJson;

        if (Array.isArray(orgDetail)) {
          orgDetail =
            orgDetail.find((o) => String(o.id) === String(orgIdFromUrl)) || {};
        }

        // 1. Ambil Status & Normalisasi
        let rawStatus = "";
        const statusField = orgDetail.status || orgDetail.organization_status; // fallback jika nama field berbeda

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
          const userId = r.userId || r.user_id;
          const rOrgId = r.organizationId || r.organization_id;
          return (
            String(userId) === String(session.id) &&
            String(rOrgId) === String(orgIdFromUrl)
          );
        });

        const finalRole = foundRoleObj?.role?.toLowerCase() || null;

        // DEBUGGING: Cek di console browser Anda
        console.log("DEBUG LOGBOOK:", {
          roleFound: finalRole,
          statusFound: finalOrgStatus,
          fullOrgDetail: orgDetail,
        });

        setConfig({
          role: finalRole,
          orgStatus: finalOrgStatus,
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
        <Loader2 className="animate-spin text-orange-50 h-8 w-8" />
      </div>
    );
  }

  // --- LOGIKA FILTER TAMPILAN ---

  if (!config.role) {
    return (
      <div className="p-20 text-center text-slate-500 border rounded-lg m-4">
        <h2 className="text-lg font-bold text-red-500">Akses Ditolak</h2>
        <p>Role Anda tidak ditemukan ({config.role}).</p>
      </div>
    );
  }

  const isMember = config.role === "member";
  // Tambahkan kemungkinan kata lain jika ada di database
  const isEducation = ["pendidikan", "sekolah", "education"].includes(
    config.orgStatus,
  );
  const isIndustry = [
    "industry",
    "industri",
    "perusahaan",
    "perkantoran",
  ].includes(config.orgStatus);

  if (isEducation) {
    return isMember ? (
      <MemberEducation locale={locale} orgId={orgIdFromUrl} />
    ) : (
      <AdminEducation locale={locale} orgId={orgIdFromUrl} canDelete={true} />
    );
  }

  if (isIndustry) {
    return isMember ? (
      <MemberIndustry locale={locale} orgId={orgIdFromUrl} />
    ) : (
      <AdminIndustry locale={locale} orgId={orgIdFromUrl} canDelete={true} />
    );
  }

  // Fallback
  return (
    <div className="p-10 text-center border-2 border-dashed border-orange-200 m-10 rounded-xl">
      <p className="font-bold text-slate-700 text-lg">
        Halaman Tidak Ditemukan
      </p>
      <div className="text-sm text-slate-500 mt-4 space-y-1">
        <p>
          Role:{" "}
          <span className="font-mono bg-slate-100 px-2 rounded text-orange-600">
            {config.role}
          </span>
        </p>
        <p>
          Status Org:{" "}
          <span className="font-mono bg-slate-100 px-2 rounded text-orange-600">
            {config.orgStatus || "null"}
          </span>
        </p>
      </div>
      <p className="text-xs text-slate-400 mt-6 italic underline">
        Pastikan status di database adalah salah satu dari: industry, industri,
        perusahaan
      </p>
    </div>
  );
}
