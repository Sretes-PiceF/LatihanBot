"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useParams } from "next/navigation";
import { DragDropContext } from "@hello-pangea/dnd";
import { format } from "date-fns";
import {
  LayoutGrid,
  List,
  Plus,
  Search,
  Archive,
  MoreHorizontal,
  Settings,
  Image as ImageIcon,
  Type,
  Pencil,
  Trash2,
  Link as LinkIcon,
  LogOut,
  User, // Icon user untuk fallback avatar
  Save, // Icon save
  Loader2,
  MoreVertical, // Icon loading
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// UI & Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// Kita gunakan Textarea standar dengan class shadcn agar tidak perlu import file baru jika belum ada
// Jika sudah ada components/ui/textarea, bisa diimport.
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLang } from "@/components/LanguageProvider";

// Import komponen Dialog shadcn
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter, // Tambahan footer
} from "@/components/ui/dialog";

// Import File komponen yang dipisah
import { KanbanColumn } from "@/components/page/tasks/kanbancolumn";
import { TaskDetailDialog } from "@/components/page/tasks/tasksDetail";
import { AddTaskDialog } from "@/components/page/tasks/addTaskDialog";
import { ArchiveDialog } from "@/components/page/tasks/archieveDialog";
import { Label } from "@/components/ui/label"; // Optional, pakai div biasa gapapa

const STATIC_COLUMNS = [
  { id: "backlog", title: "Backlog", color: "border-t-slate-300" },
  { id: "todo", title: "To Do", color: "border-t-slate-400" },
  { id: "doing", title: "Doing", color: "border-t-blue-500" },
  { id: "in_review", title: "In Review", color: "border-t-purple-500" },
  { id: "done", title: "Done", color: "border-t-green-500" },
];

const getStatusColor = (status) => {
  const s = status ? status.toLowerCase() : "backlog";
  switch (s) {
    case "completed":
    case "done":
      return "bg-green-100 text-green-700 border-green-200";
    case "in_review":
      return "bg-purple-100 text-purple-700 border-purple-200";
    case "doing":
    case "ongoing":
      return "bg-blue-100 text-blue-700 border-blue-200";
    case "backlog":
      return "bg-slate-100 text-slate-700 border-slate-200";
    default:
      return "bg-orange-100 text-orange-700 border-orange-200";
  }
};

