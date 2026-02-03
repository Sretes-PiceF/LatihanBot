"use client";

import React from "react";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Type,
  CheckSquare,
  Calendar as CalendarIcon,
  Layers,
} from "lucide-react";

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

export function TaskDetailDialog({ task, open, onOpenChange }) {
  if (!task) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-white p-0 overflow-hidden rounded-xl border-none shadow-2xl">
        <div className="bg-slate-50 p-6 border-b border-slate-100">
          <div className="flex items-center gap-2 mb-2">
            <Layers className="text-orange-500 h-5 w-5" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Detail Tugas
            </span>
          </div>
          <DialogTitle className="text-2xl font-extrabold text-slate-800 leading-tight">
            {task.name}
          </DialogTitle>
          <div className="flex items-center gap-3 mt-4">
            <Badge
              className={`${getStatusColor(task.status)} border px-3 py-1 font-bold text-[10px] uppercase`}
            >
              {task.status.replace("_", " ")}
            </Badge>
            <Badge
              variant="secondary"
              className="px-3 py-1 text-slate-500 text-[10px] uppercase font-bold"
            >
              {task.priority} Priority
            </Badge>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                <Type size={18} className="text-orange-500" />
                <h3>Deskripsi</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-100">
                {task.description || "Tidak ada deskripsi."}
              </p>
            </div>
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                <CheckSquare size={18} className="text-orange-500" />
                <h3>Checklist</h3>
              </div>
              <div className="p-3 bg-white border border-slate-100 rounded-md text-xs text-slate-500 italic">
                Belum ada item checklist.
              </div>
            </div>
          </div>

          <div className="space-y-6 border-l border-slate-100 pl-4">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Assignee
              </span>
              <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 border border-slate-100">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={task.assignee?.avatar} />
                  <AvatarFallback className="bg-orange-500 text-white font-bold text-xs">
                    {task.assignee?.name?.substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-700">
                    {task.assignee?.name || "Unassigned"}
                  </span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Deadline
              </span>
              <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                <CalendarIcon size={14} className="text-orange-500" />
                {format(new Date(task.dueDate), "dd MMM yyyy")}
              </div>
            </div>
            <Button className="w-full bg-slate-900 hover:bg-black text-white text-xs font-bold h-10 mt-4">
              Edit Tugas
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
