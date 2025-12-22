"use client";

import React, { useState } from "react";
import { 
  Plus, 
  MoreHorizontal, 
  Calendar, 
  Search,
  User,
  Layout,
  X,
  Clock,
  GripVertical
} from "lucide-react";

// --- MOCK DATA AWAL ---
const INITIAL_COLUMNS = [
  { id: "todo", title: "Belum Mulai", color: "bg-gray-400" },
  { id: "in-progress", title: "Dikerjakan", color: "bg-orange-500" },
  { id: "review", title: "Review", color: "bg-blue-500" },
];

const INITIAL_TASKS = [
  {
    id: "1",
    title: "Slicing Landing Page Hero Section",
    desc: "Implementasi desain Figma ke React menggunakan Tailwind CSS.",
    priority: "high",
    status: "todo",
    date: "24 Des",
    category: "Frontend",
  },
  {
    id: "2",
    title: "Setup API Authentication",
    desc: "Integrasi sistem login menggunakan JWT.",
    priority: "medium",
    status: "in-progress",
    date: "25 Des",
    category: "Backend",
  }
];

export default function KanbanPage() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [columns, setColumns] = useState(INITIAL_COLUMNS);
  const [isAddingColumn, setIsAddingColumn] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState("");

  // Fungsi Tambah Kolom Baru
  const handleAddColumn = () => {
    if (!newColumnTitle.trim()) return;
    const newCol = {
      id: `col-${Date.now()}`,
      title: newColumnTitle,
      color: "bg-gray-400",
    };
    setColumns([...columns, newCol]);
    setNewColumnTitle("");
    setIsAddingColumn(false);
  };

  return (
    // h-screen flex flex-col membuat layout vertikal yang tingginya pas selayar
    <div className="h-screen flex flex-col bg-[#FBFBFB] font-sans text-gray-800 overflow-hidden">
      
      {/* --- HEADER (TIDAK IKUT TER-SCROLL) --- */}
      <header className="flex-none p-6 pb-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Layout className="size-5 text-orange-600" />
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Manajemen Tugas</h1>
            </div>
            <p className="text-gray-500 text-sm">Kelola progres belajarmu dengan papan Kanban.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Cari tugas..." 
                className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 outline-none w-64 shadow-sm"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-xl shadow-lg hover:bg-black transition-all font-medium text-sm">
              <Plus className="size-4" />
              <span>Tugas Baru</span>
            </button>
          </div>
        </div>
      </header>

      {/* --- KANBAN BOARD AREA (ONLY THIS SCROLLS HORIZONTALLY) --- */}
      <main className="flex-1 overflow-x-auto flex items-start gap-6 px-6 pb-6 custom-scrollbar">
        
        {/* Render Kolom yang Ada */}
        {columns.map((column) => (
          <div key={column.id} className="flex-none w-[320px] bg-gray-100/50 rounded-2xl flex flex-col max-h-full border border-gray-100">
            
            {/* Column Header */}
            <div className="flex items-center justify-between p-4 shrink-0">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${column.color}`}></div>
                <h2 className="font-bold text-gray-700 text-sm uppercase tracking-wider">{column.title}</h2>
                <span className="bg-white border border-gray-200 text-gray-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {tasks.filter(t => t.status === column.id || t.status === column.title).length}
                </span>
              </div>
              <button className="p-1 hover:bg-gray-200 rounded-md transition-colors text-gray-400">
                <MoreHorizontal className="size-4" />
              </button>
            </div>

            {/* Column Tasks (Scrollable Vertically) */}
            <div className="flex-1 overflow-y-auto px-4 space-y-4 custom-scrollbar-y">
              {tasks
                .filter((task) => task.status === column.id)
                .map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
            </div>

            {/* Add Task Button */}
            <div className="p-4 shrink-0">
              <button className="w-full py-2 flex items-center justify-center gap-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-xl border-2 border-dashed border-gray-200 hover:border-orange-200 transition-all text-xs font-bold">
                <Plus className="size-3.5" />
                Tambah Kartu
              </button>
            </div>
          </div>
        ))}

        {/* --- TOMBOL TAMBAH KOLOM BARU --- */}
        <div className="flex-none w-[320px]">
          {isAddingColumn ? (
            <div className="bg-white p-4 rounded-2xl border-2 border-orange-500 shadow-xl transition-all">
              <input
                autoFocus
                type="text"
                placeholder="Masukkan judul daftar..."
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-orange-500 mb-3"
                value={newColumnTitle}
                onChange={(e) => setNewColumnTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddColumn()}
              />
              <div className="flex items-center gap-2">
                <button 
                  onClick={handleAddColumn}
                  className="bg-orange-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-orange-700 transition-colors"
                >
                  Tambah Daftar
                </button>
                <button 
                  onClick={() => setIsAddingColumn(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>
          ) : (
            <button 
              onClick={() => setIsAddingColumn(true)}
              className="w-full p-4 flex items-center gap-3 bg-gray-200/40 hover:bg-gray-200/70 border-2 border-dashed border-gray-300 rounded-2xl text-gray-500 transition-all font-bold text-sm"
            >
              <Plus className="size-5" />
              <span>Tambah Daftar Lain</span>
            </button>
          )}
        </div>
      </main>

      
    </div>
  );
}

// --- TASK CARD COMPONENT ---
function TaskCard({ task }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-orange-200 transition-all cursor-grab active:cursor-grabbing group">
      <div className="flex items-center justify-between mb-3">
        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md border ${getPriorityStyle(task.priority)}`}>
          {task.priority} Priority
        </span>
        <GripVertical className="size-3.5 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <h3 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-orange-600 transition-colors leading-snug">
        {task.title}
      </h3>
      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">
        {task.desc}
      </p>

      <div className="flex items-center justify-between pt-3 border-t border-gray-50">
        <div className="flex items-center gap-3 text-gray-400">
          <div className="flex items-center gap-1">
            <Calendar className="size-3" />
            <span className="text-[10px] font-medium">{task.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="size-3" />
            <span className="text-[10px] font-medium">Daily</span>
          </div>
        </div>
        
        <div className="size-6 rounded-full bg-orange-100 border-2 border-white flex items-center justify-center">
          <User className="size-3 text-orange-600" />
        </div>
      </div>
    </div>
  );
}

function getPriorityStyle(priority) {
  switch (priority) {
    case 'high': return 'text-red-600 bg-red-50 border-red-100';
    case 'medium': return 'text-orange-600 bg-orange-50 border-orange-100';
    case 'low': return 'text-blue-600 bg-blue-50 border-blue-100';
    default: return 'text-gray-600 bg-gray-50 border-gray-100';
  }
}