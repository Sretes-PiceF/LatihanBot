"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Archive, RotateCcw, Search, Trash2 } from "lucide-react";

export function ArchiveDialog({ open, onOpenChange, tasks, onRestore }) {
  const [searchTerm, setSearchTerm] = useState("");

  const archivedTasks = tasks.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-white p-0 overflow-hidden rounded-xl border-none shadow-2xl">
        <DialogHeader className="bg-slate-50 p-6 border-b border-slate-100">
          <div className="flex items-center gap-2 mb-1">
            <Archive className="text-zinc-500 h-5 w-5" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Arsip Tugas
            </span>
          </div>
          <DialogTitle className="text-xl font-extrabold text-slate-800">
            Tugas Terarsip
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            Daftar tugas yang telah diarsipkan. Anda dapat memulihkannya kembali
            ke papan utama.
          </DialogDescription>
        </DialogHeader>

        <div className="p-4 bg-white">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Cari di arsip..."
              className="pl-9 h-9 border-slate-200 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="rounded-md border border-slate-100 max-h-[400px] overflow-y-auto">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="text-[11px] font-bold uppercase">
                    Nama Tugas
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase">
                    Anggota
                  </TableHead>
                  <TableHead className="text-[11px] font-bold uppercase">
                    Tanggal
                  </TableHead>
                  <TableHead className="text-right text-[11px] font-bold uppercase">
                    Aksi
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {archivedTasks.length > 0 ? (
                  archivedTasks.map((task) => (
                    <TableRow key={task.id} className="group">
                      <TableCell className="font-medium text-slate-700 text-sm">
                        {task.name}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={task.assignee?.avatar} />
                            <AvatarFallback className="text-[8px] bg-slate-100">
                              {task.assignee?.name?.substring(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      </TableCell>
                      <TableCell className="text-[11px] text-slate-500">
                        {format(new Date(task.dueDate), "dd MMM yyyy")}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2 text-blue-600 hover:bg-blue-50"
                            onClick={() => onRestore(task.id)}
                          >
                            <RotateCcw size={14} className="mr-1" />
                            <span className="text-[10px] font-bold uppercase">
                              Pulihkan
                            </span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center py-10 text-slate-400 text-sm italic"
                    >
                      Tidak ada tugas di arsip.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
