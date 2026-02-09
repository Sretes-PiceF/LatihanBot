"use client";

import React, { useState, useRef, useEffect } from "react";
import { Droppable } from "@hello-pangea/dnd";
import { Plus, X, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TaskCard } from "./taskCard";
import { Input } from "@/components/ui/input";

export function KanbanColumn({
  title,
  status,
  tasks,
  color,
  onCardClick,
  onQuickAdd,
}) {
  const [isAdding, setIsAdding] = useState(false);
  const [titleInput, setTitleInput] = useState("");
  const inputRef = useRef(null);

  // Filter tugas berdasarkan status kolom ini
  const columnTasks = React.useMemo(() => {
    return tasks
      .filter(
        (t) => String(t.status).toLowerCase() === String(status).toLowerCase(),
      )
      .sort((a, b) => (a.position || 0) - (b.position || 0));
  }, [tasks, status]);

  useEffect(() => {
    if (isAdding && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isAdding]);

  const handleConfirm = () => {
    if (titleInput.trim()) {
      onQuickAdd(titleInput, status);
      setTitleInput("");
      setIsAdding(false);
    } else {
      setIsAdding(false);
    }
  };

  return (
    <div
      className={`bg-slate-200/60 p-3 rounded-xl border bg-white border-t-orange-500 w-[300px] shrink-0 flex flex-col gap-3 max-h-[80vh] border-t-4`}
    >
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-slate-700 text-xs uppercase tracking-widest">
            {title}
          </h3>
          <Badge
            variant="secondary"
            className="bg-slate-200 text-slate-600 font-bold px-2 h-5 text-[10px]"
          >
            {columnTasks.length}
          </Badge>
        </div>
        <Plus
          size={16}
          className="text-slate-400 cursor-pointer hover:text-orange-500"
          onClick={() => setIsAdding(true)}
        />
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className={`flex-1 flex flex-col gap-3 overflow-y-auto min-h-[50px] rounded-lg transition-colors ${
              snapshot.isDraggingOver ? "bg-slate-300/40" : ""
            }`}
          >
            {columnTasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                onCardClick={onCardClick}
              />
            ))}
            {provided.placeholder}

            {/* INPUT CARD BARU (QUICK ADD) */}
            {isAdding && (
              <div className="bg-white p-3 rounded-lg border border-orange-300 shadow-md animate-in fade-in zoom-in-95 duration-200">
                <Input
                  ref={inputRef}
                  placeholder="Judul tugas..."
                  className="h-8 text-xs border-none bg-slate-50 focus-visible:ring-1 focus-visible:ring-orange-500 mb-2"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleConfirm();
                    if (e.key === "Escape") setIsAdding(false);
                  }}
                  onBlur={() => {
                    if (!titleInput.trim()) setIsAdding(false);
                  }}
                />
                <div className="flex items-center justify-end gap-1">
                  <button
                    onClick={() => setIsAdding(false)}
                    className="p-1 text-slate-400 hover:text-red-500"
                  >
                    <X size={14} />
                  </button>
                  <button
                    onClick={handleConfirm}
                    className="p-1 text-orange-500 hover:bg-orange-50 rounded"
                  >
                    <Check size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </Droppable>

      {!isAdding && (
        <div
          onClick={() => setIsAdding(true)}
          className="px-1 py-1 text-[11px] text-slate-500 hover:text-orange-500 cursor-pointer flex items-center gap-2 font-medium transition-colors"
        >
          <Plus size={14} /> Add task
        </div>
      )}
    </div>
  );
}
