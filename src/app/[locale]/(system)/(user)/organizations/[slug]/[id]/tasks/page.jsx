"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { useParams } from "next/navigation";
import { DragDropContext } from "@hello-pangea/dnd";
import { format } from "date-fns";
import { LayoutGrid, List, Plus, Search, Briefcase, X } from "lucide-react";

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
  const [userId, setUserId] = useState(null);

  // LOGIK STATUS/KOLOM DINAMIS
  const [columns, setColumns] = useState([]);
  const [isAddingStatus, setIsAddingStatus] = useState(false);
  const [newStatusTitle, setNewStatusTitle] = useState("");
  const inputRef = useRef(null);

  // 1. Ambil session_user dari localStorage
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

  // 2. Fetch Groups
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

  // 3. Fetch Statuses (Columns) berdasarkan Group yang dipilih
  useEffect(() => {
    if (!selectedGroupId) return;

    const fetchStatuses = async () => {
      try {
        const res = await fetch(
          `/${locale}/api/statuses?groupId=${selectedGroupId}`,
        );
        const data = await res.json();
        if (Array.isArray(data)) {
          setColumns(
            data.map((s) => ({
              id: s.id,
              title: s.name,
              color: s.color || "border-t-slate-400",
            })),
          );
        }
      } catch (error) {
        console.error("Failed to fetch statuses", error);
      }
    };
    fetchStatuses();
  }, [selectedGroupId, locale]);

  // 4. Fetch Tasks (Filter by Group & User ID)
  useEffect(() => {
    if (!selectedGroupId || !userId) return;
    const fetchTasks = async () => {
      setLoading(true);
      try {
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
  }, [selectedGroupId, locale, userId]);

  // Auto focus input saat mode tambah status aktif
  useEffect(() => {
    if (isAddingStatus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isAddingStatus]);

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

  // FUNGSI KONFIRMASI TAMBAH STATUS KE DATABASE & UI
  const handleConfirmStatus = async () => {
    const title = newStatusTitle.trim();
    if (!title) {
      setIsAddingStatus(false);
      setNewStatusTitle("");
      return;
    }

    const newId = title.toLowerCase().replace(/\s+/g, "_");

    // Validasi lokal agar tidak duplikat
    if (columns.find((c) => c.id === newId)) {
      alert("Status ini sudah ada!");
      setNewStatusTitle("");
      return;
    }

    const newStatusData = {
      id: newId,
      name: title,
      groupId: selectedGroupId,
      color: "border-t-orange-300",
    };

    try {
      const res = await fetch(`/${locale}/api/statuses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStatusData),
      });

      if (res.ok) {
        setColumns([
          ...columns,
          {
            id: newId,
            title: title,
            color: newStatusData.color,
          },
        ]);
      }
    } catch (error) {
      console.error("Gagal menyimpan status", error);
    }

    setNewStatusTitle("");
    setIsAddingStatus(false);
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
                <SelectTrigger className="h-10 border-slate-200 bg-white shadow-sm">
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
                placeholder="Cari tugas saya..."
                className="pl-9 h-9 border-slate-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <Button
            className="bg-orange-500 text-white font-bold h-9 px-6 shadow-md"
            onClick={() => {}}
          >
            <Plus className="mr-2 h-4 w-4" /> Tambah Tugas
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
                <div className="flex gap-6 overflow-x-auto pb-12 items-start">
                  {columns.map((col) => (
                    <KanbanColumn
                      key={col.id}
                      title={col.title}
                      status={col.id}
                      tasks={filteredTasks}
                      color={col.color}
                      onCardClick={openDetails}
                    />
                  ))}

                  {/* PLACEHOLDER KOLOM TAMBAH STATUS */}
                  {isAddingStatus ? (
                    <div className="bg-white p-3 rounded-xl border-t-4 border-t-orange-500 border-slate-200 w-[300px] shrink-0 flex flex-col gap-3 shadow-md animate-in zoom-in-95 duration-200">
                      <div className="flex items-center justify-between px-1">
                        <Input
                          ref={inputRef}
                          placeholder="Ketik nama status..."
                          className="h-8 text-xs font-bold border-none bg-slate-50 focus-visible:ring-1 focus-visible:ring-orange-500"
                          value={newStatusTitle}
                          onChange={(e) => setNewStatusTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleConfirmStatus();
                            if (e.key === "Escape") {
                              setIsAddingStatus(false);
                              setNewStatusTitle("");
                            }
                          }}
                          onBlur={handleConfirmStatus}
                        />
                        <button
                          onClick={() => setIsAddingStatus(false)}
                          className="ml-2 text-slate-400 hover:text-red-500"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      <div className="h-24 border-2 border-dashed border-slate-100 rounded-lg flex items-center justify-center text-[10px] text-slate-300 italic">
                        Tekan Enter untuk membuat...
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setIsAddingStatus(true)}
                      className="w-[300px] shrink-0 h-[120px] border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:text-orange-500 hover:border-orange-200 hover:bg-orange-50/30 transition-all gap-2 group"
                    >
                      <div className="p-2 bg-slate-100 rounded-full group-hover:bg-orange-100 transition-colors">
                        <Plus
                          size={20}
                          className="group-hover:scale-110 transition-transform"
                        />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider">
                        Tambah Status Baru
                      </span>
                    </button>
                  )}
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
                            {task.status.replace("_", " ")}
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
