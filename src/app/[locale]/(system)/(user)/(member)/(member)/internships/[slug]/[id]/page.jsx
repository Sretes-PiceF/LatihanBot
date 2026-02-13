"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

// Import Sub-komponen
import JobDetailView from "@/components/page/internships/JobDetailView";
import SelectionProcessView from "@/components/page/internships/SelectionProcessView";
import EvaluationView from "@/components/page/internships/EvaluationView";
import CompanyDetailView from "@/components/page/internships/CompanyDetailView";
import LogbookView from "@/components/page/internships/LogbookView";
import LoadingSkeleton from "@/components/page/internships/LoadingSkeleton";

export default function InternshipDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { locale } = useLang();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const targetId = parseInt(params.id);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const session = JSON.parse(
          localStorage.getItem("session_user") || "{}",
        );
        const [resRoles, resInterns, resOrgs] = await Promise.all([
          fetch(`/${locale}/api/roles?userId=${session.id}`),
          fetch(`/${locale}/api/interships`), // Mengikuti typo 'interships'
          fetch(`/${locale}/api/organization`),
        ]);

        const roles = await resRoles.json();
        const interns = await resInterns.json();
        const orgs = await resOrgs.json();

        const myRole = roles.find((r) => r.internship_id === targetId);
        const detail = interns.find((i) => i.id === targetId);
        const org = orgs.find((o) => o.id === detail?.organization_id);

        setData({
          role: myRole || { status: "pending" },
          internship: detail,
          organization: org,
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [targetId, locale]);

  if (loading) return <LoadingSkeleton />;
  if (!data?.internship)
    return <div className="p-20 text-center">Data tidak ditemukan</div>;

  const status = data.role.status?.toLowerCase();

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-slate-950 pb-20">
      {/* Navigation Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="gap-2"
          >
            <ChevronLeft className="w-4 h-4" /> Kembali
          </Button>
          <Badge variant="outline" className="uppercase text-[10px]">
            {data.role.role || "GUEST"}
          </Badge>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* Hero Section */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 overflow-hidden mb-8">
          <div className="h-24 bg-gradient-to-r from-orange-500/10 to-rose-500/10" />
          <div className="px-6 pb-8 -mt-8 flex flex-col md:flex-row gap-6 items-end">
            <Avatar className="h-24 w-24 rounded-2xl border-4 border-white shadow-md">
              <AvatarImage src={data.organization.logo} />
              <AvatarFallback>
                {data.organization.name?.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-extrabold">
                  {data.internship.title}
                </h1>
                <Badge
                  className={cn(
                    status === "active"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-blue-100 text-blue-700",
                  )}
                >
                  {status}
                </Badge>
              </div>
              <p className="text-[#F04E30] font-bold">
                {data.organization.name}
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Tabs */}
        <Tabs defaultValue="main" className="space-y-8">
          <TabsList className="bg-transparent border-b border-slate-200 w-full justify-start rounded-none h-auto p-0 gap-8">
            <TabsTrigger value="main" className="tab-trigger-custom">
              {status === "active" || status === "completed"
                ? "Progress"
                : "Detail"}
            </TabsTrigger>
            {(status === "active" || status === "completed") && (
              <TabsTrigger value="logbook" className="tab-trigger-custom">
                Logbook
              </TabsTrigger>
            )}
            <TabsTrigger value="company" className="tab-trigger-custom">
              Perusahaan
            </TabsTrigger>
          </TabsList>

          <TabsContent value="main">
            {status === "active" || status === "completed" ? (
              <EvaluationView data={data} />
            ) : status === "in_progress" ? (
              <SelectionProcessView role={data.role} />
            ) : (
              <JobDetailView internship={data.internship} />
            )}
          </TabsContent>

          <TabsContent value="logbook">
            <LogbookView />
          </TabsContent>
          <TabsContent value="company">
            <CompanyDetailView organization={data.organization} />
          </TabsContent>
        </Tabs>
      </div>

      <style jsx global>{`
        .tab-trigger-custom {
          @apply rounded-none border-b-2 border-transparent pb-4 font-bold text-slate-500 transition-all text-sm uppercase;
        }
        .tab-trigger-custom[data-state="active"] {
          @apply border-[#F04E30] text-[#F04E30] bg-transparent shadow-none;
        }
      `}</style>
    </div>
  );
}