export default function TasksPage() {
  const params = useParams();
  const taskSlugId = params?.tasksSlugId;
  const { t, locale } = useLang();
  const parts = taskSlugId
    ? typeof taskSlugId === "string"
      ? taskSlugId.split("-")
      : []
    : [];
  const projectId = parts[parts.length - 1]; // Ambil bagian terakhir sebagai ID
  const tasksSlug = parts.slice(0, -1).join("-"); // Gabungkan sisanya sebagai slug

  const [view, setView] = useState("board");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);

  const [projectBg, setProjectBg] = useState(null);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [projectName, setProjectName] = useState("Loading Project...");

  // --- STATE BARU: PROJECT INFO DIALOG ---
  const [isProjectInfoOpen, setIsProjectInfoOpen] = useState(false);
  const [projectDetail, setProjectDetail] = useState({
    name: "",
    desc: "",
    bg_image: "",
  });
  const [ownerDetail, setOwnerDetail] = useState(null);
  const [currentUserRole, setCurrentUserRole] = useState("member"); // default member
  const [isUpdatingProject, setIsUpdatingProject] = useState(false);

  // State untuk Share Dialog
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [shareInput, setShareInput] = useState("");
  const [shareRole, setShareRole] = useState("member");

  // State untuk List Member Project
  const [projectMembers, setProjectMembers] = useState([]);
  const [isMembersLoading, setIsMembersLoading] = useState(false);

  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const session = localStorage.getItem("session_user");
    if (session) {
      try {
        setUserId(JSON.parse(session).id);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // --- FETCH PROJECT DETAILS & OWNER ---
  useEffect(() => {
    if (!projectId) return;

    const fetchProjectDetails = async () => {
      try {
        const response = await fetch(`/${locale}/api/project?id=${projectId}`);
        if (!response.ok) {
          setProjectName("Project Not Found");
          return;
        }

        const json = await response.json();
        const projectData = json.data ? json.data : json;
        const project = Array.isArray(projectData)
          ? projectData[0]
          : projectData;

        if (project) {
          setProjectName(project.nama_project || "Untitled Project");
          if (project.bg_image) {
            setProjectBg(project.bg_image);
          }

          // Simpan data lengkap ke state projectDetail untuk dialog info
          setProjectDetail({
            name: project.nama_project || "",
            desc: project.desc || "", // Pastikan field deskripsi sesuai API (misal: description atau desc)
            bg_image: project.bg_image || "",
          });

          // Fetch Owner/Admin Data (created_by)
          if (project.created_by) {
            try {
              const resOwner = await fetch(
                `/${locale}/api/users/${project.created_by}`,
              );
              if (resOwner.ok) {
                const ownerJson = await resOwner.json();
                setOwnerDetail(ownerJson.data || ownerJson);
              }
            } catch (err) {
              console.error("Gagal fetch owner", err);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching project details:", error);
        setProjectName("Error Loading Project");
      }
    };

    fetchProjectDetails();
  }, [projectId, locale]);

  // --- FETCH PROJECT MEMBERS & DETERMINE CURRENT ROLE ---
  const fetchProjectMembers = useCallback(async () => {
    if (!projectId) return;
    setIsMembersLoading(true);

    try {
      const res = await fetch(`/${locale}/api/project/${projectId}`);

      if (res.status === 404) {
        setProjectMembers([]);
        setIsMembersLoading(false);
        return;
      }

      if (!res.ok) {
        throw new Error(`Gagal memuat API: Status ${res.status}`);
      }

      const json = await res.json();
      const projectData = json.data || {};
      const membersRaw = projectData.members || [];

      if (membersRaw.length > 0) {
        const userIds = [
          ...new Set(membersRaw.map((m) => m.userId).filter(Boolean)),
        ];

        const userPromises = userIds.map((id) =>
          fetch(`/${locale}/api/users/${id}`)
            .then(async (r) => {
              if (!r.ok) return null;
              const u = await r.json();
              return u.data || u;
            })
            .catch(() => null),
        );

        const usersData = await Promise.all(userPromises);
        const userMap = {};
        usersData.forEach((user) => {
          if (user && user.id) {
            userMap[user.id] = user;
          }
        });

        const enrichedMembers = membersRaw.map((m) => ({
          ...m,
          user: userMap[m.userId] || {
            name: "Unknown User",
            email: "",
            avatar: null,
          },
        }));

        setProjectMembers(enrichedMembers);

        // --- CEK ROLE CURRENT USER ---
        if (userId) {
          const myMemberData = enrichedMembers.find(
            (m) => String(m.userId) === String(userId),
          );
          if (myMemberData) {
            setCurrentUserRole(myMemberData.role?.toLowerCase() || "member");
          } else {
            // Jika user tidak ditemukan di list member (misal super admin atau error), set default
            setCurrentUserRole("viewer");
          }
        }
      } else {
        setProjectMembers([]);
      }
    } catch (error) {
      console.error("Error fetching project members:", error);
      setProjectMembers([]);
    } finally {
      setIsMembersLoading(false);
    }
  }, [projectId, userId, locale]);

  // Fetch Member setiap kali dialog share dibuka atau saat pertama load untuk tentukan role
  useEffect(() => {
    fetchProjectMembers();
  }, [fetchProjectMembers]);

  // --- FETCH TASKS ---
  const fetchTasks = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      let url = `/${locale}/api/tasks?projectId=${projectId}`;
      const res = await fetch(url);
      const data = await res.json();
      const rawTasks = Array.isArray(data) ? data : data.data || [];

      const userIdsToFetch = [
        ...new Set(rawTasks.map((t) => t.done_by).filter((id) => id)),
      ];

      const userPromises = userIdsToFetch.map((id) =>
        fetch(`/${locale}/api/users/${id}`).then(async (r) => {
          if (!r.ok) return null;
          const json = await r.json();
          return json.data || json;
        }),
      );

      const usersData = await Promise.all(userPromises);
      const userMap = {};
      usersData.forEach((user) => {
        if (user && user.id) {
          userMap[user.id] = user;
        }
      });

      const enrichedTasks = rawTasks.map((t, i) => ({
        ...t,
        id: String(t.id || i),
        status: t.status || "todo",
        priority: t.priority || "Medium",
        dueDate: t.dueDate || new Date().toISOString(),
        assignee: userMap[t.done_by] || { name: "Unassigned", avatar: null },
      }));

      setTasks(enrichedTasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  }, [projectId, locale]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleQuickAddTask = async (name, statusId) => {
    if (!userId || !projectId) return;
    const newTask = {
      name,
      status: statusId,
      projectId: Number(projectId),
      done_by: userId,
      priority: "Medium",
      dueDate: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      createdBy: userId,
      isDone: statusId === "done",
    };

    try {
      const res = await fetch(`/${locale}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });
      if (res.ok) fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return;

    const updatedTasks = Array.from(tasks);
    const taskIndex = updatedTasks.findIndex((t) => t.id === draggableId);
    updatedTasks[taskIndex].status = destination.droppableId;
    setTasks(updatedTasks);

    try {
      await fetch(`/${locale}/api/tasks/${draggableId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: destination.droppableId }),
      });
    } catch (e) {
      console.error("Gagal update status via drag", e);
    }
  };

  const handleRestoreTask = (taskId) => {
    const updatedTasks = tasks.map((t) =>
      t.id === taskId ? { ...t, status: "todo" } : t,
    );
    setTasks(updatedTasks);
  };

  const openDetails = (task) => {
    setSelectedTask(task);
    setIsDialogOpen(true);
  };

  const handleEditAttachment = (index) => {
    console.log("Edit index", index);
  };

  const handleRemoveAttachment = (index) => {
    console.log("Remove index", index);
  };

  const filteredTasks = useMemo(
    () =>
      tasks.filter(
        (t) =>
          t.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
          t.status !== "archived",
      ),
    [tasks, searchTerm],
  );

  const archivedTasksData = useMemo(
    () => tasks.filter((t) => t.status === "archived"),
    [tasks],
  );

  // --- HANDLER UPDATE PROJECT (Untuk Dialog Tentang Proyek) ---
  const handleUpdateProjectInfo = async () => {
    if (!projectId) return;
    setIsUpdatingProject(true);
    try {
      // Sesuaikan endpoint update project kamu
      const res = await fetch(`/${locale}/api/project?id=${projectId}`, {
        method: "PUT", // atau PATCH tergantung API
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama_project: projectDetail.name,
          desc: projectDetail.desc,
          // bg_image tidak diupdate di sini, biasanya butuh upload file terpisah
        }),
      });

      if (res.ok) {
        setProjectName(projectDetail.name); // Update nama di navbar
        setIsProjectInfoOpen(false);
      } else {
        alert("Gagal mengupdate proyek");
      }
    } catch (e) {
      console.error("Error updating project:", e);
    } finally {
      setIsUpdatingProject(false);
    }
  };

  // Cek apakah user boleh edit (Admin atau Owner)
  const canEditProject =
    currentUserRole === "admin" || currentUserRole === "owner";

  return (
    <div className="h-screen flex flex-col bg-slate-50 text-slate-900 font-sans overflow-hidden dark:bg-zinc-900 dark:text-white">
      <div className="flex-none border-b border-slate-200 bg-white/95 backdrop-blur-sm z-20 w-full shadow-sm dark:border-slate-800">
        <div className="w-full px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div>
              <h1 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                {projectName}
              </h1>
            </div>
            <div className="w-[52px] shrink-0">
              <Select value={view} onValueChange={setView}>
                <SelectTrigger className="h-9 w-[52px] border-slate-200 bg-white px-2 justify-center shadow-none focus:ring-1 focus:ring-orange-500">
                  {view === "board" ? (
                    <LayoutGrid className="text-orange-500 h-4 w-4" />
                  ) : (
                    <List className="text-orange-500 h-4 w-4" />
                  )}
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="board">Board</SelectItem>
                  <SelectItem value="list">List</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="relative flex-1 max-w-[300px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Cari tugas..."
                className="pl-9 h-9 border-slate-200 bg-white focus-visible:ring-1 focus-visible:ring-orange-500 text-sm shadow-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold h-9 px-4 text-xs shadow-sm transition-all"
              onClick={() => setIsShareOpen(true)}
            >
              <Plus className="mr-2 h-4 w-4" /> Share
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-9 w-9 border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shadow-none"
                >
                  <MoreHorizontal size={18} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem
                  onClick={() => setIsArchiveOpen(true)}
                  className="cursor-pointer"
                >
                  <Archive className="mr-2 h-4 w-4" />
                  <span>Lihat Arsip</span>
                  {archivedTasksData.length > 0 && (
                    <span className="ml-auto bg-orange-100 text-orange-600 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                      {archivedTasksData.length}
                    </span>
                  )}
                </DropdownMenuItem>
                {/* MENU TENTANG PROYEK */}
                <DropdownMenuItem
                  className="cursor-pointer"
                  onClick={() => setIsProjectInfoOpen(true)}
                >
                  <Type className="mr-2 h-4 w-4" />
                  <span>Tentang Proyek</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Keluar Proyek</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      <div
        className="flex-1 w-full relative overflow-hidden transition-all duration-500 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundColor: projectBg ? "transparent" : "#F1F2F4",
          backgroundImage: projectBg ? `url('${projectBg}')` : "none",
        }}
      >
        <div
          className={`absolute inset-0 w-full h-full ${view === "board" ? "overflow-x-auto overflow-y-hidden" : "overflow-y-auto overflow-x-hidden"}`}
        >
          {loading ? (
            <div className="h-full flex items-center justify-center">
              <div className="bg-white/80 p-4 rounded-full shadow-lg backdrop-blur-sm">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
              </div>
            </div>
          ) : (
            <div className="h-full animate-in fade-in duration-500">
              {view === "board" ? (
                <DragDropContext onDragEnd={onDragEnd}>
                  <div className="flex h-full items-start p-4 md:p-6 gap-6 min-w-full w-max">
                    {STATIC_COLUMNS.map((col) => (
                      <KanbanColumn
                        key={col.id}
                        title={col.title}
                        status={col.id}
                        tasks={filteredTasks}
                        color={col.color}
                        onCardClick={openDetails}
                        onQuickAdd={handleQuickAddTask}
                      />
                    ))}
                  </div>
                </DragDropContext>
              ) : (
                <div className="p-4 md:p-6 w-full">
                  <div className="bg-white/95 border border-slate-200 rounded-none shadow-sm overflow-hidden mb-20 backdrop-blur-sm w-full">
                    <div className=" border border-slate-200 overflow-hidden">
                      <Table>
                        <TableHeader className="bg-slate-50">
                          <TableRow>
                            {/* Atur lebar kolom agar stabil */}
                            <TableHead className="w-[200px] font-semibold text-slate-700">
                              Nama Tugas
                            </TableHead>
                            <TableHead className="w-[250px] font-semibold text-slate-700">
                              Anggota
                            </TableHead>
                            <TableHead className="w-[120px] font-semibold text-slate-700">
                              Status
                            </TableHead>
                            <TableHead className="w-[120px] font-semibold text-slate-700">
                              Deadline
                            </TableHead>
                            <TableHead className="w-[200px] font-semibold text-slate-700">
                              Deskripsi
                            </TableHead>
                            <TableHead className="w-[50px] text-right">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 hover:bg-orange-100 text-orange-600"
                                onClick={() => setIsAddCardOpen(true)}
                              >
                                <Plus className="h-5 w-5" />
                              </Button>
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody className="bg-white">
                          {filteredTasks.length > 0 ? (
                            filteredTasks.map((task, index) => {
                              // Normalisasi data anggota (ubah jadi array jika object tunggal)
                              const members = Array.isArray(task.assignees)
                                ? task.assignees
                                : [task.assignee].filter(Boolean); // Filter null/undefined

                              // Gabungkan nama untuk ditampilkan di teks
                              const memberNames = members
                                .map((m) => m.name)
                                .join(", ");

                              return (
                                <TableRow
                                  key={task.id}
                                  className="cursor-pointer hover:bg-slate-50/80 transition-colors group border-b border-slate-100 last:border-0"
                                  onClick={() => openDetails(task)}
                                >
                                  {/* 1. Nama Tugas (Truncated) */}
                                  <TableCell className="py-3">
                                    <div
                                      className="font-medium text-slate-900 truncate max-w-[180px]"
                                      title={task.name} // Tooltip saat hover
                                    >
                                      {task.name}
                                    </div>
                                  </TableCell>

                                  {/* 2. Anggota (Sejajar Avatar & Nama) */}
                                  <TableCell className="py-3">
                                    <div className="flex items-center gap-3 max-w-[230px]">
                                      {/* Avatar Stack */}
                                      <div className="flex -space-x-2 shrink-0">
                                        {members.slice(0, 3).map(
                                          (
                                            member,
                                            i, // Batasi max 3 avatar biar rapi
                                          ) => (
                                            <Avatar
                                              key={i}
                                              className="h-7 w-7 border-2 border-white ring-1 ring-slate-100"
                                            >
                                              <AvatarImage
                                                src={member.avatar}
                                                className="object-cover"
                                              />
                                              <AvatarFallback className="bg-orange-100 text-orange-600 font-bold text-[9px]">
                                                {member.name
                                                  ?.substring(0, 2)
                                                  .toUpperCase() || "??"}
                                              </AvatarFallback>
                                            </Avatar>
                                          ),
                                        )}
                                        {members.length > 3 && (
                                          <div className="h-7 w-7 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[9px] font-bold text-slate-500">
                                            +{members.length - 3}
                                          </div>
                                        )}
                                      </div>

                                      {/* Nama Anggota (Truncated) */}
                                      <span
                                        className="text-xs text-slate-600 truncate flex-1"
                                        title={memberNames}
                                      >
                                        {memberNames || "Unassigned"}
                                      </span>
                                    </div>
                                  </TableCell>

                                  {/* 3. Status */}
                                  <TableCell className="py-3">
                                    <Badge
                                      variant="outline"
                                      className={`whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-semibold ${getStatusColor(task.status)}`}
                                    >
                                      {task.status.replace("_", " ")}
                                    </Badge>
                                  </TableCell>

                                  {/* 4. Deadline */}
                                  <TableCell className="py-3">
                                    <span className="text-xs text-slate-500 whitespace-nowrap font-medium">
                                      {task.dueDate
                                        ? format(
                                            new Date(task.dueDate),
                                            "dd MMM yyyy",
                                          )
                                        : "-"}
                                    </span>
                                  </TableCell>

                                  {/* 5. Deskripsi (Truncated) */}
                                  <TableCell className="py-3">
                                    <div
                                      className="text-xs text-slate-500 truncate max-w-[180px]"
                                      title={task.description}
                                    >
                                      {task.description || (
                                        <span className="text-slate-300 italic">
                                          No description
                                        </span>
                                      )}
                                    </div>
                                  </TableCell>

                                  {/* Actions */}
                                  <TableCell className="py-3 text-right">
                                    <DropdownMenu>
                                      <DropdownMenuTrigger asChild>
                                        <button className="h-8 w-8 flex items-center justify-center rounded-md text-slate-400  hover:text-slate-700 hover:bg-slate-100 transition-all focus:outline-none">
                                          <MoreVertical size={16} />
                                        </button>
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent
                                        align="end"
                                        className="w-32"
                                      >
                                        <DropdownMenuItem
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleEditAttachment(index);
                                          }}
                                          className="text-xs cursor-pointer"
                                        >
                                          <Pencil className="mr-2 h-3 w-3" />{" "}
                                          Edit
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleRemoveAttachment(index);
                                          }}
                                          className="text-xs text-red-600 cursor-pointer focus:text-red-600"
                                        >
                                          <Trash2 className="mr-2 h-3 w-3" />{" "}
                                          Archive
                                        </DropdownMenuItem>
                                      </DropdownMenuContent>
                                    </DropdownMenu>
                                  </TableCell>
                                </TableRow>
                              );
                            })
                          ) : (
                            <TableRow>
                              <TableCell
                                colSpan={6}
                                className="text-center py-12 text-slate-400 bg-slate-50/30"
                              >
                                <div className="flex flex-col items-center justify-center gap-2">
                                  <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
                                    <List className="h-5 w-5 text-slate-400" />
                                  </div>
                                  <p className="text-sm">
                                    Tidak ada tugas aktif di project ini.
                                  </p>
                                </div>
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <AddTaskDialog
        open={isAddCardOpen}
        onOpenChange={setIsAddCardOpen}
        columns={STATIC_COLUMNS}
        projectId={projectId}
        userId={userId}
        onSuccess={fetchTasks}
      />

      <TaskDetailDialog
        task={selectedTask}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onUpdate={fetchTasks}
        projectId={projectId}
        tasksSlug={tasksSlug}
      />

      <ArchiveDialog
        open={isArchiveOpen}
        onOpenChange={setIsArchiveOpen}
        tasks={tasks}
        onRestore={handleRestoreTask}
      />

      {/* --- DIALOG TENTANG PROYEK (INFO) --- */}
      {/* --- DIALOG TENTANG PROYEK (INFO) --- */}
      <Dialog open={isProjectInfoOpen} onOpenChange={setIsProjectInfoOpen}>
        <DialogContent className="sm:max-w-md bg-white p-0 gap-0 overflow-hidden border-slate-100 shadow-xl">
          {/* 1. Banner Image (Bersih, tanpa avatar menimpa) */}
          <div
            className="h-32 w-full bg-slate-200 bg-cover bg-center relative"
            style={{
              backgroundImage: projectDetail.bg_image
                ? `url('${projectDetail.bg_image}')`
                : "none",
            }}
          >
            <div className="absolute inset-0 bg-black/10"></div>
          </div>

          <div className="p-6">
            <DialogHeader className="mb-5">
              <DialogTitle className="text-xl font-bold text-slate-800">
                Tentang Proyek
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-5">
              {/* 2. Nama Proyek */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Nama Proyek
                </label>
                <Input
                  value={projectDetail.name}
                  onChange={(e) =>
                    setProjectDetail({ ...projectDetail, name: e.target.value })
                  }
                  readOnly={!canEditProject}
                  placeholder="Masukkan nama proyek"
                  className={`bg-white border-slate-200 focus-visible:ring-orange-500 font-medium ${
                    !canEditProject
                      ? "cursor-not-allowed bg-slate-50 text-slate-500"
                      : ""
                  }`}
                />
              </div>

              {/* 3. Deskripsi */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Deskripsi
                </label>
                <textarea
                  value={projectDetail.desc}
                  onChange={(e) =>
                    setProjectDetail({ ...projectDetail, desc: e.target.value })
                  }
                  readOnly={!canEditProject}
                  rows={3}
                  className={`flex w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                    !canEditProject
                      ? "cursor-not-allowed bg-slate-50 text-slate-500"
                      : ""
                  }`}
                  placeholder="Tambahkan deskripsi singkat mengenai proyek ini..."
                />
              </div>

              {/* 4. Project Owner (Dibuat sebagai Card Informasi) */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Dibuat Oleh
                </label>
                <div className="flex items-center p-3 border border-slate-100 rounded-lg bg-slate-50/50 gap-3">
                  <Avatar className="h-10 w-10 border border-white shadow-sm mr-3">
                    <AvatarImage
                      src={ownerDetail?.avatar}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-orange-100 text-orange-600 font-bold">
                      {ownerDetail?.name?.substring(0, 2).toUpperCase() || (
                        <User size={18} />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-800 leading-tight">
                      {ownerDetail?.name || "Memuat..."}
                    </span>
                    <span className="text-xs text-slate-500">
                      @{ownerDetail?.username || "unknown"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            {canEditProject ? (
              <DialogFooter className="mt-8 pt-4 border-t border-slate-100">
                <Button
                  onClick={handleUpdateProjectInfo}
                  disabled={isUpdatingProject}
                  className="bg-orange-500 hover:bg-orange-600 text-white w-full sm:w-auto font-semibold shadow-sm"
                >
                  {isUpdatingProject ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                      Menyimpan...
                    </>
                  ) : (
                    <>Simpan Perubahan</>
                  )}
                </Button>
              </DialogFooter>
            ) : (
              <></>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* --- SHARE DIALOG --- */}
      <Dialog open={isShareOpen} onOpenChange={setIsShareOpen}>
        <DialogContent className="sm:max-w-md bg-white">
          <DialogHeader>
            <DialogTitle className="text-slate-800">Share Project</DialogTitle>
          </DialogHeader>

          {/* Input & Form Share */}
          <div className="flex items-center gap-2 mt-2">
            <Input
              placeholder="Masukkan email atau nama..."
              value={shareInput}
              onChange={(e) => setShareInput(e.target.value)}
              className="flex-1 h-9 focus-visible:ring-1 focus-visible:ring-orange-500 shadow-none text-sm"
            />
            <Select
              value={shareRole}
              onValueChange={setShareRole}
              disabled={!canEditProject}
            >
              <SelectTrigger className="w-[100px] h-9 focus:ring-1 focus:ring-orange-500 shadow-none text-sm">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="member">Member</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
            <Button className="h-9 bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 shadow-sm text-sm">
              Share
            </Button>
          </div>

          {/* Share with link */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <div className="flex justify-between items-center mb-1">
              <h4 className="text-sm font-semibold text-slate-800">
                Share with link
              </h4>
              <Button
                variant="outline"
                size="sm"
                className="h-8 border-slate-200 text-slate-600 hover:bg-slate-50 shadow-none"
              >
                <LinkIcon className="h-4 w-4 mr-2" />
                Copy Link
              </Button>
            </div>
            <p className="text-xs text-slate-500">
              Anyone with the link can view
            </p>
          </div>

          {/* Members List */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <h4 className="text-sm font-semibold text-slate-800 mb-3">
              Members
            </h4>
            <div className="space-y-4 max-h-[200px] overflow-y-auto pr-2">
              {isMembersLoading ? (
                <p className="text-sm text-center py-4 text-slate-500">
                  Memuat anggota...
                </p>
              ) : projectMembers.length > 0 ? (
                projectMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={member.user?.avatar} />
                        <AvatarFallback className="bg-orange-100 text-orange-600 text-xs font-bold">
                          {member.user?.name?.substring(0, 2).toUpperCase() ||
                            "??"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-slate-800 leading-none mb-1">
                          {member.user?.name || "Unknown User"}{" "}
                          {member.userId === userId && "(Me)"}
                        </p>
                        <p className="text-xs text-slate-500 leading-none">
                          {member.user?.email || "No email"}
                        </p>
                      </div>
                    </div>

                    {/* Tampilkan statis bila owner */}
                    {member.role?.toLowerCase() === "owner" ? (
                      <span className="text-xs font-medium text-slate-500 mr-2 capitalize">
                        {member.role}
                      </span>
                    ) : (
                      /* Bungkus dengan Tooltip untuk member non-admin */
                      <TooltipProvider>
                        <Tooltip delayDuration={200}>
                          <TooltipTrigger asChild>
                            <div>
                              <Select
                                defaultValue={
                                  member.role?.toLowerCase() || "member"
                                }
                                disabled={!canEditProject} // Terkunci jika user bukan Admin/Owner
                              >
                                <SelectTrigger
                                  className={`w-[90px] h-7 text-xs border-transparent shadow-none focus:ring-0 px-1 bg-transparent
                  ${!canEditProject ? "cursor-not-allowed text-slate-400" : "hover:bg-slate-50 hover:border-slate-200"}`}
                                >
                                  <SelectValue
                                    placeholder="Role"
                                    className="capitalize"
                                  />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="member">Member</SelectItem>
                                  <SelectItem value="admin">Admin</SelectItem>
                                  <DropdownMenuSeparator />
                                  <SelectItem
                                    value="remove"
                                    className="text-red-600"
                                  >
                                    Remove
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </TooltipTrigger>

                          {/* Hanya tampilkan tooltip jika Select dalam kondisi disabled */}
                          {!canEditProject && (
                            <TooltipContent
                              side="left"
                              className="bg-white p-3 shadow-md border border-slate-100 w-48"
                            >
                              <div className="space-y-2">
                                <p className="text-[10px] font-bold text-slate-400 uppercase">
                                  Akses Role
                                </p>
                                <div className="space-y-1 text-[11px]">
                                  <p>
                                    <span className="font-bold text-orange-600">
                                      Admin:
                                    </span>{" "}
                                    Pengelola proyek.
                                  </p>
                                  <p>
                                    <span className="font-bold text-slate-700">
                                      Member:
                                    </span>{" "}
                                    Kontributor proyek.
                                  </p>
                                </div>
                                <p className="text-[10px] text-red-400 italic mt-1 border-t pt-1">
                                  Anda tidak memiliki izin untuk mengubah role.
                                </p>
                              </div>
                            </TooltipContent>
                          )}
                        </Tooltip>
                      </TooltipProvider>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-sm text-center py-4 text-slate-500">
                  Belum ada anggota di project ini.
                </p>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
