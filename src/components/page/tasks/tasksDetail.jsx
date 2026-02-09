"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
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
import { Label } from "@/components/ui/label";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  Link as LinkIcon,
  FileText,
  UploadCloud,
  MoreHorizontal,
  Pencil,
  CheckSquare,
  Square,
  Check,
  Archive,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

// Dummy columns untuk Select Status (sesuai TaskPage)
const STATIC_COLUMNS = [
  { id: "backlog", title: "Backlog" },
  { id: "todo", title: "To Do" },
  { id: "doing", title: "Doing" },
  { id: "in_review", title: "In Review" },
  { id: "done", title: "Done" },
];

export function TaskDetailDialog({ task, open, onOpenChange, onUpdate }) {
  const { locale } = useLang();
  const itemInputRef = useRef(null);

  // --- STATE CORE FORM ---
  const [taskId, setTaskId] = useState(null);
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [isDone, setIsDone] = useState(false);
  const [assigneeIds, setAssigneeIds] = useState([]); // Array ID
  const [dueDate, setDueDate] = useState(null);
  const [description, setDescription] = useState("");

  // --- STATE CHECKLIST ---
  const [checklists, setChecklists] = useState([]);
  const [activeChecklistId, setActiveChecklistId] = useState(null);
  const [newItemText, setNewItemText] = useState("");
  const [newChecklistTitle, setNewChecklistTitle] = useState("");
  const [isChecklistPopoverOpen, setIsChecklistPopoverOpen] = useState(false);

  // --- STATE ATTACHMENTS (NEW STRUCTURE) ---
  const [attachments, setAttachments] = useState([]); // [{type, value, name, file?}]
  const [isAttachPopoverOpen, setIsAttachPopoverOpen] = useState(false);
  const [attachTab, setAttachTab] = useState("link");
  const [editingAttachmentIndex, setEditingAttachmentIndex] = useState(null);
  const [attachLinkUrl, setAttachLinkUrl] = useState("");
  const [attachFileObj, setAttachFileObj] = useState(null);
  const [attachDisplayName, setAttachDisplayName] = useState("");

  // --- STATE UI & DATA ---
  const [availableUsers, setAvailableUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isMemberPopoverOpen, setIsMemberPopoverOpen] = useState(false);
  const [memberSearch, setMemberSearch] = useState("");

  // --- EFFECT: LOAD TASK DATA ---
  useEffect(() => {
    if (task) {
      setTaskId(task.id);
      setName(task.name || "");
      setStatus(task.status || "todo");
      setIsDone(task.isDone || false);

      const initialDoneBy = task.done_by ? String(task.done_by) : "";
      setAssigneeIds(
        initialDoneBy
          ? initialDoneBy.split(",").map((id) => String(id).trim())
          : [],
      );

      setDueDate(task.dueDate ? new Date(task.dueDate) : null);
      setDescription(task.description || "");

      // PARSE ATTACHMENTS
      if (task.attachment) {
        const urls = task.attachment.includes(",")
          ? task.attachment.split(",")
          : [task.attachment];

        const parsedAttachments = urls
          .filter((a) => a.trim() !== "")
          .map((url, index) => ({
            type: url.startsWith("http") ? "link" : "file",
            value: url,
            name: url.length > 50 ? `${url.substring(0, 47)}...` : url,
            file: null,
          }));

        setAttachments(parsedAttachments);
      } else {
        setAttachments([]);
      }

      // PARSE CHECKLISTS
      if (task.checklists) {
        try {
          const parsedChecklists = JSON.parse(task.checklists);
          setChecklists(
            Array.isArray(parsedChecklists) ? parsedChecklists : [],
          );
        } catch (e) {
          console.error("Gagal parsing checklist:", e);
          setChecklists([]);
        }
      } else {
        setChecklists([]);
      }

      // Reset UI states
      resetAttachmentForm();
      setActiveChecklistId(null);
      setNewItemText("");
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

  // --- HANDLERS MEMBER ---
  const handleAssignUser = (id) => setDoneBy(String(id));
  const handleUnassignUser = () => setDoneBy("");

  const handleAddMember = (id) => {
    const idStr = String(id);
    if (!assigneeIds.includes(idStr)) setAssigneeIds([...assigneeIds, idStr]);
  };

  const handleRemoveMember = (id) => {
    setAssigneeIds(assigneeIds.filter((item) => item !== String(id)));
  };

  // --- HANDLERS CHECKLIST ---
  const handleAddChecklist = () => {
    if (!newChecklistTitle.trim()) return;
    const newChecklist = {
      id: Date.now(),
      title: newChecklistTitle,
      items: [],
    };
    setChecklists([...checklists, newChecklist]);
    setNewChecklistTitle("");
    setIsChecklistPopoverOpen(false);
  };
  const handleDeleteChecklist = (id) =>
    setChecklists(checklists.filter((cl) => cl.id !== id));

  const handleToggleSubItem = (clId, itemId) => {
    setChecklists((prev) =>
      prev.map((cl) => {
        if (cl.id === clId) {
          return {
            ...cl,
            items: cl.items.map((item) =>
              item.id === itemId
                ? { ...item, isChecked: !item.isChecked }
                : item,
            ),
          };
        }
        return cl;
      }),
    );
  };

  const handleSaveSubItem = (checklistId) => {
    const text = newItemText.trim();
    if (!text) {
      setActiveChecklistId(null);
      setNewItemText("");
      return;
    }
    setChecklists((prev) =>
      prev.map((cl) => {
        if (cl.id === checklistId) {
          return {
            ...cl,
            items: [
              ...cl.items,
              { id: Date.now(), text: text, isChecked: false },
            ],
          };
        }
        return cl;
      }),
    );
    setNewItemText("");
    if (itemInputRef.current) itemInputRef.current.focus();
  };

  const handleActivateNewItem = (checklistId) => {
    setActiveChecklistId(checklistId);
    setNewItemText("");
    setTimeout(() => {
      if (itemInputRef.current) itemInputRef.current.focus();
    }, 0);
  };

  // --- HANDLERS ATTACHMENTS ---
  const resetAttachmentForm = () => {
    setAttachLinkUrl("");
    setAttachFileObj(null);
    setAttachDisplayName("");
    setAttachTab("link");
    setEditingAttachmentIndex(null);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAttachFileObj(e.target.files[0]);
      if (!attachDisplayName) setAttachDisplayName(e.target.files[0].name);
    }
  };

  const handleInsertAttachment = () => {
    let newAttach = null;
    if (attachTab === "link") {
      if (!attachLinkUrl.trim()) return;
      newAttach = {
        type: "link",
        value: attachLinkUrl.trim(),
        name: attachDisplayName.trim() || attachLinkUrl.trim(),
      };
    } else {
      if (!attachFileObj && editingAttachmentIndex === null) return;
      newAttach = {
        type: "file",
        value: attachFileObj ? URL.createObjectURL(attachFileObj) : "",
        file: attachFileObj,
        name:
          attachDisplayName.trim() ||
          (attachFileObj ? attachFileObj.name : "File"),
      };
    }

    if (newAttach) {
      if (editingAttachmentIndex !== null) {
        const updatedAttachments = [...attachments];
        updatedAttachments[editingAttachmentIndex] = newAttach;
        setAttachments(updatedAttachments);
      } else {
        setAttachments([...attachments, newAttach]);
      }
    }
    setIsAttachPopoverOpen(false);
    resetAttachmentForm();
  };

  const handleEditAttachment = (index) => {
    const att = attachments[index];
    setAttachTab(att.type);
    setAttachDisplayName(att.name);
    if (att.type === "link") {
      setAttachLinkUrl(att.value);
      setAttachFileObj(null);
    } else {
      setAttachFileObj(att.file);
      setAttachLinkUrl("");
    }
    setEditingAttachmentIndex(index);
    setIsAttachPopoverOpen(true);
  };

  const handleRemoveAttachment = (index) =>
    setAttachments(attachments.filter((_, i) => i !== index));

  // --- SAVE HANDLER ---
  const handleSave = async () => {
    if (!taskId) return;
    setIsSaving(true);
    try {
      const attachmentString = attachments.map((a) => a.value).join(",");
      const checkListString = JSON.stringify(checklists);

      const doneByString = assigneeIds.join(",");

      const payload = {
        name,
        status,
        isDone,
        done_by: doneByString,
        dueDate: dueDate ? dueDate.toISOString() : null,
        description,
        attachment: attachmentString,
        checklists: checkListString,
      };

      const res = await fetch(`/${locale}/api/tasks/${taskId}`, {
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

  // --- UI LOGIC ---
  const selectedUsers = availableUsers.filter((u) =>
    assigneeIds.includes(String(u.id)),
  );
  const filteredUsers = availableUsers.filter((u) =>
    u.name.toLowerCase().includes(memberSearch.toLowerCase()),
  );
  const boardMembers = filteredUsers.filter(
    (u) => !assigneeIds.includes(String(u.id)),
  );
  const hasDueDate = dueDate !== null; // Check untuk Date Info

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-white p-0 overflow-hidden rounded-2xl border-none shadow-2xl max-h-[90vh] flex flex-col font-sans">
        {/* --- HEADER (JUDUL & EDIT) --- */}
        <DialogHeader className="p-8 pb-0">
          <DialogTitle className="sr-only">Edit Tugas: {name}</DialogTitle>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-2xl font-bold text-slate-800 border-none shadow-none focus-visible:ring-0 px-0 h-auto placeholder:text-slate-300 w-full"
            placeholder="Judul Tugas..."
          />
        </DialogHeader>

        <div className="p-8 overflow-y-auto flex-1">
          {/* CHECKBOX DONE */}
          <div className="flex items-center gap-2 mb-6 justify-between">
            <div className="flex items-center gap-2">
              <Checkbox
                checked={isDone}
                onCheckedChange={setIsDone}
                className="h-5 w-5 rounded-md border-2 border-slate-300 data-[state=checked]:bg-green-500"
              />
              <span className="text-sm font-medium text-slate-700">
                {isDone ? "Task Completed" : "Mark as Done"}
              </span>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="h-8 w-8 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors focus:outline-none">
                  <MoreHorizontal size={16} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32">
                <DropdownMenuItem
                  onClick={() => handleEditAttachment(index)}
                  className="text-xs cursor-pointer"
                >
                  <Archive className="mr-2 h-3 w-3" /> Archive
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* --- TOOLBAR BUTTONS --- */}
          <div className="flex items-center gap-3 mb-8 flex-wrap">
            {/* 1. Tambah Lampiran (Popover Baru) */}
            <Popover
              open={isAttachPopoverOpen}
              onOpenChange={(v) => {
                setIsAttachPopoverOpen(v);
                if (!v) resetAttachmentForm();
              }}
            >
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 rounded-lg border-slate-200 text-slate-600 gap-2 text-xs font-medium hover:text-orange-600 hover:border-orange-200"
                >
                  <Paperclip size={14} /> Lampiran
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="w-80 p-0 overflow-hidden rounded-xl shadow-xl"
                align="start"
                sideOffset={8}
              >
                {/* Header Tab Attachment */}
                <div className="flex border-b border-slate-100 bg-slate-50">
                  <button
                    onClick={() => setAttachTab("link")}
                    className={cn(
                      "flex-1 py-2.5 text-xs font-semibold text-center",
                      attachTab === "link"
                        ? "bg-white text-orange-600 border-b-2 border-orange-500"
                        : "text-slate-500 hover:bg-slate-100",
                    )}
                  >
                    Link / Tautan
                  </button>
                  <button
                    onClick={() => setAttachTab("file")}
                    className={cn(
                      "flex-1 py-2.5 text-xs font-semibold text-center",
                      attachTab === "file"
                        ? "bg-white text-orange-600 border-b-2 border-orange-500"
                        : "text-slate-500 hover:bg-slate-100",
                    )}
                  >
                    Upload File
                  </button>
                </div>
                {/* Body Form Attachment */}
                <div className="p-4 space-y-4 bg-white">
                  {attachTab === "link" ? (
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <Label className="text-[10px] uppercase font-bold text-slate-500">
                          URL Tautan
                        </Label>
                        <Input
                          placeholder="https://..."
                          className="h-8 text-xs bg-slate-50"
                          value={attachLinkUrl}
                          onChange={(e) => setAttachLinkUrl(e.target.value)}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[10px] uppercase font-bold text-slate-500">
                          Judul Tautan (Opsional)
                        </Label>
                        <Input
                          placeholder="Contoh: Desain Figma"
                          className="h-8 text-xs bg-slate-50"
                          value={attachDisplayName}
                          onChange={(e) => setAttachDisplayName(e.target.value)}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="border-2 border-dashed border-slate-200 rounded-lg p-4 flex flex-col items-center justify-center gap-2 bg-slate-50 relative">
                        <input
                          type="file"
                          className="absolute inset-0 opacity-0 cursor-pointer"
                          onChange={handleFileChange}
                        />
                        <UploadCloud className="text-orange-400 h-6 w-6" />
                        <span className="text-xs text-slate-500 truncate max-w-[200px]">
                          {attachFileObj ? attachFileObj.name : "Pilih file"}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[10px] uppercase font-bold text-slate-500">
                          Nama File (Opsional)
                        </Label>
                        <Input
                          placeholder="Nama tampilan file..."
                          className="h-8 text-xs bg-slate-50"
                          value={attachDisplayName}
                          onChange={(e) => setAttachDisplayName(e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                  <div className="flex items-center justify-end gap-2 pt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsAttachPopoverOpen(false)}
                      className="h-8 text-xs text-slate-500"
                    >
                      Batal
                    </Button>
                    <Button
                      size="sm"
                      className="h-8 text-xs bg-orange-500 hover:bg-orange-600"
                      onClick={handleInsertAttachment}
                      disabled={
                        attachTab === "link" ? !attachLinkUrl : !attachFileObj
                      }
                    >
                      {editingAttachmentIndex !== null ? "Update" : "Insert"}
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* 2. BUTTON CHECKLIST */}
            <Popover
              open={isChecklistPopoverOpen}
              onOpenChange={setIsChecklistPopoverOpen}
            >
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 rounded-lg border-slate-200 text-slate-600 gap-2 text-xs font-medium hover:text-orange-600 hover:border-orange-200"
                >
                  <CheckSquare size={14} /> Checklist
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="w-72 p-4 rounded-xl shadow-xl"
                align="start"
                sideOffset={8}
              >
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-700 text-center border-b border-slate-100 pb-2">
                    Add Checklist
                  </h4>
                  <Input
                    placeholder="Checklist"
                    className="h-8 text-xs bg-slate-50"
                    value={newChecklistTitle}
                    onChange={(e) => setNewChecklistTitle(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddChecklist()}
                    autoFocus
                  />
                  <div className="space-y-1 mt-2">
                    <Label className="text-[10px] uppercase font-bold text-slate-500">
                      Copy from... (Optional)
                    </Label>
                    <Select>
                      <SelectTrigger className="h-8 text-xs bg-slate-50">
                        <SelectValue placeholder="Select a checklist..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="template-1">
                          Development Steps
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    size="sm"
                    className="w-full h-8 text-xs bg-orange-500 hover:bg-orange-600 mt-3"
                    onClick={handleAddChecklist}
                  >
                    Add
                  </Button>
                </div>
              </PopoverContent>
            </Popover>

            {/* 3. Set Tenggat (HANYA muncul jika DUE DATE belum ada) */}
            {!hasDueDate && (
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 rounded-lg border-slate-200 text-slate-600 gap-2 text-xs font-medium"
                  >
                    <CalendarIcon size={14} /> Tanggal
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
            )}

            {/* 4. Status Select */}
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="h-8 w-[140px] data-[size=default]:h-8 border-slate-200 bg-white text-slate-700 text-xs font-bold uppercase tracking-wide rounded-lg">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {STATIC_COLUMNS.map((col) => (
                  <SelectItem key={col.id} value={col.id}>
                    {col.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* --- GRID INFO (MEMBERS & DATES) --- */}
          {/* Catatan: Di TaskDetail, kita tidak bisa mengguakan 2 kolom jika hanya ada 1 item yang muncul.
             Kita buat layout yang mendukung dua kolom HANYA jika ada tanggal. */}
          <div className="grid grid-cols-2 gap-8 mb-8 items-start border-t border-b border-slate-50 py-6">
            {/* 1. MEMBERS SECTION */}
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
                <Popover
                  open={isMemberPopoverOpen}
                  onOpenChange={setIsMemberPopoverOpen}
                >
                  <PopoverTrigger asChild>
                    <button className="h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors">
                      <Plus size={16} />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-[300px] p-0 shadow-xl border-slate-200"
                    align="start"
                  >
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
                      <div className="max-h-[300px] overflow-y-auto space-y-4 mt-3">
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
                                  <AvatarImage
                                    src={user.avatar}
                                    className="object-cover"
                                  />
                                  <AvatarFallback className="text-[9px]">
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
                        <div>
                          <h4 className="text-[11px] font-bold text-slate-500 uppercase mb-2">
                            Board members
                          </h4>
                          {boardMembers.length > 0 ? (
                            <div className="space-y-1">
                              {boardMembers.map((user) => (
                                <div
                                  key={user.id}
                                  className="flex items-center gap-2 p-1.5 rounded-md hover:bg-slate-100 cursor-pointer"
                                  onClick={() => handleAddMember(user.id)}
                                >
                                  <Avatar className="h-6 w-6">
                                    <AvatarImage
                                      src={user.avatar}
                                      className="object-cover"
                                    />
                                    <AvatarFallback className="text-[9px]">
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

            {/* 2. DATE INFO (HANYA MUNCUL JIKA DUE DATE ada) */}
            {hasDueDate && (
              <div className="flex flex-col gap-2 animate-in fade-in zoom-in-95 duration-200">
                <span className="text-xs font-bold text-slate-700 mb-1">
                  Batas Waktu
                </span>
                <div className="h-8 flex items-center gap-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <div className="cursor-pointer hover:bg-slate-200 transition-colors flex items-center gap-2 text-sm font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200">
                        <CalendarIcon size={14} className="text-orange-500" />
                        {format(dueDate, "dd MMM yyyy")}
                      </div>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={dueDate}
                        onSelect={setDueDate}
                        initialFocus
                      />
                      <div className="flex w-full items-end">
                        <div className="p-1 border-t border-slate-100 w-full">
                          <Button
                            variant="ghost"
                            className="w-full text-xs text-orange-500 hover:text-orange-600 hover:bg-orange-50 h-8"
                            onClick={() => setDueDate(null)}
                          >
                            Simpan
                          </Button>
                        </div>
                        <div className="p-1 border-t border-slate-100 w-full">
                          <Button
                            variant="ghost"
                            className="w-full text-xs text-red-500 hover:text-red-600 hover:bg-red-50 h-8"
                            onClick={() => setDueDate(null)}
                          >
                            Hapus
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            )}
          </div>

          {/* --- LIST LAMPIRAN --- */}
          {attachments.length > 0 && (
            <div className="mb-8 space-y-3">
              <span className="block text-xs font-bold text-slate-700">
                Attachments ({attachments.length})
              </span>
              <div className="grid grid-cols-1 gap-3">
                {attachments.map((att, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-1 px-2 rounded-xl border border-slate-200 bg-slate-50 group hover:border-orange-200 transition-colors"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div
                        className={cn(
                          "h-5 w-5 rounded-lg flex items-center justify-center shrink-0",
                          att.type === "file"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-purple-100 text-purple-600",
                        )}
                      >
                        {att.type === "file" ? (
                          <FileText size={10} />
                        ) : (
                          <LinkIcon size={10} />
                        )}
                      </div>
                      <div className="flex flex-col overflow-hidden">
                        <span className="text-sm font-bold text-slate-700 truncate">
                          {att.name}
                        </span>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="h-8 w-8 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors focus:outline-none">
                          <MoreHorizontal size={16} />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-32">
                        <DropdownMenuItem
                          onClick={() => handleEditAttachment(index)}
                          className="text-xs cursor-pointer"
                        >
                          <Pencil className="mr-2 h-3 w-3" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleRemoveAttachment(index)}
                          className="text-xs text-red-600 cursor-pointer focus:text-red-600"
                        >
                          <Trash2 className="mr-2 h-3 w-3" /> Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
              className="min-h-auto max-h-[300px] resize-none bg-slate-50 border-slate-200 focus:bg-white text-sm"
            />
          </div>

          {/* --- LIST CHECKLIST --- */}
          {checklists.length > 0 && (
            <div className="mt-8 space-y-6">
              {checklists.map((checklist) => (
                <div key={checklist.id} className="group">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <CheckSquare size={16} className="text-slate-700" />
                      <h4 className="font-bold text-slate-800 text-sm">
                        {checklist.title}
                      </h4>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 text-xs text-slate-400 hover:bg-slate-100 hover:text-red-500 px-2"
                      onClick={() => handleDeleteChecklist(checklist.id)}
                    >
                      Delete
                    </Button>
                  </div>

                  {/* Progress Bar */}
                  <div className="flex items-center gap-3 mb-3 pl-0">
                    <span className="text-[10px] text-slate-500 w-8 text-right">
                      {checklist.items.length > 0
                        ? `${Math.round((checklist.items.filter((i) => i.isChecked).length / checklist.items.length) * 100)}%`
                        : "0%"}
                    </span>
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500 transition-all duration-300"
                        style={{
                          width: `${checklist.items.length > 0 ? (checklist.items.filter((i) => i.isChecked).length / checklist.items.length) * 100 : 0}%`,
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* List Sub-Items */}
                  <div className="space-y-1 mb-2">
                    {checklist.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start gap-3 pl-1 py-1 group/item hover:bg-slate-50 rounded transition-colors"
                      >
                        <button
                          onClick={() =>
                            handleToggleSubItem(checklist.id, item.id)
                          }
                          className="shrink-0 pt-0.5"
                        >
                          {item.isChecked ? (
                            <CheckSquare size={16} className="text-green-500" />
                          ) : (
                            <Square
                              size={16}
                              className="text-slate-300 hover:text-slate-500"
                            />
                          )}
                        </button>
                        <span
                          className={cn(
                            "text-sm text-slate-600 flex-1 pt-0.5",
                            item.isChecked && "line-through text-slate-400",
                          )}
                        >
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Input Sub-Item atau Tombol Add */}
                  <div className="pl-0">
                    {activeChecklistId === checklist.id ? (
                      <div className="flex items-start gap-3 pl-1 animate-in fade-in slide-in-from-top-1 duration-200">
                        <Square
                          size={16}
                          className="text-slate-302 mt-2.5 shrink-0"
                        />
                        <div className="flex-1 space-y-2">
                          <Textarea
                            ref={
                              activeChecklistId === checklist.id
                                ? itemInputRef
                                : null
                            }
                            value={newItemText}
                            onChange={(e) => setNewItemText(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSaveSubItem(checklist.id);
                              }
                              if (e.key === "Escape") {
                                setActiveChecklistId(null);
                                setNewItemText("");
                              }
                            }}
                            onBlur={() => {
                              if (newItemText.trim()) {
                                handleSaveSubItem(checklist.id);
                              } else {
                                setActiveChecklistId(null);
                              }
                            }}
                            placeholder="Tambahkan detail item..."
                            className="min-h-[60px] text-sm bg-white border-slate-300 focus-visible:ring-orange-500"
                          />
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              className="bg-orange-500 hover:bg-orange-600 h-8 text-xs"
                              onClick={() => handleSaveSubItem(checklist.id)}
                            >
                              Save
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 text-xs"
                              onClick={() => {
                                setActiveChecklistId(null);
                                setNewItemText("");
                              }}
                            >
                              Batal
                            </Button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Button
                        variant="secondary"
                        size="sm"
                        className="h-8 text-xs bg-slate-100 text-slate-600 hover:bg-slate-200 ml-6"
                        onClick={() => handleActivateNewItem(checklist.id)}
                      >
                        Add an item
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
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
