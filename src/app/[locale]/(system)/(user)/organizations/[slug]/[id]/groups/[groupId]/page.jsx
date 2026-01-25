"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Loader2,
  Users,
  Calendar,
  ArrowLeft,
  User as UserIcon,
  ChevronRight,
  ClipboardList,
  Clock,
  AlertCircle,
  Share2,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function GroupDetailPage() {
  const params = useParams();
  const router = useRouter();

  const locale = params?.locale;
  const orgId = params?.id;
  const groupId = params?.groupId;

  const [group, setGroup] = useState(null);
  const [isJoined, setIsJoined] = useState(false);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulasi Data untuk Tasks & Logbook (Tetap sama)
  const [tasks] = useState([
    {
      id: 1,
      title: "Lengkapi Profil Anggota",
      status: "Selesai",
      deadline: "25 Jan 2026",
    },
    {
      id: 2,
      title: "Diskusi Mingguan Tahap 1",
      status: "Berjalan",
      deadline: "30 Jan 2026",
    },
  ]);

  const [logbooks] = useState([
    {
      id: 1,
      user: "Admin",
      activity: "Memperbarui deskripsi grup",
      time: "2 jam yang lalu",
    },
    {
      id: 2,
      user: "Siti",
      activity: "Bergabung ke dalam grup",
      time: "5 jam yang lalu",
    },
  ]);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const resGroups = await fetch(
          `/${locale}/api/groups?organizationId=${orgId}`,
        );
        const groupsData = await resGroups.json();
        const groupsArray = Array.isArray(groupsData) ? groupsData : [];
        const currentGroup = groupsArray.find(
          (g) => String(g.id) === String(groupId),
        );

        const resJoined = await fetch(
          `/${locale}/api/groups/joined?groupId=${groupId}`,
        );
        const joinedEntries = await resJoined.json();
        const joinedArray = Array.isArray(joinedEntries) ? joinedEntries : [];

        const resUsers = await fetch(`/${locale}/api/users`);
        const usersResponse = await resUsers.json();
        let allUsers = Array.isArray(usersResponse)
          ? usersResponse
          : usersResponse?.users || usersResponse?.data || [];

        const joinedUserIds = joinedArray.map((entry) => String(entry.userId));
        const groupMembers = allUsers.filter((user) =>
          joinedUserIds.includes(String(user.id)),
        );

        setGroup(currentGroup);
        setMembers(groupMembers);
        setIsJoined(joinedUserIds.includes("1"));
      } catch (err) {
        console.error("Error Fetching Data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (groupId && orgId && locale) fetchDetail();
  }, [groupId, orgId, locale]);

  if (loading)
    return (
      <div className="flex h-screen w-full items-center justify-center bg-white">
        <Loader2 className="h-10 w-10 animate-spin text-orange-600" />
      </div>
    );

  if (!group)
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4 text-slate-500">
        <AlertCircle className="h-12 w-12 text-slate-300" />
        <p className="font-medium text-lg">Grup tidak ditemukan</p>
        <Button
          variant="outline"
          onClick={() => router.back()}
          className="border-orange-200 text-orange-600"
        >
          Kembali
        </Button>
      </div>
    );

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Top Section: Title & Action Button */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 border border-gray-100 rounded-xl overflow-hidden bg-white p-0.5 flex items-center justify-center shadow-sm dark:bg-slate-950 dark:border-slate-800">
              <Image
                src={
                  group.profile_image || "/images/group-profiles/default.webp"
                }
                alt="Group Profile"
                width={64}
                height={64}
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                {group.title}
              </h1>
              <div className="flex items-center gap-4 mt-1 text-sm text-slate-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {group.created_at
                    ? new Date(group.created_at).getFullYear()
                    : "-"}
                </span>
                <span className="flex items-center gap-1.5">
                  <UserIcon className="h-4 w-4" /> {members.length} Anggota
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-lg border-slate-200"
            >
              <UserPlus className="h-4 w-4 text-slate-500" />
            </Button>
          </div>
        </div>

        {/* Tabs Section (Glints Style) */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="bg-transparent border-b border-slate-200 w-full justify-start rounded-none h-auto p-0 gap-8">
            {[
              { val: "overview", label: "Tentang" },
              { val: "members", label: "Anggota" },
              { val: "tasks", label: "Tugas" },
              { val: "logbook", label: "Logbook" },
            ].map((tab) => (
              <TabsTrigger
                key={tab.val}
                value={tab.val}
                className="data-[state=active]:bg-transparent data-[state=active]:text-orange-600 data-[state=active]:border-b-orange-600 data-[state=active]:shadow-none border-b-2 border-transparent rounded-none px-0 pb-3 pt-0 font-bold text-slate-400 text-[15px] transition-all"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="py-8 max-w-3xl">
            {/* CONTENT: TENTANG */}
            <TabsContent value="overview" className="outline-none">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                Deskripsi
              </h3>
              <p className="text-slate-600 leading-relaxed text-[16px]">
                {group.description}
              </p>
            </TabsContent>

            {/* CONTENT: MEMBERS */}
            <TabsContent value="members" className="outline-none">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {members.map((member) => (
                  <Link
                    key={member.id}
                    href={`/${locale}/members/${member.slug || member.id}`}
                    className="group flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white hover:border-orange-500 transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors">
                        <UserIcon className="h-5 w-5" />
                      </div>
                      <div className="truncate">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {member.name} {String(member.id) === "1" && "(Anda)"}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {member.email}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-orange-500" />
                  </Link>
                ))}
              </div>
            </TabsContent>

            {/* CONTENT: TASKS */}
            <TabsContent value="tasks" className="outline-none">
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 rounded-xl border border-slate-100 flex items-center justify-between bg-white"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-2 rounded-lg ${task.status === "Selesai" ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"}`}
                      >
                        <ClipboardList className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">
                          {task.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Batas: {task.deadline}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-bold px-3 py-1 rounded-full ${task.status === "Selesai" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}
                    >
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* CONTENT: LOGBOOK */}
            <TabsContent value="logbook" className="outline-none">
              <div className="space-y-6 border-l-2 border-slate-100 ml-2 pl-6">
                {logbooks.map((log) => (
                  <div key={log.id} className="relative">
                    <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-orange-600 border-2 border-white shadow-sm" />
                    <p className="text-sm text-slate-700">
                      <span className="font-bold text-slate-900">
                        {log.user}
                      </span>{" "}
                      {log.activity}
                    </p>
                    <p className="text-xs text-slate-400 mt-1 font-medium">
                      {log.time}
                    </p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
