"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import {
  LayoutGrid,
  List,
  Plus,
  Search,
  Calendar as CalendarIcon,
  MoreHorizontal,
  CheckCircle2,
  Circle,
  Clock,
  AlertCircle,
  Briefcase,
  Layers,
} from "lucide-react";
import { format } from "date-fns";

// UI Components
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
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLang } from "@/components/LanguageProvider";

// Helper untuk warna status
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

const getStatusIcon = (status) => {
  const s = status ? status.toLowerCase() : "pending";
  switch (s) {
    case "completed":
      return <CheckCircle2 size={14} />;
    case "in_progress":
      return <Clock size={14} />;
    case "review":
      return <AlertCircle size={14} />;
    default:
      return <Circle size={14} />;
  }
};

export default function TasksPage() {
  const { locale } = useLang();
  const params = useParams();
  const orgId = params.id;

  const [view, setView] = useState("board"); // 'board' | 'list'
  const [groups, setGroups] = useState([]);
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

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
        console.error("Failed to fetch groups", error);
      }
    };
    fetchGroups();
  }, [locale, orgId]);

  useEffect(() => {
    if (!selectedGroupId) return;
    const fetchTasks = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/${locale}/api/tasks?groupId=${selectedGroupId}`,
        );
        const data = await res.json();
        const enrichedData = Array.isArray(data)
          ? data.map((task, idx) => ({
              ...task,
              id: task.id || idx,
              status: task.status || "todo",
              priority: task.priority || "Medium",
              dueDate: task.dueDate || new Date().toISOString(),
            }))
          : [];
        setTasks(enrichedData);
      } catch (error) {
        console.error("Failed to fetch tasks", error);
        setTasks([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [selectedGroupId, locale]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [tasks, searchTerm]);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 text-slate-900 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* TOOLBAR */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-8 overflow-x-auto">
          {/* LEFT SIDE */}
          <div className="flex items-center gap-3 flex-1 min-w-0 flex-nowrap">
            {/* 1. SELECT GROUP */}
            <div className="w-[220px] shrink-0">
              <Select
                value={selectedGroupId}
                onValueChange={setSelectedGroupId}
              >
                <SelectTrigger className="h-10 border-slate-200 focus:ring-orange-500 bg-white shadow-sm">
                  <div className="flex items-center gap-2 truncate">
                    <Briefcase className="text-orange-500 h-4 w-4 shrink-0" />
                    <SelectValue placeholder="Pilih Group" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {groups.map((group) => (
                    <SelectItem key={group.id} value={String(group.id)}>
                      {group.title}
                    </SelectItem>
                  ))}
                  {groups.length === 0 && (
                    <SelectItem value="none" disabled>
                      Tidak ada group
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>

            {/* 2. SELECT VIEW (ICON ONLY TRIGGER) */}
            <div className="w-[52px] shrink-0">
              <Select value={view} onValueChange={setView}>
                <SelectTrigger className="h-10 w-[52px] border-slate-200 focus:ring-orange-500 bg-white shadow-sm px-2 gap-0 justify-center">
                  {view === "board" ? (
                    <LayoutGrid className="text-orange-500 h-5 w-5" />
                  ) : (
                    <List className="text-orange-500 h-5 w-5" />
                  )}
                </SelectTrigger>
                <SelectContent className="min-w-[160px]">
                  <SelectItem value="board">
                    <div className="flex items-center gap-2">
                      <LayoutGrid size={16} /> <span>Board</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="list">
                    <div className="flex items-center gap-2">
                      <List size={16} /> <span>List</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* 3. CARI TUGAS */}
            <div className="relative flex-1 min-w-[260px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Cari tugas..."
                className="pl-9 h-9 border-slate-200 focus-visible:ring-orange-500 bg-white shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <Button className="bg-orange-500 hover:bg-orange-600 text-white font-bold h-9 px-6 shadow-md transition-all active:scale-95 shrink-0">
            <Plus className="mr-2 h-4 w-4" /> Tambah
          </Button>
        </div>

        {/* CONTENT */}
        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center text-slate-400 gap-3">
            <div className="animate-spin rounded-full h-9 w-10 border-b-2 border-orange-500"></div>
            <p className="text-sm font-medium">Sinkronisasi data...</p>
          </div>
        ) : (
          <div className="animate-in fade-in duration-500">
            {view === "board" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-6 items-start">
                <KanbanColumn
                  title="To Do"
                  status="todo"
                  tasks={filteredTasks}
                  color="border-t-slate-300"
                />
                <KanbanColumn
                  title="In Progress"
                  status="in_progress"
                  tasks={filteredTasks}
                  color="border-t-blue-500"
                />
                <KanbanColumn
                  title="Review"
                  status="review"
                  tasks={filteredTasks}
                  color="border-t-purple-500"
                />
                <KanbanColumn
                  title="Done"
                  status="completed"
                  tasks={filteredTasks}
                  color="border-t-green-500"
                />
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-50 border-b border-slate-200">
                    <TableRow>
                      <TableHead className="w-[350px] font-bold text-slate-700">
                        Nama Tugas
                      </TableHead>
                      <TableHead className="w-[150px] font-bold text-slate-700">
                        Assignee
                      </TableHead>
                      <TableHead className="w-[120px] font-bold text-slate-700">
                        Status
                      </TableHead>
                      <TableHead className="w-[100px] font-bold text-slate-700">
                        Priority
                      </TableHead>
                      <TableHead className="w-[150px] font-bold text-slate-700">
                        Deadline
                      </TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTasks.length > 0 ? (
                      filteredTasks.map((task) => (
                        <TableRow
                          key={task.id}
                          className="hover:bg-orange-50/30 transition-colors cursor-pointer"
                        >
                          <TableCell className="font-semibold text-slate-800">
                            {task.name}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Avatar className="h-7 w-7 border border-slate-200 shadow-xs">
                                <AvatarImage src={task.assignee?.avatar} />
                                <AvatarFallback className="text-[10px] bg-orange-100 text-orange-600 font-bold">
                                  {task.assignee?.name?.substring(0, 2) || "?"}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm text-slate-600 truncate">
                                {task.assignee?.name || "Unassigned"}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={`${getStatusColor(task.status)} font-medium capitalize py-0 px-2 h-6`}
                            >
                              {task.status.replace("_", " ")}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className="font-normal text-slate-600 bg-slate-100 py-0 px-2 h-6"
                            >
                              {task.priority}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-slate-500 text-xs font-medium">
                            {format(new Date(task.dueDate), "dd MMM yyyy")}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:text-orange-500"
                            >
                              <MoreHorizontal size={16} />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell
                          colSpan={6}
                          className="h-32 text-center text-slate-400"
                        >
                          Tidak ada tugas dalam group ini.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function KanbanColumn({ title, status, tasks, color }) {
  const target = status.toLowerCase().replace(/_/g, " ");
  const columnTasks = tasks.filter(
    (t) => (t.status || "").toLowerCase().replace(/_/g, " ") === target,
  );

  return (
    <div className="flex flex-col gap-4 min-w-[280px]">
      <div
        className={`flex items-center justify-between p-3 bg-white rounded-xl border-t-4 shadow-sm ${color}`}
      >
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-slate-700 text-xs uppercase tracking-widest">
            {title}
          </h3>
          <Badge
            variant="secondary"
            className="bg-slate-100 text-slate-600 font-bold px-2 h-5 text-[10px]"
          >
            {columnTasks.length}
          </Badge>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-slate-300 hover:text-orange-500 rounded-full transition-colors"
        >
          <Plus size={16} />
        </Button>
      </div>
      <div className="flex flex-col gap-3">
        {columnTasks.map((task) => (
          <Card
            key={task.id}
            className="border-slate-200 shadow-xs hover:shadow-md hover:border-orange-200 transition-all cursor-pointer group bg-white rounded-xl overflow-hidden"
          >
            <CardHeader className="p-4 pb-2 space-y-0">
              <div className="flex justify-between items-start mb-2">
                <Badge
                  variant="outline"
                  className={`text-[9px] py-0 h-4 border rounded-sm ${task.priority === "High" ? "text-red-600 border-red-200 bg-red-50" : "text-slate-500 border-slate-100 bg-slate-50"}`}
                >
                  {task.priority}
                </Badge>
                <MoreHorizontal
                  size={14}
                  className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity hover:text-orange-500"
                />
              </div>
              <CardTitle className="text-sm font-bold text-slate-800 leading-tight line-clamp-2">
                {task.name}
              </CardTitle>
            </CardHeader>
            <CardFooter className="p-4 pt-3 flex justify-between items-center border-t border-slate-50 mt-2 bg-slate-50/30">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6 border border-white shadow-xs">
                  <AvatarImage src={task.assignee?.avatar} />
                  <AvatarFallback className="bg-orange-500 text-white text-[8px] font-bold">
                    {task.assignee?.name?.substring(0, 1) || "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="text-[10px] text-slate-500 truncate max-w-[60px] font-medium">
                  {task.assignee?.name || "User"}
                </span>
              </div>
              <div className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                <CalendarIcon size={10} className="text-orange-400" />
                {format(new Date(task.dueDate), "d MMM")}
              </div>
            </CardFooter>
          </Card>
        ))}
        {columnTasks.length === 0 && (
          <div className="h-24 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-300 text-xs font-medium">
            Kosong
          </div>
        )}
      </div>
    </div>
  );
}
