"use client";

import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Paperclip,
  Calendar as CalendarIcon,
  ExternalLink,
  AlignLeft,
  User,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

export function TaskDetailDialog({ task, open, onOpenChange }) {
  const [users, setUsers] = useState({});
  const [loadingUsers, setLoadingUsers] = useState(false);
  const { locale } = useLang();

  useEffect(() => {
    if (open && task) {
      const fetchUsers = async () => {
        setLoadingUsers(true);
        try {
          const userIds = [
            ...new Set([task.done_by, task.createdBy, task.updatedBy]),
          ].filter(Boolean);

          const userPromises = userIds.map((id) =>
            fetch(`/${locale}/api/users/${id}`).then((res) => res.json()),
          );

          const results = await Promise.all(userPromises);
          const userMap = {};
          results.forEach((user) => {
            userMap[user.id] = user;
          });
          setUsers(userMap);
        } catch (error) {
          console.error("Gagal mengambil data user", error);
        } finally {
          setLoadingUsers(false);
        }
      };
      fetchUsers();
    }
  }, [open, task, locale]);

  if (!task) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-white p-0 overflow-hidden rounded-2xl border-none shadow-2xl">
        <div className="p-8">
          {/* 1. ISDONE (CHECKBOX) & NAMA (SEBELAHNYA) */}
          <div className="flex items-start gap-4 mb-6">
            <Checkbox
              checked={task.isDone}
              disabled
              className="h-6 w-6 mt-1 rounded-md border-2 border-slate-300 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500 disabled:opacity-100"
            />
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold text-slate-800 leading-tight">
                {task.name}
              </DialogTitle>
              <Badge className="mt-1 bg-slate-100 text-slate-500 border-none text-[10px] uppercase font-bold">
                {task.status}
              </Badge>
            </div>
          </div>

          {/* 2. BAWAHNYA: TOMBOL ATTACHMENT & DUE DATE */}
          <div className="flex gap-3 mb-8">
            <Button
              variant="outline"
              size="sm"
              className="rounded-lg border-slate-200 text-slate-600 hover:bg-slate-50 gap-2"
              onClick={() => {}} // Tambah Attachment Logic
            >
              <Paperclip size={14} />
              {task.attachment ? "Ubah Lampiran" : "Tambah Lampiran"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="rounded-lg border-slate-200 text-slate-600 hover:bg-slate-50 gap-2"
              onClick={() => {}} // Tambah Due Date Logic
            >
              <CalendarIcon size={14} />
              {task.dueDate ? "Ubah Tenggat" : "Tambah Tenggat Waktu"}
            </Button>
          </div>

          {/* 3. BAWAHNYA: DONE_BY & SAMPING KANANNYA DUE DATE */}
          <div className="grid grid-cols-2 gap-8 mb-8 items-center border-t border-b border-slate-50 py-6">
            {/* Done By */}
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border border-slate-100">
                <AvatarImage src={users[task.done_by]?.avatar} />
                <AvatarFallback className="bg-orange-500 text-white font-bold text-xs uppercase">
                  {users[task.done_by]?.name?.substring(0, 2) || "U"}
                </AvatarFallback>
              </Avatar>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Diselesaikan Oleh
                </span>
                <p className="text-sm font-bold text-slate-700">
                  {loadingUsers
                    ? "..."
                    : users[task.done_by]?.name || `User ID: ${task.done_by}`}
                </p>
              </div>
            </div>

            {/* Due Date (Samping Kanannya) */}
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Tenggat Waktu
              </span>
              {task.dueDate ? (
                <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <CalendarIcon size={14} className="text-orange-500" />
                  {format(new Date(task.dueDate), "dd MMMM yyyy")}
                </div>
              ) : (
                <span className="text-xs text-slate-300 italic">
                  Tidak ada tenggat
                </span>
              )}
            </div>
          </div>

          {/* 4. BAWAHNYA: ATTACHMENT (JIKA ADA) */}
          {task.attachment && (
            <div className="mb-8">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                Lampiran
              </span>
              <a
                href={task.attachment}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-blue-100 bg-blue-50/50 hover:bg-blue-50 transition-colors"
              >
                <div className="flex items-center gap-3 text-blue-700">
                  <Paperclip size={16} />
                  <span className="text-sm font-semibold truncate max-w-[400px]">
                    {task.attachment.split("/").pop()}
                  </span>
                </div>
                <ExternalLink size={14} className="text-blue-400" />
              </a>
            </div>
          )}

          {/* 5. BAWAHNYA LAGI: DESKRIPSI */}
          <div className="space-y-2">
            <span className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <AlignLeft size={12} /> Deskripsi
            </span>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-sm text-slate-600 leading-relaxed">
                {task.description || "Tidak ada deskripsi."}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
