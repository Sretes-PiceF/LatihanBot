"use client";

import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Paperclip,
  Calendar as CalendarIcon,
  ExternalLink,
  AlignLeft,
  Save,
  Loader2,
  Trash2,
  User as UserIcon,
  Plus,
  X,
  Search,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

export function TaskDetailDialog({ task, open, onOpenChange, onUpdate }) {
  const { locale } = useLang();

  // --- STATE ---
  const [formData, setFormData] = useState({
    name: "",
    status: "",
    isDone: false,
    done_by: "",
    dueDate: null,
    description: "",
  });

  const [attachments, setAttachments] = useState([]);
  const [newAttachmentUrl, setNewAttachmentUrl] = useState("");
  const [availableUsers, setAvailableUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Popover States
  const [isPopoverOpen, setIsPopoverOpen] = useState(false); // Lampiran
  const [isMemberPopoverOpen, setIsMemberPopoverOpen] = useState(false); // Members
  const [memberSearch, setMemberSearch] = useState(""); // Search member

  // --- EFFECT: LOAD TASK ---
  useEffect(() => {
    if (task) {
      setFormData({
        name: task.name || "",
        status: task.status || "todo",
        isDone: task.isDone || false,
        done_by: task.done_by ? String(task.done_by) : "",
        dueDate: task.dueDate ? new Date(task.dueDate) : null,
        description: task.description || "",
      });

      if (task.attachment) {
        const existing = task.attachment.includes(",")
          ? task.attachment.split(",")
          : [task.attachment];
        setAttachments(existing.filter((a) => a.trim() !== ""));
      } else {
        setAttachments([]);
      }
    }
  }, [task, open]);

  // --- EFFECT: LOAD USERS ---
  useEffect(() => {
    if (open) {
      const fetchUsers = async () => {
        setLoadingUsers(true);
        try {
          const res = await fetch(`/${locale}/api/users`);
          const json = await res.json();
          const users = Array.isArray(json) ? json : json.data || [];
          setAvailableUsers(users);
        } catch (error) {
          console.error("Gagal mengambil daftar user", error);
        } finally {
          setLoadingUsers(false);
        }
      };
      fetchUsers();
    }
  }, [open, locale]);

  // --- HANDLERS ---
  const handleAddAttachment = () => {
    if (newAttachmentUrl.trim()) {
      setAttachments((prev) => [...prev, newAttachmentUrl.trim()]);
      setNewAttachmentUrl("");
      setIsPopoverOpen(false);
    }
  };

  const handleRemoveAttachment = (index) => {
    const updated = [...attachments];
    updated.splice(index, 1);
    setAttachments(updated);
  };

  const handleSave = async () => {
    if (!task) return;
    setIsSaving(true);
    try {
      const attachmentString = attachments.join(",");
      const payload = {
        ...formData,
        attachment: attachmentString,
        done_by: formData.done_by ? Number(formData.done_by) : null,
        dueDate: formData.dueDate ? formData.dueDate.toISOString() : null,
      };

      const res = await fetch(`/${locale}/api/tasks/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        if (onUpdate) onUpdate();
        onOpenChange(false);
      } else {
        console.error("Gagal menyimpan perubahan");
      }
    } catch (error) {
      console.error("Error saving task:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (!task) return null;

  // Logic untuk Member Popover
  const selectedUser = availableUsers.find(
    (u) => String(u.id) === formData.done_by,
  );

  // Filter user berdasarkan search
  const filteredUsers = availableUsers.filter((u) =>
    u.name.toLowerCase().includes(memberSearch.toLowerCase()),
  );

  // Pisahkan Card Member (Assignee saat ini) dan Board Members (Sisa user)
  const cardMembers = selectedUser ? [selectedUser] : [];
  const boardMembers = filteredUsers.filter(
    (u) => String(u.id) !== formData.done_by,
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-white p-0 overflow-hidden rounded-2xl border-none shadow-2xl max-h-[90vh] flex flex-col font-sans">
        <DialogHeader className="sr-only">
          <DialogTitle>Edit Tugas: {task.name}</DialogTitle>
        </DialogHeader>

        <div className="p-8 overflow-y-auto flex-1">
          {/* --- HEADER: CHECKBOX & NAMA --- */}
          <div className="flex items-start gap-4 mb-6">
            <Checkbox
              checked={formData.isDone}
              onCheckedChange={(checked) =>
                setFormData((prev) => ({ ...prev, isDone: checked }))
              }
              className="h-6 w-6 mt-2 rounded-md border-2 border-slate-300 data-[state=checked]:bg-green-500"
            />
            <div className="flex-1">
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                className="text-2xl font-bold text-slate-800 border-none shadow-none focus-visible:ring-0 px-0 h-auto placeholder:text-slate-300 w-full"
                placeholder="Nama Tugas..."
              />
            </div>
          </div>

          {/* --- TOOLBAR BUTTONS --- */}
          <div className="flex items-center gap-3 mb-8">
            {/* 1. Tambah Lampiran */}
            <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 rounded-lg border-slate-200 text-slate-600 hover:bg-slate-50 gap-2 text-xs font-medium"
                >
                  <Paperclip size={14} />
                  Tambah Lampiran
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-3" align="start">
                <div className="space-y-3">
                  <h4 className="font-medium leading-none text-xs text-slate-500 uppercase">
                    URL Baru
                  </h4>
                  <div className="flex gap-2">
                    <Input
                      value={newAttachmentUrl}
                      onChange={(e) => setNewAttachmentUrl(e.target.value)}
                      placeholder="https://..."
                      className="h-8 text-xs"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleAddAttachment();
                      }}
                    />
                    <Button
                      size="sm"
                      className="h-8 w-8 p-0 bg-orange-500 hover:bg-orange-600 text-white"
                      onClick={handleAddAttachment}
                    >
                      <Plus size={14} />
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* 2. Set Tenggat */}
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className={cn(
                    "h-8 rounded-lg border-slate-200 text-slate-600 hover:bg-slate-50 gap-2 text-xs font-medium",
                    !formData.dueDate && "text-slate-400",
                  )}
                >
                  <CalendarIcon size={14} />
                  {formData.dueDate
                    ? format(formData.dueDate, "dd MMM yyyy")
                    : "Set Tenggat"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={formData.dueDate}
                  onSelect={(date) =>
                    setFormData((prev) => ({ ...prev, dueDate: date }))
                  }
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            {/* 3. Status Select */}
            <Select
              value={formData.status}
              onValueChange={(val) =>
                setFormData((prev) => ({ ...prev, status: val }))
              }
            >
              <SelectTrigger className="h-8 w-[140px] border-slate-200 bg-white text-slate-700 text-xs font-bold uppercase tracking-wide rounded-lg">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="backlog">Backlog</SelectItem>
                <SelectItem value="todo">To Do</SelectItem>
                <SelectItem value="doing">Doing</SelectItem>
                <SelectItem value="in_review">In Review</SelectItem>
                <SelectItem value="done">Done</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* --- GRID INFO (MEMBERS & DATES) --- */}
          <div className="grid grid-cols-2 gap-8 mb-8 items-start border-t border-b border-slate-50 py-6">
            {/* 1. MEMBERS SECTION (MIRIP TRELLO) */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-700">Members</span>
              <div className="flex items-center gap-2 flex-wrap">
                {/* Tampilkan Member Aktif */}
                {selectedUser && (
                  <div className="group relative">
                    <Avatar className="h-8 w-8 border border-slate-200 cursor-pointer hover:opacity-90 transition-opacity">
                      <AvatarImage src={selectedUser.avatar} className="object-cover" />
                      <AvatarFallback className="bg-orange-100 text-orange-600 font-bold text-[10px]">
                        {selectedUser.name?.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                )}

                {/* Tombol Tambah Member (+) */}
                <Popover
                  open={isMemberPopoverOpen}
                  onOpenChange={setIsMemberPopoverOpen}
                >
                  <PopoverTrigger asChild>
                    <button className="h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors">
                      <Plus size={16} />
                    </button>
                  </PopoverTrigger>

                  {/* ISI POPOVER (SEARCH & LIST) */}
                  <PopoverContent
                    className="w-[300px] p-0 shadow-xl border-slate-200"
                    align="start"
                  >
                    <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100">
                      <span className="text-sm font-semibold text-slate-700 text-center flex-1">
                        Members
                      </span>
                      <button
                        onClick={() => setIsMemberPopoverOpen(false)}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <div className="p-3">
                      <div className="relative mb-3">
                        <Input
                          placeholder="Search members"
                          className="h-8 text-sm pl-2 bg-slate-50 border-slate-200 focus-visible:ring-1 focus-visible:ring-orange-500"
                          value={memberSearch}
                          onChange={(e) => setMemberSearch(e.target.value)}
                        />
                      </div>

                      <div className="max-h-[300px] overflow-y-auto space-y-4">
                        {/* CARD MEMBERS (YANG TERPILIH) */}
                        {cardMembers.length > 0 && (
                          <div>
                            <h4 className="text-[11px] font-bold text-slate-500 uppercase mb-2">
                              Card members
                            </h4>
                            {cardMembers.map((user) => (
                              <div
                                key={user.id}
                                className="flex items-center gap-2 p-1.5 rounded-md hover:bg-slate-100 cursor-pointer bg-blue-50/50"
                                onClick={() =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    done_by: "",
                                  }))
                                } // Unassign
                                title="Klik untuk menghapus"
                              >
                                <Avatar className="h-7 w-7">
                                  <AvatarImage src={user.avatar} className="object-cover" />
                                  <AvatarFallback className="text-[9px] bg-slate-200">
                                    {user.name?.substring(0, 2)}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-sm text-slate-700 font-medium truncate flex-1">
                                  {user.name}
                                </span>
                                <X size={14} className="text-slate-400" />
                              </div>
                            ))}
                          </div>
                        )}

                        {/* BOARD MEMBERS (SISANYA) */}
                        <div>
                          <h4 className="text-[11px] font-bold text-slate-500 uppercase mb-2">
                            Board members
                          </h4>
                          {loadingUsers ? (
                            <p className="text-xs text-slate-400">Loading...</p>
                          ) : boardMembers.length > 0 ? (
                            <div className="space-y-1">
                              {boardMembers.map((user) => (
                                <div
                                  key={user.id}
                                  className="flex items-center gap-2 p-1.5 rounded-md hover:bg-slate-100 cursor-pointer"
                                  onClick={() =>
                                    setFormData((prev) => ({
                                      ...prev,
                                      done_by: String(user.id),
                                    }))
                                  } // Assign
                                >
                                  <Avatar className="h-7 w-7">
                                    <AvatarImage src={user.avatar} className="object-cover" />
                                    <AvatarFallback className="text-[9px] bg-slate-200">
                                      {user.name?.substring(0, 2)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <span className="text-sm text-slate-700 truncate">
                                    {user.name}
                                  </span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-xs text-slate-400 italic">
                              Tidak ada member lain.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* 2. DATE INFO */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-700">
                Batas Waktu
              </span>
              <div className="h-8 flex items-center">
                {formData.dueDate ? (
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-md">
                    <CalendarIcon size={14} className="text-orange-500" />
                    {format(formData.dueDate, "dd MMM yyyy")}
                  </div>
                ) : (
                  <span className="text-xs text-slate-400 italic">
                    Belum diatur
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* --- LIST LAMPIRAN --- */}
          {attachments.length > 0 && (
            <div className="mb-8 space-y-3">
              <span className="block text-xs font-bold text-slate-700">
                Attachments ({attachments.length})
              </span>
              <div className="flex flex-col gap-2">
                {attachments.map((url, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-sm transition-all group"
                  >
                    <div className="flex items-center gap-3 overflow-hidden flex-1">
                      <div className="h-8 w-8 rounded-lg bg-slate-200 flex items-center justify-center shrink-0">
                        <Paperclip size={16} className="text-slate-500" />
                      </div>
                      <div className="flex flex-col overflow-hidden">
                        <span className="text-xs font-bold text-slate-700 truncate">
                          Lampiran {index + 1}
                        </span>
                        <a
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[10px] text-slate-500 truncate hover:underline hover:text-blue-600"
                        >
                          {url}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 hover:bg-slate-200 rounded text-slate-500"
                      >
                        <ExternalLink size={14} />
                      </a>
                      <button
                        onClick={() => handleRemoveAttachment(index)}
                        className="p-1.5 hover:bg-red-100 rounded text-slate-400 hover:text-red-600"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* --- DESKRIPSI --- */}
          <div className="space-y-3 h-full">
            <span className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <AlignLeft size={14} /> Description
            </span>
            <Textarea
              value={formData.description}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              placeholder="Add a more detailed description..."
              className="min-h-[120px] resize-none bg-slate-50 border-slate-200 focus:bg-white transition-colors text-sm"
            />
          </div>
        </div>

        {/* --- FOOTER --- */}
        <DialogFooter className="p-6 pt-4 bg-white border-t border-slate-100">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
          >
            Batal
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-md"
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Menyimpan...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" /> Simpan
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
