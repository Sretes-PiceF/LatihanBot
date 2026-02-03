"use client";

import React from "react";
import { Droppable } from "@hello-pangea/dnd";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TaskCard } from "./taskCard";

export function KanbanColumn({ title, status, tasks, color, onCardClick }) {
  const target = status.toLowerCase().replace(/_/g, " ");
  const columnTasks = tasks.filter(
    (t) => (t.status || "").toLowerCase().replace(/_/g, " ") === target,
  );

  return (
    <div
      className={`bg-slate-200/60 p-3 rounded-xl border border-slate-200 w-[300px] shrink-0 flex flex-col gap-3 max-h-[80vh] ${color} border-t-4`}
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
        />
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className={`flex-1 flex flex-col gap-3 overflow-y-auto min-h-[100px] rounded-lg transition-colors ${snapshot.isDraggingOver ? "bg-slate-300/40" : ""}`}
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
          </div>
        )}
      </Droppable>

      <div className="px-1 py-1 text-[11px] text-slate-500 hover:text-orange-500 cursor-pointer flex items-center gap-2 font-medium">
        <Plus size={14} /> Add a card
      </div>
    </div>
  );
}
