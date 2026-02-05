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
  AlignLeft,
  Loader2,
  Plus,
  X,
  User as UserIcon,
  Trash2,
  ExternalLink,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

export function AddTaskDialog({
  open,
  onOpenChange,
  columns,
  projectId,
  userId,
  onSuccess,
}) {
  const { locale } = useLang();

  // --- STATE FORM ---
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState(null);
  const [assigneeIds, setAssigneeIds] = useState([]); // Array IDs
  const [attachments, setAttachments] = useState([]);

  // Internal UI State
  const [newAttachmentUrl, setNewAttachmentUrl] = useState("");
  const [availableUsers, setAvailableUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [memberSearch, setMemberSearch] = useState("");

  // Reset Form saat dibuka
  useEffect(() => {
    if (open) {
      setName("");
      setDescription("");
      setDueDate(null);
      setAssigneeIds([String(userId)]); // Default assign ke pembuat
      setAttachments([]);
      if (columns.length > 0) setStatus(columns[0].id);
      fetchUsers();
    }
  }, [open, userId, columns]);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await fetch(`/${locale}/api/users`);
      const json = await res.json();
      setAvailableUsers(Array.isArray(json) ? json : json.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingUsers(false);
    }
  };

  // --- HANDLERS ---
  const handleAddMember = (id) => {
    const idStr = String(id);
    if (!assigneeIds.includes(idStr)) setAssigneeIds([...assigneeIds, idStr]);
  };

  const handleRemoveMember = (id) => {
    setAssigneeIds(assigneeIds.filter((item) => item !== String(id)));
  };

  const handleAddAttachment = () => {
    if (newAttachmentUrl.trim()) {
      setAttachments([...attachments, newAttachmentUrl.trim()]);
      setNewAttachmentUrl("");
    }
  };

  const handleRemoveAttachment = (index) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!name || !status) return;
    setIsSaving(true);
    try {
      const payload = {
        name,
        projectId: Number(projectId),
        status,
        description,
        dueDate: dueDate ? dueDate.toISOString() : null,
        done_by: assigneeIds.join(","), // Simpan sebagai string comma separated
        attachment: attachments.join(","),
        isDone: status === "done" || status === "completed",
        createdAt: new Date().toISOString(),
        createdBy: Number(userId),
      };

      const res = await fetch(`/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        onSuccess();
        onOpenChange(false);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  // Filter logic untuk Member Popover
  const selectedUsers = availableUsers.filter((u) =>
    assigneeIds.includes(String(u.id)),
  );
  const boardMembers = availableUsers.filter(
    (u) =>
      !assigneeIds.includes(String(u.id)) &&
      u.name.toLowerCase().includes(memberSearch.toLowerCase()),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-white p-0 overflow-hidden rounded-2xl border-none shadow-2xl max-h-[90vh] flex flex-col font-sans">
        <DialogHeader className="p-8 pb-0">
          <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mb-2 block">
            Create New Task
          </span>
          <DialogTitle className="sr-only">Tambah Tugas Baru</DialogTitle>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-2xl font-bold text-slate-800 border-none shadow-none focus-visible:ring-0 px-0 h-auto placeholder:text-slate-300 w-full"
            placeholder="Judul Tugas..."
            autoFocus
          />
        </DialogHeader>

        <div className="p-8 overflow-y-auto flex-1">
          {/* --- TOOLBAR --- */}
          <div className="flex items-center gap-3 mb-8">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 rounded-lg border-slate-200 text-slate-600 gap-2 text-xs font-medium"
                >
                  <Paperclip size={14} /> Tambah Lampiran
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-3" align="start">
                <div className="space-y-3">
                  <h4 className="font-medium text-xs text-slate-500 uppercase">
                    URL Lampiran
                  </h4>
                  <div className="flex gap-2">
                    <Input
                      value={newAttachmentUrl}
                      onChange={(e) => setNewAttachmentUrl(e.target.value)}
                      placeholder="https://..."
                      className="h-8 text-xs"
                    />
                    <Button
                      size="sm"
                      className="h-8 bg-orange-500 hover:bg-orange-600"
                      onClick={handleAddAttachment}
                    >
                      <Plus size={14} />
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className={cn(
                    "h-8 rounded-lg border-slate-200 text-slate-600 gap-2 text-xs font-medium",
                    !dueDate && "text-slate-400",
                  )}
                >
                  <CalendarIcon size={14} />{" "}
                  {dueDate ? format(dueDate, "dd MMM yyyy") : "Set Tenggat"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={dueDate}
                  onSelect={setDueDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="h-8 w-[140px] border-slate-200 bg-white text-slate-700 text-xs font-bold uppercase tracking-wide rounded-lg">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {columns.map((col) => (
                  <SelectItem key={col.id} value={col.id}>
                    {col.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* --- INFO GRID --- */}
          <div className="grid grid-cols-2 gap-8 mb-8 items-start border-t border-b border-slate-50 py-6">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-700">Members</span>
              <div className="flex items-center gap-2 flex-wrap">
                {selectedUsers.map((user) => (
                  <Avatar
                    key={user.id}
                    className="h-8 w-8 border border-slate-200"
                  >
                    <AvatarImage src={user.avatar} className="object-cover" />
                    <AvatarFallback className="bg-orange-100 text-orange-600 font-bold text-[10px]">
                      {user.name?.substring(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                ))}
                <Popover>
                  <PopoverTrigger asChild>
                    <button className="h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600">
                      <Plus size={16} />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[300px] p-0" align="start">
                    <div className="p-3 border-b border-slate-100 text-sm font-bold text-slate-700 text-center">
                      Members
                    </div>
                    <div className="p-3">
                      <Input
                        placeholder="Search members"
                        className="h-8 text-sm mb-3"
                        value={memberSearch}
                        onChange={(e) => setMemberSearch(e.target.value)}
                      />
                      <div className="max-h-[250px] overflow-y-auto space-y-4">
                        {selectedUsers.length > 0 && (
                          <div>
                            <h4 className="text-[11px] font-bold text-slate-500 uppercase mb-2">
                              Card members
                            </h4>
                            {selectedUsers.map((user) => (
                              <div
                                key={user.id}
                                className="flex items-center gap-2 p-1.5 rounded-md bg-blue-50/50 cursor-pointer"
                                onClick={() => handleRemoveMember(user.id)}
                              >
                                <Avatar className="h-6 w-6">
                                  <AvatarImage src={user.avatar} className="object-cover" />
                                  <AvatarFallback className="text-[9px]">
                                    {user.name?.substring(0, 2)}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-sm flex-1">
                                  {user.name}
                                </span>
                                <X size={12} className="text-slate-400" />
                              </div>
                            ))}
                          </div>
                        )}
                        <div>
                          <h4 className="text-[11px] font-bold text-slate-500 uppercase mb-2">
                            Board members
                          </h4>
                          {boardMembers.map((user) => (
                            <div
                              key={user.id}
                              className="flex items-center gap-2 p-1.5 rounded-md hover:bg-slate-100 cursor-pointer"
                              onClick={() => handleAddMember(user.id)}
                            >
                              <Avatar className="h-6 w-6">
                                <AvatarImage src={user.avatar} className="object-cover" />
                                <AvatarFallback className="text-[9px]">
                                  {user.name?.substring(0, 2)}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm">{user.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-700">
                Batas Waktu
              </span>
              <div className="h-8 flex items-center">
                {dueDate ? (
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-md">
                    <CalendarIcon size={14} className="text-orange-500" />{" "}
                    {format(dueDate, "dd MMM yyyy")}
                  </div>
                ) : (
                  <span className="text-xs text-slate-400 italic">
                    Belum diatur
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* --- LAMPIRAN LIST --- */}
          {attachments.length > 0 && (
            <div className="mb-8 space-y-3">
              <span className="block text-xs font-bold text-slate-700">
                Attachments ({attachments.length})
              </span>
              <div className="flex flex-col gap-2">
                {attachments.map((url, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 group"
                  >
                    <div className="flex items-center gap-3 truncate">
                      <Paperclip size={16} className="text-slate-500" />
                      <span className="text-xs font-semibold truncate">
                        {url}
                      </span>
                    </div>
                    <button
                      onClick={() => handleRemoveAttachment(index)}
                      className="text-slate-400 hover:text-red-600"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* --- DESKRIPSI --- */}
          <div className="space-y-3">
            <span className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <AlignLeft size={14} /> Description
            </span>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a more detailed description..."
              className="min-h-[120px] resize-none bg-slate-50 border-slate-200 focus:bg-white text-sm"
            />
          </div>
        </div>

        <DialogFooter className="p-6 pt-4 bg-white border-t border-slate-100">
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
          >
            Batal
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSaving || !name}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-md"
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Menyimpan...
              </>
            ) : (
              "Simpan Tugas"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
