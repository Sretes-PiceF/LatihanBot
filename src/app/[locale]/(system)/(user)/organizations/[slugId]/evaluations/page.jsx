"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import { Loader2 } from "lucide-react";
import EvaluationEducationView from "@/components/page/evaluation/evaluationpendidikan";
import EvaluationIndustrialView from "@/components/page/evaluation/evaluationIndustry";

export default function EvaluationPage() {
  const params = useParams();
  const slugId = params?.slugId;
  const { t, locale } = useLang();
  const parts = slugId
    ? typeof slugId === "string"
      ? slugId.split("-")
      : []
    : [];
  const orgId = parts[parts.length - 1]; // Ambil bagian terakhir sebagai ID
  const slug = parts.slice(0, -1).join("-"); // Gabungkan sisanya sebagai slug

  const [orgData, setOrgData] = useState(null);
  const [dudiList, setDudiList] = useState([]);
  const [isPageLoading, setIsPageLoading] = useState(true);

  useEffect(() => {
    const initPage = async () => {
      if (!orgId) return;
      setIsPageLoading(true);

      try {
        // 1. Ambil data detail organisasi berdasarkan ID di params
        const resOrg = await fetch(`/${locale}/api/organization/${orgId}`);
        const dataOrg = await resOrg.json();
        const currentOrg = dataOrg.data || dataOrg;
        setOrgData(currentOrg);

        // 2. Cek status organisasi
        const status = String(currentOrg?.status || "").toLowerCase();

        // 3. Jika statusnya Pendidikan, baru ambil daftar Industri (DUDI)
        if (status === "pendidikan" || status === "sekolah") {
          const resDudi = await fetch(
            `/${locale}/api/organization?status=industry`,
          );
          const dataDudi = await resDudi.json();
          const list = Array.isArray(dataDudi) ? dataDudi : dataDudi.data || [];
          setDudiList(list);
        }
      } catch (error) {
        console.error("Gagal inisialisasi data:", error);
      } finally {
        setIsPageLoading(false);
      }
    };

    initPage();
  }, [orgId, locale]);

  if (isPageLoading) {
    return (
      <div className="h-[400px] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
      </div>
    );
  }

  if (!orgData) {
    return (
      <div className="h-[400px] flex items-center justify-center text-slate-500">
        Data organisasi tidak ditemukan.
      </div>
    );
  }

  // Tentukan mode berdasarkan status dari API detail organisasi
  const isEducationMode =
    orgData.status?.toLowerCase() === "pendidikan" ||
    orgData.status?.toLowerCase() === "sekolah";

  return (
    <div className="min-h-screen bg-slate-50/50">
      {isEducationMode ? (
        /* VERSI PENDIDIKAN: Hanya Read & Filter DUDI */
        <EvaluationEducationView dudiList={dudiList} locale={locale} />
      ) : (
        /* VERSI INDUSTRI: CRUD & Fitur Lengkap */
        <EvaluationIndustrialView orgId={orgId} locale={locale} />
      )}
    </div>
  );
}
