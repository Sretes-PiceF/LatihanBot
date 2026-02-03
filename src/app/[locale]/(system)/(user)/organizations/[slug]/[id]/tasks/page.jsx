"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { DragDropContext } from "@hello-pangea/dnd";
import { format } from "date-fns";
import {
  LayoutGrid,
  List,
  Plus,
  Search,
  MoreHorizontal,
  Briefcase,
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

// Import File yang kita pisah tadi
import { KanbanColumn } from "@/components/page/tasks/kanbancolumn";
import { TaskDetailDialog } from "@/components/page/tasks/tasksDetail";

const getStatusColor = (status) => {
  const s = status ? status.toLowerCase() : "pending";
  switch (s) {
    case "completed":
    case "done":
      return "bg-green-100 text-green-700 border-green-200";
    case "in_progress":
    case "ongoing":
      return "bg-blue-100 text-blue-700 border-blue-200";
    case "review":
      return "bg-purple-100 text-purple-700 border-purple-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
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

  // State untuk menyimpan ID User dari localStorage
  const [userId, setUserId] = useState(null);

  // 1. Ambil session_user dari localStorage saat komponen pertama kali dimuat
  useEffect(() => {
    const session = localStorage.getItem("session_user");
    if (session) {
      try {
        const user = JSON.parse(session);
        setUserId(user.id);
      } catch (e) {
        console.error("Gagal parse session_user", e);
      }
    }
  }, []);

  // LOGIC FETCH GROUPS
  useEffect(() => {
    if (!orgId) return;
    const fetchGroups = async () => {
      try {
        const res = await fetch(`/${locale}/api/groups?orgId=${orgId}`);
        const data = await res.json();
        const groupList = Array.isArray(data) ? data : [];
        setGroups(groupList);
        if (groupList.length > 0) setSelectedGroupId(String(groupList[0].id));
      } catch (error) {
        console.error(error);
      }
    };
    fetchGroups();
  }, [locale, orgId]);

  // 2. FETCH TASKS (Sekarang pakai userId)
  useEffect(() => {
    // Tunggu sampai groupId dan userId tersedia
    if (!selectedGroupId || !userId) return;

    const fetchTasks = async () => {
      setLoading(true);
      try {
        // Tambahkan userId ke query params
        const res = await fetch(
          `/${locale}/api/tasks?groupId=${selectedGroupId}&userId=${userId}`,
        );
        const data = await res.json();
        setTasks(
          Array.isArray(data)
            ? data.map((t, i) => ({
                ...t,
                id: String(t.id || i),
                status: t.status || "todo",
                priority: t.priority || "Medium",
                dueDate: t.dueDate || new Date().toISOString(),
              }))
            : [],
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [selectedGroupId, locale, userId]); // Tambahkan userId ke dependency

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

  const openDetails = (task) => {
    setSelectedTask(task);
    setIsDialogOpen(true);
  };

  const filteredTasks = useMemo(
    () =>
      tasks.filter((t) =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    [tasks, searchTerm],
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 text-slate-900 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* TOOLBAR */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-8 overflow-x-auto">
          <div className="flex items-center gap-3 flex-1 min-w-0 flex-nowrap">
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
                placeholder="Cari tugas..."
                className="pl-9 h-9 border-slate-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <Button className="bg-orange-500 text-white font-bold h-9 px-6">
            <Plus className="mr-2 h-4 w-4" /> Tambah
          </Button>
        </div>

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-9 w-10 border-b-2 border-orange-500"></div>
          </div>
        ) : (
          <div className="animate-in fade-in duration-500">
            {view === "board" ? (
              <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex gap-6 overflow-x-auto pb-6 items-start">
                  <KanbanColumn
                    title="To Do"
                    status="todo"
                    tasks={filteredTasks}
                    color="border-t-slate-400"
                    onCardClick={openDetails}
                  />
                  <KanbanColumn
                    title="In Progress"
                    status="in_progress"
                    tasks={filteredTasks}
                    color="border-t-blue-500"
                    onCardClick={openDetails}
                  />
                  <KanbanColumn
                    title="Review"
                    status="review"
                    tasks={filteredTasks}
                    color="border-t-purple-500"
                    onCardClick={openDetails}
                  />
                  <KanbanColumn
                    title="Done"
                    status="completed"
                    tasks={filteredTasks}
                    color="border-t-green-500"
                    onCardClick={openDetails}
                  />
                </div>
              </DragDropContext>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-50 border-b border-slate-200">
                    <TableRow>
                      <TableHead>Nama Tugas</TableHead>
                      <TableHead>Assignee</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Deadline</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTasks.map((task) => (
                      <TableRow
                        key={task.id}
                        className="cursor-pointer hover:bg-slate-50"
                        onClick={() => openDetails(task)}
                      >
                        <TableCell className="font-semibold">
                          {task.name}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-7 w-7">
                              <AvatarImage src={task.assignee?.avatar} />
                              <AvatarFallback>
                                {task.assignee?.name?.substring(0, 2)}
                              </AvatarFallback>
                            </Avatar>
                            <span>{task.assignee?.name || "User"}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={getStatusColor(task.status)}
                          >
                            {task.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{task.priority}</Badge>
                        </TableCell>
                        <TableCell className="text-xs">
                          {format(new Date(task.dueDate), "dd MMM yyyy")}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        )}
        <TaskDetailDialog
          task={selectedTask}
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
        />
      </div>
    </div>
  );
}
