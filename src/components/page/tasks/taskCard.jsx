"use client";

import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import { format } from "date-fns";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function TaskCard({ task, index, onCardClick }) {
  // task.assignee sudah diisi di parent (TasksPage) lewat API Users
  const assignee = task.assignee || {};

  return (
    <Draggable draggableId={String(task.id)} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onCardClick(task)}
        >
          <Card
            className={`border-slate-200 shadow-sm hover:border-orange-200 transition-all cursor-grab active:cursor-grabbing group bg-white rounded-lg overflow-hidden py-0 ${
              snapshot.isDragging ? "shadow-2xl rotate-2" : ""
            }`}
          >
            <CardHeader className="p-3 pb-2 space-y-0">
              <CardTitle className="text-[13px] font-bold text-slate-800 leading-snug line-clamp-2">
                {task.name}
              </CardTitle>
              <div className="flex justify-between items-center border-t border-slate-50 mt-2 pt-2 bg-slate-50/20">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold text-slate-400">
                    {format(new Date(task.dueDate), "d MMM")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Avatar className="h-5 w-5 border border-white">
                    <AvatarImage src={assignee.avatar} />
                    <AvatarFallback className="bg-orange-500 text-white text-[7px] font-bold">
                      {assignee.name ? assignee.name.substring(0, 1) : "?"}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>
      )}
    </Draggable>
  );
}
