"use client";

import React, { useState, useMemo } from "react";
import {
  Plus,
  Calendar as CalendarIcon,
  Search,
  Trash2,
  X,
  Filter,
  RotateCcw,
} from "lucide-react";
import { format } from "date-fns";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export default function DailyReportPage() {
  // --- STATE FILTER ---
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState("all");
  const [filterDate, setFilterDate] = useState(null);

  // --- STATE EDIT ---
  const [selectedReport, setSelectedReport] = useState(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  // Dummy data
  const [reports] = useState([
    {
      id: "1",
      date: "2024-05-20",
      project: "Chamber Dashboard",
      screenshots: [
        "https://github.com/shadcn.png",
        "https://avatar.vercel.sh/mobile",
      ],
      tasks: ["Optimasi API Landing Page", "Slicing UI Dashboard"],
    },
    {
      id: "2",
      date: "2024-05-19",
      project: "E-Commerce",
      screenshots: [
        "https://avatar.vercel.sh/shop",
        "https://avatar.vercel.sh/pos",
      ],
      tasks: ["Fixing bug checkout", "Update SEO"],
    },
    {
      id: "3",
      date: "2024-05-21",
      project: "Mobile App",
      screenshots: ["https://avatar.vercel.sh/mobile"],
      tasks: ["Setup push notifications"],
    },
  ]);

  // --- LOGIKA FILTERING ---
  const filteredReports = useMemo(() => {
    return reports.filter((item) => {
      const matchesSearch =
        item.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tasks.some((task) =>
          task.toLowerCase().includes(searchTerm.toLowerCase()),
        );
      const matchesProject =
        selectedProject === "all" || item.project === selectedProject;
      const matchesDate =
        !filterDate || item.date === format(filterDate, "yyyy-MM-dd");

      return matchesSearch && matchesProject && matchesDate;
    });
  }, [searchTerm, selectedProject, filterDate, reports]);

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedProject("all");
    setFilterDate(null);
  };

  const handleRowClick = (report) => {
    setSelectedReport(report);
    setIsEditDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 text-slate-900">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-1 flex-col md:flex-row items-center gap-3 w-full">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Cari project atau laporan..."
                className="pl-10 border-slate-200 focus-visible:ring-orange-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <Select value={selectedProject} onValueChange={setSelectedProject}>
              <SelectTrigger className="w-full md:w-[200px] border-slate-200 bg-white focus:ring-orange-500">
                <SelectValue placeholder="Pilih Project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Project</SelectItem>
                <SelectItem value="Chamber Dashboard">
                  Chamber Dashboard
                </SelectItem>
                <SelectItem value="E-Commerce">E-Commerce</SelectItem>
                <SelectItem value="Mobile App">Mobile App</SelectItem>
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={`w-full md:w-auto min-w-[200px] justify-start text-left font-normal border-slate-200 bg-white ${!filterDate && "text-muted-foreground"}`}
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-orange-500" />
                  {filterDate ? (
                    format(filterDate, "dd MMM yyyy")
                  ) : (
                    <span>Filter Tanggal</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={filterDate}
                  onSelect={setFilterDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            {(searchTerm || selectedProject !== "all" || filterDate) && (
              <Button
                variant="ghost"
                onClick={resetFilters}
                className="text-slate-500 hover:text-orange-500"
              >
                <RotateCcw className="h-4 w-4 mr-2" /> Reset
              </Button>
            )}
          </div>

          <AddReportDialog />
        </div>

        {/* Tabel Section */}
        <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="w-[150px]">Foto</TableHead>
                <TableHead className="w-[150px]">Tanggal</TableHead>
                <TableHead className="w-[200px]">Project</TableHead>
                <TableHead>Laporan Pekerjaan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.length > 0 ? (
                filteredReports.map((item) => (
                  <TableRow
                    key={item.id}
                    className="cursor-pointer hover:bg-slate-50 transition-colors border-b border-slate-100"
                    onClick={() => handleRowClick(item)}
                  >
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {item.screenshots.slice(0, 3).map((ss, idx) => (
                          <div
                            key={idx}
                            className="w-8 h-8 rounded border bg-slate-100 overflow-hidden relative"
                          >
                            <img
                              src={ss}
                              alt="ss"
                              className="w-full h-full object-cover"
                            />
                            {idx === 2 && item.screenshots.length > 3 && (
                              <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-[8px] text-white">
                                +{item.screenshots.length - 3}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {format(new Date(item.date), "dd MMM yyyy")}
                    </TableCell>
                    <TableCell className="font-semibold text-slate-800">
                      {item.project}
                    </TableCell>
                    <TableCell>
                      <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                        {item.tasks.map((task, i) => (
                          <li key={i}>{task}</li>
                        ))}
                      </ul>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-32 text-center text-slate-400 text-sm"
                  >
                    Laporan tidak ditemukan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Dialog Edit Laporan */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl border-t-4 border-orange-500">
          <DialogHeader>
            <DialogTitle>Edit Laporan</DialogTitle>
            <DialogDescription>
              Perbarui informasi laporan pekerjaan Anda.
            </DialogDescription>
          </DialogHeader>

          {selectedReport && (
            <div className="space-y-4 py-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Project</Label>
                  <Select defaultValue={selectedReport.project}>
                    <SelectTrigger className="bg-white border-slate-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Chamber Dashboard">
                        Chamber Dashboard
                      </SelectItem>
                      <SelectItem value="E-Commerce">E-Commerce</SelectItem>
                      <SelectItem value="Mobile App">Mobile App</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Update Screenshots</Label>
                  <Input
                    type="file"
                    multiple
                    className="bg-white border-slate-200"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Laporan Pekerjaan</Label>
                <Textarea
                  defaultValue={selectedReport.tasks.join("\n")}
                  className="bg-white border-slate-200 focus-visible:ring-orange-500 min-h-[120px]"
                />
              </div>

              {/* Preview Gambar Lama */}
              <div className="space-y-2">
                <Label>File Terlampir</Label>
                <div className="flex gap-2">
                  {selectedReport.screenshots.map((ss, i) => (
                    <div
                      key={i}
                      className="relative w-16 h-12 border rounded overflow-hidden"
                    >
                      <img src={ss} className="w-full h-full object-cover" />
                      <button className="absolute top-0 right-0 bg-red-500 text-white p-0.5">
                        <X size={10} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="ghost" onClick={() => setIsEditDialogOpen(false)}>
              Batal
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600">
              Simpan Perubahan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Dialog Buat Laporan (Tetap sama, sederhana)
function AddReportDialog() {
  const [entries, setEntries] = useState([
    { id: Date.now(), project: "", report: "" },
  ]);

  const addAnother = () =>
    setEntries([...entries, { id: Date.now(), project: "", report: "" }]);
  const remove = (id) =>
    entries.length > 1 && setEntries(entries.filter((e) => e.id !== id));

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white font-medium">
          <Plus className="mr-2 h-4 w-4" /> Buat Laporan
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl border-t-4 border-orange-500">
        <DialogHeader>
          <DialogTitle>Buat Laporan Baru</DialogTitle>
          <DialogDescription>
            Masukkan detail pekerjaan hari ini.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="p-4 border rounded-lg bg-slate-50 space-y-3 relative"
            >
              {entries.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-1 right-1 h-6 w-6 text-red-500"
                  onClick={() => remove(entry.id)}
                >
                  <Trash2 size={14} />
                </Button>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Project</Label>
                  <Select>
                    <SelectTrigger className="bg-white border-slate-200">
                      <SelectValue placeholder="Pilih Project" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="chamber">Chamber Dashboard</SelectItem>
                      <SelectItem value="ecommerce">E-Commerce</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Screenshot</Label>
                  <Input
                    type="file"
                    multiple
                    className="bg-white border-slate-200"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Detail Pekerjaan</Label>
                <Textarea
                  placeholder="Apa yang Anda kerjakan?"
                  className="bg-white"
                />
              </div>
            </div>
          ))}
          <Button
            variant="outline"
            className="w-full border-dashed border-orange-500 text-orange-500 hover:bg-orange-50"
            onClick={addAnother}
          >
            + Tambah Project Lain
          </Button>
        </div>

        <DialogFooter>
          <Button className="bg-orange-500 hover:bg-orange-600">
            Simpan Laporan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
