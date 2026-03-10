"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // Import Input
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Loader2,
  Calendar,
  User as UserIcon,
  ChevronRight,
  AlertCircle,
  UserPlus,
  Clock,
  Plus,
  Globe, // Import Globe icon
  Lock, // Import Lock icon
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLang } from "@/components/LanguageProvider";

export default function GroupDetailPage() {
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
  const groupId = params?.groupId;

  const [group, setGroup] = useState(null);
  const [isJoined, setIsJoined] = useState(false);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  // State baru untuk otorisasi dan loading update
  const [isOwnerOrAdmin, setIsOwnerOrAdmin] = useState(false);
  const [isUpdatingPublic, setIsUpdatingPublic] = useState(false);

  // State untuk Tugas (Tasks)
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Lengkapi Profil Anggota",
      completed: true, // Menggunakan boolean
      deadline: "25 Jan 2026",
    },
    {
      id: 2,
      title: "Diskusi Mingguan Tahap 1",
      completed: false,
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
    // Cek role dari localStorage
    const activeOrgData = localStorage.getItem("maganghub_active_org");
    if (activeOrgData) {
      try {
        const parsedData = JSON.parse(activeOrgData);
        const role = parsedData.role?.toLowerCase();
        if (role === "owner" || role === "admin") {
          setIsOwnerOrAdmin(true);
        }
      } catch (e) {
        console.error("Error parsing role", e);
      }
    }

    const fetchDetail = async () => {
      try {
        setLoading(true);
        // 1. Fetch Group Detail
        const resGroups = await fetch(
          `/${locale}/api/groups?organizationId=${orgId}`,
        );
        const groupsData = await resGroups.json();
        const groupsArray = Array.isArray(groupsData) ? groupsData : [];
        const currentGroup = groupsArray.find(
          (g) => String(g.id) === String(groupId),
        );

        // 2. Fetch Joined Members
        const resJoined = await fetch(
          `/${locale}/api/groups/joined?groupId=${groupId}`,
        );
        const joinedEntries = await resJoined.json();
        const joinedArray = Array.isArray(joinedEntries) ? joinedEntries : [];

        // 3. Fetch All Users
        const resUsers = await fetch(`/${locale}/api/users`);
        const usersResponse = await resUsers.json();
        let allUsers = Array.isArray(usersResponse)
          ? usersResponse
          : usersResponse?.users || usersResponse?.data || [];

        // 4. Match Users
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

  // Handler: Update status public grup
  const handleTogglePublic = async () => {
    setIsUpdatingPublic(true);
    try {
      const res = await fetch(`/${locale}/api/groups`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: groupId,
          isPublic: !group.isPublic,
        }),
      });

      if (!res.ok) throw new Error("Gagal memperbarui status grup");

      setGroup((prev) => ({ ...prev, isPublic: !prev.isPublic }));
    } catch (err) {
      alert(err.message);
    } finally {
      setIsUpdatingPublic(false);
    }
  };

  // Handler: Tambah Tugas Baru
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    const newTaskObj = {
      id: Date.now(), // ID unik sederhana
      title: newTask,
      completed: false,
      deadline: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    setTasks([newTaskObj, ...tasks]); // Tambahkan ke paling atas
    setNewTask("");
  };

  // Handler: Toggle Checkbox
  const toggleTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t,
      ),
    );
  };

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
        {/* Top Section */}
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
                {group.isPublic && (
                  <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-[12px] font-bold">
                    <Globe className="h-3 w-3" /> Publik
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Tombol Set Public (Hanya Owner/Admin) */}
            {isOwnerOrAdmin && (
              <Button
                variant={group.isPublic ? "outline" : "default"}
                className={
                  group.isPublic
                    ? "border-slate-200 text-slate-600"
                    : "bg-orange-600 hover:bg-orange-700 text-white"
                }
                onClick={handleTogglePublic}
                disabled={isUpdatingPublic}
              >
                {isUpdatingPublic ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : group.isPublic ? (
                  <Lock className="h-4 w-4 mr-2 text-slate-400" />
                ) : (
                  <Globe className="h-4 w-4 mr-2" />
                )}
                {group.isPublic ? "Set Private" : "Set Public"}
              </Button>
            )}

            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-lg border-slate-200"
            >
              <UserPlus className="h-4 w-4 text-slate-500" />
            </Button>
          </div>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="tasks" className="w-full">
          <TabsList className="bg-transparent border-b border-slate-200 w-full justify-start rounded-none h-auto p-0 gap-8 overflow-x-auto">
            {[
              { val: "logbook", label: "Aktivitas" },
              { val: "members", label: "Anggota" },
              { val: "tasks", label: "Tugas" },
              { val: "overview", label: "Tentang" },
            ].map((tab) => (
              <TabsTrigger
                key={tab.val}
                value={tab.val}
                className="data-[state=active]:bg-transparent data-[state=active]:text-orange-600 data-[state=active]:border-b-orange-600 data-[state=active]:shadow-none border-b-2 border-transparent rounded-none px-0 pb-3 pt-0 font-bold text-slate-400 text-[15px] transition-all whitespace-nowrap"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="py-8 max-w-7xl">
            {/* CONTENT: TENTANG */}
            <TabsContent value="overview" className="outline-none">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                Deskripsi
              </h3>
              <p className="text-slate-600 leading-relaxed text-[16px]">
                {group.description || "Tidak ada deskripsi."}
              </p>
            </TabsContent>

            {/* CONTENT: MEMBERS */}
            <TabsContent value="members" className="outline-none">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {members.map((member) => (
                  <Link
                    key={member.id}
                    href={`/${locale}/members/${member.slug || member.id}`}
                    className="group flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white hover:border-orange-500 hover:shadow-sm transition-all duration-200"
                    prefetch={false}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar className="h-10 w-10 border border-slate-100">
                        <AvatarImage
                          src={
                            member.image ||
                            member.profile_image ||
                            member.avatar
                          }
                          alt={member.name}
                          className="object-cover"
                        />
                        <AvatarFallback className="bg-orange-50 text-orange-600 font-bold text-sm">
                          {member.name
                            ? member.name.charAt(0).toUpperCase()
                            : "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="truncate">
                        <p className="text-sm font-bold text-slate-900 truncate group-hover:text-orange-600 transition-colors">
                          {member.name} {String(member.id) === "1" && "(Anda)"}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {member.username || member.email}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-orange-500 transition-colors" />
                  </Link>
                ))}
                {members.length === 0 && (
                  <div className="col-span-full py-10 text-center border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                    <p className="text-slate-500 text-sm">
                      Belum ada anggota di grup ini.
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* CONTENT: TASKS */}
            <TabsContent value="tasks" className="outline-none">
              <div className="max-w-7xl">
                {/* Input Area */}
                <form onSubmit={handleAddTask} className="flex gap-3 mb-6">
                  <Input
                    placeholder="Tambah tugas baru..."
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    className="h-11 border-slate-200 focus-visible:ring-orange-600"
                  />
                  <Button
                    type="submit"
                    className="h-11 w-11 shrink-0 bg-orange-600 hover:bg-orange-700 rounded-lg"
                    disabled={!newTask.trim()}
                  >
                    <Plus className="h-5 w-5" />
                  </Button>
                </form>

                {/* List Tasks */}
                <div className="space-y-2">
                  {tasks.length > 0 ? (
                    tasks.map((task) => (
                      <div
                        key={task.id}
                        className={`group flex items-start gap-3 p-3 rounded-lg border transition-all duration-200 ${
                          task.completed
                            ? "bg-slate-50 border-transparent"
                            : "bg-white border-slate-200 hover:border-orange-200 shadow-sm"
                        }`}
                      >
                        {/* Checkbox */}
                        <div className="pt-0.5">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                            className="w-5 h-5 accent-orange-600 cursor-pointer rounded border-slate-300 focus:ring-orange-500"
                          />
                        </div>

                        <div className="flex-1 flex items-center justify-between gap-4">
                          <p
                            className={`text-sm font-medium transition-colors break-all ${
                              task.completed
                                ? "text-slate-400 line-through decoration-slate-400"
                                : "text-slate-900"
                            }`}
                          >
                            {task.title}
                          </p>

                          {task.deadline && (
                            <p className="text-xs text-slate-400 whitespace-nowrap shrink-0">
                              {task.deadline}
                            </p>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-10 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                      <p className="text-slate-500 text-sm">
                        Belum ada tugas. Tambahkan tugas pertama Anda!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* CONTENT: LOGBOOK */}
            <TabsContent value="logbook" className="outline-none">
              <div className="flex flex-col border border-slate-100 rounded-xl overflow-hidden">
                {logbooks.length > 0 ? (
                  logbooks.map((log, index) => (
                    <div
                      key={log.id}
                      className={`flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors ${
                        index !== logbooks.length - 1
                          ? "border-b border-slate-50"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* Avatar Kecil untuk Log */}
                        <Avatar className="h-8 w-8 border border-slate-100">
                          <AvatarFallback className="bg-slate-50 text-slate-500 text-[10px] font-bold">
                            {log.user.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex flex-col">
                          <p className="text-sm text-slate-600">
                            <span className="font-semibold text-slate-900">
                              {log.user}
                            </span>{" "}
                            {log.activity}
                          </p>
                        </div>
                      </div>

                      {/* Waktu di kanan */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 whitespace-nowrap pl-4">
                        <Clock className="h-3 w-3" />
                        {log.time}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-10 bg-slate-50/50">
                    <p className="text-slate-500 text-sm">
                      Belum ada aktivitas tercatat.
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
