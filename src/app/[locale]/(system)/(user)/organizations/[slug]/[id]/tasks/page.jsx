"use client";

import React, { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Loader2,
  X,
  ChevronDown,
  Users,
  Check,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const backgrounds = [
  {
    id: 1,
    type: "image",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=200",
  },
  {
    id: 2,
    type: "image",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=200",
  },
  {
    id: 3,
    type: "image",
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=200",
  },
  {
    id: 4,
    type: "image",
    url: "https://images.unsplash.com/photo-1433086566089-f7244bc1131b?q=80&w=200",
  },
  { id: 5, type: "color", value: "bg-blue-700" },
  { id: 6, type: "color", value: "bg-sky-500" },
  { id: 7, type: "color", value: "bg-blue-600" },
  { id: 8, type: "color", value: "bg-pink-600" },
];

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const { locale } = useLang();

  const [title, setTitle] = useState("");
  const [selectedBg, setSelectedBg] = useState(backgrounds[0]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(`/${locale}/api/project`);
        const json = await res.json();
        setProjects(json.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [locale]);

  const handleCreate = () => {
    if (!title) return;

    // Logic untuk update tampilan sementara (Optimistic UI)
    const newBoard = {
      id: Date.now(),
      nama_project: title,
      bg_image: selectedBg.type === "image" ? selectedBg.url : "",
      idorganization: 1, // dummy
      updated_by: "Me",
      updated_at: new Date().toISOString(),
    };

    setProjects([newBoard, ...projects]);

    // Reset form
    setOpen(false);
    setTitle("");
    setSelectedBg(backgrounds[0]);
  };

  return (
    <div className="min-h-screen bg-[#1d2125] text-[#9fadbc] p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#9fadbc]">
            Your Workspaces
          </h2>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <button className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-all">
                <Plus className="w-3.5 h-3.5" />
                New Board
              </button>
            </DialogTrigger>

            {/* FIX: Kunci lebar di w-[304px] dan pastikan tidak melebar */}
            <DialogContent className="w-[304px] sm:w-[304px] max-w-[304px] bg-[#282e33] border border-[#ffffff1a] text-[#b6c2cf] p-0 overflow-hidden shadow-2xl gap-0">
              <div className="flex flex-col">
                <DialogHeader className="p-3 relative border-b border-white/5">
                  <DialogTitle className="text-center text-sm font-semibold text-[#9fadbc]">
                    Create board
                  </DialogTitle>
                </DialogHeader>

                <div className="p-4">
                  {/* Preview Area */}
                  <div
                    className={`w-full h-32 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden shadow-lg ${selectedBg.type === "color" ? selectedBg.value : ""}`}
                  >
                    {selectedBg.type === "image" && (
                      <img
                        src={selectedBg.url}
                        className="absolute inset-0 w-full h-full object-cover"
                        alt="preview"
                      />
                    )}
                    {/* Skeleton UI inside preview */}
                    <div className="relative z-10 w-24 h-14 bg-white/20 backdrop-blur-md rounded p-1 flex gap-1">
                      <div className="w-1/3 h-full bg-white/40 rounded-sm"></div>
                      <div className="w-1/3 h-full bg-white/40 rounded-sm"></div>
                      <div className="w-1/3 h-full bg-white/40 rounded-sm"></div>
                    </div>
                  </div>

                  {/* Background Selector */}
                  <div className="mb-4">
                    <label className="text-[11px] font-bold mb-2 block text-[#9fadbc] uppercase">
                      Background
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {backgrounds.map((bg) => (
                        <button
                          key={bg.id}
                          onClick={() => setSelectedBg(bg)}
                          className={`aspect-video w-full rounded-sm relative overflow-hidden hover:opacity-80 transition-all ${bg.type === "color" ? bg.value : ""}`}
                        >
                          {bg.type === "image" && (
                            <img
                              src={bg.url}
                              className="w-full h-full object-cover"
                            />
                          )}
                          {selectedBg.id === bg.id && (
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                              <Check
                                className="w-3 h-3 text-white"
                                strokeWidth={4}
                              />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Input Title */}
                  <div className="mb-4">
                    <label className="text-[11px] font-bold mb-1 block text-[#9fadbc] uppercase">
                      Board title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      autoFocus
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className={`w-full bg-[#22272b] border-2 ${title ? "border-[#388bff]" : "border-red-500"} rounded-md px-3 py-2 text-sm text-white focus:outline-none transition-all`}
                    />
                    {!title && (
                      <p className="text-[10px] mt-1.5 text-[#f87171] font-medium flex items-center gap-1">
                        👋 Board title is required
                      </p>
                    )}
                  </div>

                  {/* Visibility */}
                  <div className="mb-6">
                    <label className="text-[11px] font-bold mb-1 block text-[#9fadbc] uppercase">
                      Visibility
                    </label>
                    <button className="w-full bg-[#22272b] flex items-center justify-between px-3 py-2 rounded-md text-sm hover:bg-[#2c333a] transition-colors border-none">
                      <div className="flex items-center gap-2">
                        <Users size={14} />
                        <span>Workspace</span>
                      </div>
                      <ChevronDown size={14} />
                    </button>
                  </div>

                  {/* Action Button */}
                  <button
                    disabled={!title}
                    onClick={handleCreate}
                    className={`w-full py-2 rounded-md text-sm font-bold transition-all ${
                      title
                        ? "bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-900/20"
                        : "bg-[#a6c5e214] text-[#738496] cursor-not-allowed"
                    }`}
                  >
                    Create
                  </button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Grid Content */}
        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="animate-spin text-orange-500" />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {projects.map((p) => (
              <ProjectCard key={p.id} data={p} />
            ))}
            <div
              onClick={() => setOpen(true)}
              className="flex items-center justify-center bg-[#a6c5e214] hover:bg-[#a6c5e229] rounded-md h-[116px] cursor-pointer transition-all border-2 border-dashed border-transparent hover:border-orange-500/50 text-xs text-[#9fadbc]"
            >
              Create new board
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ data }) {
  return (
    <div className="group relative w-full overflow-hidden rounded-md bg-[#1d2125] shadow-md hover:brightness-110 cursor-pointer transition-all active:scale-95 border border-transparent hover:border-orange-500/30">
      <div className="relative h-20 w-full overflow-hidden">
        {data.bg_image ? (
          <img
            src={data.bg_image}
            alt={data.nama_project}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-orange-600/40 via-[#1d2125] to-[#2c333a]"></div>
        )}
        <div className="absolute inset-0 bg-black/10"></div>
      </div>
      <div className="bg-[#17191c] p-2">
        <h3 className="text-xs font-bold text-[#b6c2cf] truncate group-hover:text-orange-500 transition-colors">
          {data.nama_project}
        </h3>
      </div>
    </div>
  );
}
