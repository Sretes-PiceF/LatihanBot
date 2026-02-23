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
} from "lucide-react";

// UI & Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue, // Ditambahkan SelectValue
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
} from "@/components/ui/dialog";

// Import File komponen yang dipisah
import { KanbanColumn } from "@/components/page/tasks/kanbancolumn";
import { TaskDetailDialog } from "@/components/page/tasks/tasksDetail";
import { AddTaskDialog } from "@/components/page/tasks/addTaskDialog";
import { ArchiveDialog } from "@/components/page/tasks/archieveDialog";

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
  const { locale } = useLang();
  const params = useParams();

  const projectId = params.id;
  const tasksSlug = params.slug;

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

  // --- FETCH PROJECT DETAILS ---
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
        }
      } catch (error) {
        console.error("Error fetching project details:", error);
        setProjectName("Error Loading Project");
      }
    };

    fetchProjectDetails();
  }, [projectId, locale]);

  // --- FETCH PROJECT MEMBERS ---
  const fetchProjectMembers = useCallback(async () => {
    if (!projectId) return;
    setIsMembersLoading(true);

    try {
      // PERHATIKAN PATH URL:
      // Jika folder 'api' ada di root 'app/api', HAPUS '${locale}'.
      // Gunakan '/api/project/...' kecuali folder api kamu memang di dalam folder [locale]
      const res = await fetch(`/${locale}/api/project/${projectId}`);
      // Atau jika pakai locale: fetch(`/${locale}/api/project/${projectId}`);

      // 1. JIKA 404 (Project tidak ditemukan di server)
      if (res.status === 404) {
        console.warn("Project not found (404)");
        setProjectMembers([]);
        setIsMembersLoading(false);
        return;
      }

      if (!res.ok) {
        throw new Error(`Gagal memuat API: Status ${res.status}`);
      }

      const json = await res.json();

      // --- PERBAIKAN LOGIKA DISINI ---

      // Data yang didapat sekarang adalah OBJECT Project
      const projectData = json.data || {};

      // Kita ambil array members dari dalam object tersebut
      const membersRaw = projectData.members || [];

      if (membersRaw.length > 0) {
        // --- LOGIKA BAWAH INI SAMA, TAPI SEKARANG SUDAH BENAR SUMBER DATANYA ---
        const userIds = [
          ...new Set(membersRaw.map((m) => m.userId).filter(Boolean)),
        ];

        // Fetch detail informasi per userId
        // Pastikan path api/users juga benar
        const userPromises = userIds.map((id) =>
          fetch(`/${locale}/api/users/${id}`) // Cek path ini juga (pakai locale atau tidak)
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

        // BONUS: Jika kamu butuh data detail projectnya untuk UI header dsb:
        // setProjectDetail(projectData);
      } else {
        setProjectMembers([]);
      }
    } catch (error) {
      console.error("Error fetching project members:", error);
      setProjectMembers([]);
    } finally {
      setIsMembersLoading(false);
    }
  }, [projectId]); // Hapus locale dari dependency jika URL tidak pakai locale

  // Fetch Member setiap kali dialog share dibuka agar selalu up-to-date
  useEffect(() => {
    if (isShareOpen) {
      fetchProjectMembers();
    }
  }, [isShareOpen, fetchProjectMembers]);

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

  return (
    <div className="h-screen flex flex-col bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <div className="flex-none border-b border-slate-200 bg-white/95 backdrop-blur-sm z-20 w-full shadow-sm">
        <div className="w-full px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div>
              <h1 className="text-lg font-bold text-slate-800">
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
                <DropdownMenuLabel>Opsi Project</DropdownMenuLabel>
                <DropdownMenuSeparator />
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
                <DropdownMenuItem className="cursor-pointer">
                  <Type className="mr-2 h-4 w-4" />
                  <span>Ganti Judul Project</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <ImageIcon className="mr-2 h-4 w-4" />
                  <span>Ganti Background</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Pengaturan Board</span>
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
                    <Table>
                      <TableHeader className="bg-slate-50 sticky top-0 z-10">
                        <TableRow>
                          <TableHead>Nama Tugas</TableHead>
                          <TableHead>Anggota</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Deadline</TableHead>
                          <TableHead>
                            <Button
                              className="bg-orange-500 hover:bg-orange-600 text-white font-bold  h-9 text-xs shadow-sm transition-all"
                              onClick={() => setIsAddCardOpen(true)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody className="bg-white">
                        {filteredTasks.length > 0 ? (
                          filteredTasks.map((task, index) => (
                            <TableRow
                              key={task.id}
                              className="cursor-pointer hover:bg-slate-50 transition-colors"
                              onClick={() => openDetails(task)}
                            >
                              <TableCell className="font-semibold text-slate-800">
                                {task.name}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <Avatar className="h-7 w-7 border border-slate-100">
                                    <AvatarImage
                                      src={task.assignee?.avatar}
                                      className="object-cover"
                                    />
                                    <AvatarFallback className="bg-orange-100 text-orange-600 font-bold text-[10px]">
                                      {task.assignee?.name?.substring(0, 2) ||
                                        "??"}
                                    </AvatarFallback>
                                  </Avatar>
                                  <span className="text-sm">
                                    {task.assignee?.name || "Unassigned"}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={getStatusColor(task.status)}
                                >
                                  {task.status.replace("_", " ")}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-xs text-slate-500">
                                {format(new Date(task.dueDate), "dd MMM yyyy")}
                              </TableCell>
                              <TableCell>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <button className="h-8 w-8 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors focus:outline-none">
                                      <MoreHorizontal size={16} />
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
                                      <Pencil className="mr-2 h-3 w-3" /> Edit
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
                          ))
                        ) : (
                          <TableRow>
                            <TableCell
                              colSpan={5}
                              className="text-center py-10 text-slate-400"
                            >
                              Tidak ada tugas aktif di project ini.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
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
            <Select value={shareRole} onValueChange={setShareRole}>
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

                    {/* Tampilkan statis bila owner, agar owner tidak ter-remove */}
                    {member.role?.toLowerCase() === "owner" ? (
                      <span className="text-xs font-medium text-slate-500 mr-2 capitalize">
                        {member.role}
                      </span>
                    ) : (
                      <Select
                        defaultValue={member.role?.toLowerCase() || "member"}
                      >
                        <SelectTrigger className="w-[90px] h-7 text-xs border-transparent hover:border-slate-200 shadow-none focus:ring-0 px-1 hover:bg-slate-50 bg-transparent">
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
                            className="text-red-600 focus:text-red-600"
                          >
                            Remove
                          </SelectItem>
                        </SelectContent>
                      </Select>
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
