"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Archive, Search, X, ChevronLeft } from "lucide-react";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";
import { TaskCard } from "./taskCard";

export function ArchiveDialog({
  open,
  onOpenChange,
  tasks,
  onRestore,
  onCardClick,
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const archivedTasks = tasks.filter(
    (t) =>
      t.status === "archived" &&
      t.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* max-w-[400px] supaya lebar dialog pas untuk tampilan list ke bawah */}
      <DialogContent className="max-w-[400px] p-0 overflow-hidden rounded-xl border-none shadow-2xl flex flex-col max-h-[90vh]">
        {/* HEADER */}
        <DialogHeader className="bg-slate-50 p-4 border-b border-slate-100 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ChevronLeft className="h-5 w-5 text-slate-500 cursor-pointer" />
              <DialogTitle className="text-sm font-bold text-slate-700">
                Archived items
              </DialogTitle>
            </div>
          </div>
        </DialogHeader>

        {/* SEARCH AREA */}
        <div className="p-3 bg-slate-50 border-b border-slate-100 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search"
              className="pl-9 h-9 text-sm bg-white border-slate-200 focus-visible:ring-orange-500 shadow-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* CONTENT AREA - LIST VERTIKAL */}
        <div className="flex-1 overflow-y-auto p-4 bg-[#F1F2F4]">
          {archivedTasks.length > 0 ? (
            <DragDropContext onDragEnd={() => {}}>
              <Droppable droppableId="archive-list" isDropDisabled={true}>
                {(provided) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="flex flex-col gap-4" // INI YANG BUAT DATA TURUN KE BAWAH
                  >
                    {archivedTasks.map((task, index) => (
                      <div key={task.id} className="flex flex-col gap-1 group">
                        {/* TASKCARD ASLIMU */}
                        <TaskCard
                          task={task}
                          index={index}
                          onCardClick={onCardClick}
                        />

                        {/* ACTION BUTTONS SESUAI GAMBAR */}
                        <div className="flex items-center gap-2 px-1 text-[12px] text-slate-500 font-medium">
                          <button
                            onClick={() => onRestore(task.id)}
                            className="hover:text-slate-800 underline-offset-2 hover:underline"
                          >
                            Restore
                          </button>
                          <span>•</span>
                          <button className="hover:text-red-600 underline-offset-2 hover:underline">
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          ) : (
            <div className="h-full min-h-[200px] flex flex-col items-center justify-center text-center">
              <Archive className="h-10 w-10 text-slate-300 mb-2" />
              <p className="text-sm font-medium text-slate-400">
                No archived items
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
