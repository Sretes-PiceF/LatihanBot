"use client";

import React, { useState, useEffect } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { format } from "date-fns";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";

export function TaskCard({ task, index, onCardClick }) {
  const [checked, setChecked] = useState(task.isDone || false);
  const assignee = task.assignee || {};

  useEffect(() => {
    setChecked(task.isDone);
  }, [task.isDone]);

  const handleToggle = (e) => {
    e.stopPropagation(); // Biar dialog detail nggak kebuka pas nge-klik checkbox
    setChecked(!checked);
    // Tambahkan logic update API di sini jika perlu
  };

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
              <div className="flex items-start gap-2">
                {/* CHECKBOX */}
                <div onClick={handleToggle} className="mt-0.5">
                  <Checkbox
                    checked={checked}
                    className="h-4 w-4 border-slate-300 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
                  />
                </div>

                <CardTitle className="text-[13px] font-bold leading-snug line-clamp-2 text-slate-800">
                  {task.name}
                </CardTitle>
              </div>

              <div className="flex justify-between items-center border-t border-slate-50 mt-2 pt-2 bg-slate-50/20">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold text-slate-400">
                    {format(new Date(task.dueDate), "d MMM")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Avatar className="h-5 w-5 border border-white">
                    <AvatarImage src={assignee.avatar} className="object-cover" />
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
