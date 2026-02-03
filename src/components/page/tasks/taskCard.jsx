"use client";

import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import { format } from "date-fns";
import { Card, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MoreHorizontal, Eye, CheckSquare, Paperclip } from "lucide-react";

export function TaskCard({ task, index, onCardClick }) {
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
              <div className="flex justify-between items-start mb-1">
                <Badge
                  variant="outline"
                  className={`text-[8px] py-0 h-4 border rounded-sm ${
                    task.priority === "High"
                      ? "text-red-600 border-red-200 bg-red-50"
                      : "text-slate-500 border-slate-100 bg-slate-50"
                  }`}
                >
                  {task.priority}
                </Badge>
                <MoreHorizontal
                  size={12}
                  className="text-slate-300 opacity-0 group-hover:opacity-100"
                />
              </div>
              <CardTitle className="text-[13px] font-bold text-slate-800 leading-snug line-clamp-2">
                {task.name}
              </CardTitle>
              <div className="pt- flex justify-between items-center border-slate-50 mt-1 bg-slate-50/20">
                <div className="flex items-center gap-2">
                  <Eye size={10} className="text-slate-400" />
                  <div className="flex items-center gap-1 text-[9px] text-green-600 font-bold bg-green-50 px-1 rounded border border-green-100">
                    <CheckSquare size={9} />
                    <span>0/2</span>
                  </div>
                  <Paperclip size={10} className="text-slate-400 rotate-45" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold text-slate-400">
                    {format(new Date(task.dueDate), "d MMM")}
                  </span>
                  <Avatar className="h-5 w-5 border border-white">
                    <AvatarImage src={task.assignee?.avatar} />
                    <AvatarFallback className="bg-orange-500 text-white text-[7px] font-bold">
                      {task.assignee?.name?.substring(0, 1) || "U"}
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
