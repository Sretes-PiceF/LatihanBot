"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Search, List, Loader2, User, Clock } from "lucide-react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

// Shadcn UI
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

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

export default function TasksListView({ projectId, locale }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchTasks = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const res = await fetch(`/${locale}/api/tasks?projectId=${projectId}`);
      const data = await res.json();
      const rawTasks = Array.isArray(data) ? data : data.data || [];

      // Fetch User Info untuk Assignee
      const userIdsToFetch = [
        ...new Set(rawTasks.map((t) => t.done_by).filter(Boolean)),
      ];
      const userPromises = userIdsToFetch.map((id) =>
        fetch(`/${locale}/api/users/${id}`).then((r) =>
          r.json().then((j) => j.data || j),
        ),
      );

      const usersData = await Promise.all(userPromises);
      const userMap = {};
      usersData.forEach((user) => {
        if (user?.id) userMap[user.id] = user;
      });

      const enrichedTasks = rawTasks.map((t) => ({
        ...t,
        status: t.status || "todo",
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

  const filteredTasks = useMemo(() => {
    return tasks.filter(
      (t) =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        t.status !== "archived",
    );
  }, [tasks, searchTerm]);

  return (
    <div className="space-y-6 w-full animate-in fade-in duration-500">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <List className="w-5 h-5 text-orange-500" />
          <h2 className="text-lg font-bold text-slate-800">Daftar Tugas</h2>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Cari nama tugas..."
            className="pl-9 h-9 border-slate-200 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table Area */}
      <Card className="border-slate-200 shadow-sm overflow-hidden rounded-none py-0">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow>
              <TableHead className="w-[30%] font-semibold">Tugas</TableHead>
              <TableHead className="w-[20%] font-semibold">Anggota</TableHead>
              <TableHead className="w-[15%] font-semibold">Status</TableHead>
              <TableHead className="w-[15%] font-semibold">Deadline</TableHead>
              <TableHead className="w-[20%] font-semibold">
                Keterangan
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-48 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
                    <p className="text-sm text-slate-500 font-medium">
                      Memuat tugas...
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <TableRow
                  key={task.id}
                  className="hover:bg-slate-50/50 transition-colors border-b border-slate-100 last:border-0"
                >
                  {/* Nama Tugas */}
                  <TableCell className="py-4">
                    <div className="font-semibold text-slate-900 line-clamp-1">
                      {task.name}
                    </div>
                  </TableCell>

                  {/* Assignee */}
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-7 w-7 border border-white shadow-sm">
                        <AvatarImage src={task.assignee?.avatar} />
                        <AvatarFallback className="bg-orange-100 text-orange-600 text-[10px] font-bold">
                          {task.assignee?.name?.substring(0, 2).toUpperCase() ||
                            "??"}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-slate-600 font-medium truncate">
                        {task.assignee?.name}
                      </span>
                    </div>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(task.status)}`}
                    >
                      {task.status.replace("_", " ")}
                    </Badge>
                  </TableCell>

                  {/* Deadline */}
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {task.dueDate
                        ? format(new Date(task.dueDate), "dd MMM yyyy", {
                            locale: idLocale,
                          })
                        : "-"}
                    </div>
                  </TableCell>

                  {/* Deskripsi */}
                  <TableCell>
                    <p
                      className="text-xs text-slate-500 italic line-clamp-1"
                      title={task.description}
                    >
                      {task.description || "Tidak ada deskripsi"}
                    </p>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-48 text-center text-slate-400 italic"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <List className="h-8 w-8 text-slate-200" />
                    <p>Tidak ada tugas yang ditemukan</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
