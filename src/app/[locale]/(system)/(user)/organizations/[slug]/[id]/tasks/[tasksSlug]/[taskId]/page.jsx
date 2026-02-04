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
  Briefcase,
  Archive,
} from "lucide-react";

// UI & Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  const orgId = params.id;

  const [view, setView] = useState("board");
  const [groups, setGroups] = useState([]);
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);

  const [userId, setUserId] = useState(null);
  const [userRole, setUserRole] = useState(null);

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

  // Fetch Role
  useEffect(() => {
    if (!orgId || !userId) return;
    const fetchUserRole = async () => {
      try {
        const res = await fetch(
          `/${locale}/api/roles?organizationId=${orgId}&userId=${userId}`,
        );
        const data = await res.json();
        const roleData = Array.isArray(data) ? data[0]?.role : data?.role;
        setUserRole(roleData || "Member");
      } catch (error) {
        setUserRole("Member");
      }
    };
    fetchUserRole();
  }, [orgId, userId, locale]);

  // Fetch Groups
  useEffect(() => {
    if (!orgId) return;
    const fetchGroups = async () => {
      try {
        const res = await fetch(`/${locale}/api/groups?orgId=${orgId}`);
        const data = await res.json();
        const list = Array.isArray(data) ? data : [];
        setGroups(list);
        if (list.length > 0) setSelectedGroupId(String(list[0].id));
      } catch (error) {
        console.error(error);
      }
    };
    fetchGroups();
  }, [locale, orgId]);

  // --- LOGIC UTAMA: FETCH TASKS & ENRICH WITH USERS ---
  const fetchTasks = useCallback(async () => {
    if (!selectedGroupId || userRole === null) return;
    setLoading(true);
    try {
      // 1. Ambil Data Tasks
      let url = `/${locale}/api/tasks?groupId=${selectedGroupId}`;
      if (userRole.toLowerCase() === "member" && userId)
        url += `&userId=${userId}`;

      const res = await fetch(url);
      const data = await res.json();
      // Pastikan handle jika data dibungkus .data juga (tergantung api tasks),
      // tapi asumsi tasks mengembalikan array langsung:
      const rawTasks = Array.isArray(data) ? data : data.data || [];

      // 2. Kumpulkan ID unik
      const userIdsToFetch = [
        ...new Set(rawTasks.map((t) => t.done_by).filter((id) => id)),
      ];

      // 3. Ambil data User (PERBAIKAN DISINI)
      const userPromises = userIdsToFetch.map((id) =>
        fetch(`/${locale}/api/users/${id}`).then(async (r) => {
          if (!r.ok) return null;
          const json = await r.json();
          // AMBIL PROPERTI .data KARENA STRUKTUR JSON ANDA: { status: 'success', data: { ... } }
          return json.data || json;
        }),
      );

      const usersData = await Promise.all(userPromises);

      // 4. Mapping User
      const userMap = {};
      usersData.forEach((user) => {
        // Pastikan user valid dan punya id
        if (user && user.id) {
          userMap[user.id] = user;
        }
      });

      // 5. Gabungkan ke Task
      const enrichedTasks = rawTasks.map((t, i) => ({
        ...t,
        id: String(t.id || i),
        status: t.status || "todo",
        assignee: userMap[t.done_by] || { name: "Unassigned", avatar: null },
      }));

      setTasks(enrichedTasks);
    } catch (error) {
      console.error("Error fetching tasks/users:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedGroupId, locale, userId, userRole]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleQuickAddTask = async (name, statusId) => {
    if (!userId || !selectedGroupId) return;
    const newTask = {
      name,
      status: statusId,
      groupId: Number(selectedGroupId),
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

  const onDragEnd = (result) => {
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
    <div className="h-screen flex flex-col bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* TOOLBAR */}
      <div className="flex-none border-b border-slate-200">
        <div className="max-w-7xl mx-auto p-6 md:p-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-[220px] shrink-0">
              <Select
                value={selectedGroupId}
                onValueChange={setSelectedGroupId}
              >
                <SelectTrigger className="h-10 border-slate-200 bg-white">
                  <div className="flex items-center gap-2 truncate">
                    <Briefcase className="text-orange-500 h-4 w-4" />
                    <SelectValue placeholder="Pilih Group" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {groups.map((g) => (
                    <SelectItem key={g.id} value={String(g.id)}>
                      {g.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-[52px] shrink-0">
              <Select value={view} onValueChange={setView}>
                <SelectTrigger className="h-10 w-[52px] border-slate-200 bg-white px-2 justify-center">
                  {view === "board" ? (
                    <LayoutGrid className="text-orange-500 h-5 w-5" />
                  ) : (
                    <List className="text-orange-500 h-5 w-5" />
                  )}
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="board">Board</SelectItem>
                  <SelectItem value="list">List</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="relative flex-1 min-w-[260px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Cari tugas aktif..."
                className="pl-9 h-9 border-slate-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="h-9 border-slate-200 text-slate-600 relative"
              onClick={() => setIsArchiveOpen(true)}
            >
              <Archive className="mr-2 h-4 w-4" /> Archive{" "}
              {archivedTasksData.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded-full font-bold">
                  {archivedTasksData.length}
                </span>
              )}
            </Button>
            <Button
              className="bg-orange-500 text-white font-bold h-9 px-6 shadow-md"
              onClick={() => setIsAddCardOpen(true)}
            >
              <Plus className="mr-2 h-4 w-4" /> Tambah Tugas
            </Button>
          </div>
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="flex-1 overflow-hidden">
        <div className="max-w-7xl mx-auto h-full">
          {loading ? (
            <div className="h-full flex items-center justify-center">
              <div className="animate-spin rounded-full h-9 w-10 border-b-2 border-orange-500"></div>
            </div>
          ) : (
            <div className="h-full animate-in fade-in duration-500">
              {view === "board" ? (
                <DragDropContext onDragEnd={onDragEnd}>
                  <div className="h-full overflow-x-auto p-6 md:p-10 pt-4 pb-12">
                    <div className="flex gap-6 h-full items-start">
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
                  </div>
                </DragDropContext>
              ) : (
                <div className="h-full p-6 md:p-10 pt-4 overflow-y-auto">
                  <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden mb-20">
                    <Table>
                      <TableHeader className="bg-slate-50 sticky top-0 z-10">
                        <TableRow>
                          <TableHead>Nama Tugas</TableHead>
                          <TableHead>Anggota</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Prioritas</TableHead>
                          <TableHead>Deadline</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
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
                                  {/* TAMPILKAN AVATAR DARI DATA HASIL FETCH */}
                                  <Avatar className="h-7 w-7 border border-slate-100">
                                    <AvatarImage src={task.assignee?.avatar} />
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
                              <TableCell>
                                <Badge
                                  variant="secondary"
                                  className="text-slate-600 bg-slate-100"
                                >
                                  {task.priority}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-xs text-slate-500">
                                {format(new Date(task.dueDate), "dd MMM yyyy")}
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell
                              colSpan={5}
                              className="text-center py-10 text-slate-400"
                            >
                              Tidak ada tugas aktif.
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
        groupId={selectedGroupId}
        userId={userId}
        onSuccess={fetchTasks}
      />

      {/* 
         TaskDetailDialog tetap akan melakukan fetching detail user (createdBy/updatedBy)
         secara internal untuk kelengkapan, tapi kita passing task yang sudah ada assignee
         untuk tampilan awal yang lebih cepat.
      */}
      <TaskDetailDialog
        task={selectedTask}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onUpdate={fetchTasks}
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
