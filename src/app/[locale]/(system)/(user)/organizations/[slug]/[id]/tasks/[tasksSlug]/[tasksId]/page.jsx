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
} from "lucide-react";

// UI & Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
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

  const projectId = params.tasksId;
  const tasksSlug = params.tasksSlug;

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
        // Menggunakan Query Parameter (?id=...) untuk API project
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
          setProjectName(project.nama_project || "Untitled Project"); // Ambil Nama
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
    // 1. CONTAINER UTAMA: h-screen dan overflow-hidden MENCEGAH body scroll
    <div className="h-screen flex flex-col bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* 2. NAVBAR: flex-none dan z-20 agar tetap di atas */}
      <div className="flex-none border-b border-slate-200 bg-white/95 backdrop-blur-sm z-20 w-full shadow-sm">
        <div className="w-full px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div>
              <h1 className="text-lg font-bold text-slate-800">
                {projectName} {/* VARIABEL BARU */}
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
              onClick={() => setIsAddCardOpen(true)}
            >
              <Plus className="mr-2 h-4 w-4" /> Tugas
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

      {/* 
         3. AREA KONTEN (flex-1): 
         Area ini mengambil sisa tinggi layar.
         Kita pasang "relative" disini agar anak elemen "absolute" bisa mengacu kesini.
         Background dipasang disini.
      */}
      <div
        className="flex-1 w-full relative overflow-hidden transition-all duration-500 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundColor: projectBg ? "transparent" : "#F1F2F4",
          backgroundImage: projectBg ? `url('${projectBg}')` : "none",
        }}
      >
        {/* 
           4. SCROLLABLE CONTAINER: 
           "absolute inset-0" membuatnya memenuhi area konten.
           "overflow-x-auto" mengizinkan scroll horizontal HANYA di dalam area ini.
        */}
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
                  {/* Container kolom: flex agar berjejer, min-w-full agar bisa scroll */}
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
                // View LIST
                <div className="p-4 md:p-6 w-full">
                  <div className="bg-white/95 border border-slate-200 rounded-xl shadow-sm overflow-hidden mb-20 backdrop-blur-sm w-full">
                    <Table>
                      <TableHeader className="bg-slate-50 sticky top-0 z-10">
                        <TableRow>
                          <TableHead>Nama Tugas</TableHead>
                          <TableHead>Anggota</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Deadline</TableHead>
                          <TableHead></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody className="bg-white">
                        {filteredTasks.length > 0 ? (
                          filteredTasks.map((task) => (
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
                                      onClick={() =>
                                        handleEditAttachment(index)
                                      }
                                      className="text-xs cursor-pointer"
                                    >
                                      <Pencil className="mr-2 h-3 w-3" /> Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onClick={() =>
                                        handleRemoveAttachment(index)
                                      }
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
    </div>
  );
}
