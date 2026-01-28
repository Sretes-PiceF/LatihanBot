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
import { format, startOfWeek, endOfWeek, isWithinInterval } from "date-fns";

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

export default function WeeklyReportPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState("all");
  const [currentWeekDate, setCurrentWeekDate] = useState(
    new Date("2024-05-20"),
  );

  const [selectedDetail, setSelectedDetail] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const startDate = startOfWeek(currentWeekDate, { weekStartsOn: 1 });
  const endDate = endOfWeek(currentWeekDate, { weekStartsOn: 1 });

  // Data Dummy
  const [rawReports] = useState([
    {
      id: "1",
      date: "2024-05-20",
      project: "Chamber Dashboard",
      screenshots: ["https://github.com/shadcn.png"],
      tasks: ["Optimasi API Landing Page"],
    },
    {
      id: "2",
      date: "2024-05-21",
      project: "Chamber Dashboard",
      screenshots: [
        "https://avatar.vercel.sh/mobile",
        "https://avatar.vercel.sh/dashboard",
      ],
      tasks: ["Slicing UI Dashboard", "Fixing bug sidebar"],
    },
    {
      id: "3",
      date: "2024-05-22",
      project: "E-Commerce",
      screenshots: ["https://avatar.vercel.sh/shop"],
      tasks: ["Integrasi Payment Gateway"],
    },
    {
      id: "4",
      date: "2024-05-23",
      project: "E-Commerce",
      screenshots: ["https://avatar.vercel.sh/pos"],
      tasks: ["Update SEO Metadata"],
    },
  ]);

  const filteredWeeklyReports = useMemo(() => {
    const grouped = {};
    const weeklyData = rawReports.filter((item) =>
      isWithinInterval(new Date(item.date), { start: startDate, end: endDate }),
    );

    weeklyData.forEach((item) => {
      if (!grouped[item.project]) {
        grouped[item.project] = {
          project: item.project,
          screenshots: [],
          tasks: [],
          dateRange: `${format(startDate, "dd MMM")} - ${format(endDate, "dd MMM yyyy")}`,
        };
      }
      grouped[item.project].screenshots.push(...item.screenshots);
      grouped[item.project].tasks.push(...item.tasks);
    });

    return Object.values(grouped).filter((item) => {
      const matchesSearch = item.project
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesProject =
        selectedProject === "all" || item.project === selectedProject;
      return matchesSearch && matchesProject;
    });
  }, [searchTerm, selectedProject, startDate, endDate, rawReports]);

  const handleRowClick = (report) => {
    setSelectedDetail(report);
    setIsDetailOpen(true);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedProject("all");
    setCurrentWeekDate(new Date());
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
                placeholder="Cari laporan..."
                className="pl-10 border-slate-200 focus-visible:ring-orange-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <Select value={selectedProject} onValueChange={setSelectedProject}>
              <SelectTrigger className="w-full md:w-[200px] bg-white border-slate-200">
                <SelectValue placeholder="Pilih Project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Project</SelectItem>
                <SelectItem value="Chamber Dashboard">
                  Chamber Dashboard
                </SelectItem>
                <SelectItem value="E-Commerce">E-Commerce</SelectItem>
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full md:w-auto bg-white border-slate-200 font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-orange-500" />
                  {format(startDate, "dd MMM")} -{" "}
                  {format(endDate, "dd MMM yyyy")}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={currentWeekDate}
                  onSelect={setCurrentWeekDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            {(searchTerm || selectedProject !== "all") && (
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

        {/* Tabel */}
        <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="w-[150px]">Foto</TableHead>
                <TableHead className="w-[200px]">Minggu</TableHead>
                <TableHead className="w-[200px]">Project</TableHead>
                <TableHead>Laporan Pekerjaan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredWeeklyReports.length > 0 ? (
                filteredWeeklyReports.map((item, index) => (
                  <TableRow
                    key={index}
                    onClick={() => handleRowClick(item)}
                    className="cursor-pointer hover:bg-slate-50 transition-colors border-b border-slate-100"
                  >
                    <TableCell>
                      <div className="flex gap-1">
                        {item.screenshots.slice(0, 3).map((ss, idx) => (
                          <div
                            key={idx}
                            className="w-8 h-8 rounded border bg-slate-100 overflow-hidden relative"
                          >
                            <img
                              src={ss}
                              className="w-full h-full object-cover"
                              alt="ss"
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
                      {item.dateRange}
                    </TableCell>
                    <TableCell className="font-semibold">
                      {item.project}
                    </TableCell>
                    <TableCell className="text-sm text-slate-600 truncate max-w-xs">
                      {[...new Set(item.tasks)].join(", ")}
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

      {/* Dialog Detail */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl border-t-4 border-orange-500">
          {selectedDetail && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedDetail.project}</DialogTitle>
                <DialogDescription>
                  Periode: {selectedDetail.dateRange}
                </DialogDescription>
              </DialogHeader>

              <div className="py-4 space-y-6">
                <div>
                  <h4 className="text-sm font-semibold mb-2">
                    Laporan Pekerjaan:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
                    {[...new Set(selectedDetail.tasks)].map((task, i) => (
                      <li key={i}>{task}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-2">
                    Semua Foto Progres:
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {selectedDetail.screenshots.map((ss, i) => (
                      <div
                        key={i}
                        className="aspect-video rounded border overflow-hidden"
                      >
                        <img
                          src={ss}
                          className="w-full h-full object-cover"
                          alt="ss"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button
                  onClick={() => setIsDetailOpen(false)}
                  className="bg-orange-500 hover:bg-orange-600"
                >
                  Tutup
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function AddReportDialog() {
  const [entries, setEntries] = useState([
    { id: Date.now(), project: "", report: "" },
  ]);

  const addMore = () =>
    setEntries([...entries, { id: Date.now(), project: "", report: "" }]);
  const remove = (id) =>
    entries.length > 1 && setEntries(entries.filter((e) => e.id !== id));

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-orange-500 hover:bg-orange-600">
          <Plus className="mr-2 h-4 w-4" /> Buat Laporan
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl border-t-4 border-orange-500">
        <DialogHeader>
          <DialogTitle>Tambah Laporan Manual</DialogTitle>
          <DialogDescription>
            Masukkan laporan tambahan untuk minggu ini.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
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
              <div className="space-y-2">
                <Label>Project</Label>
                <Select>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Pilih Project" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="chamber">Chamber Dashboard</SelectItem>
                    <SelectItem value="ecommerce">E-Commerce</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Laporan</Label>
                <Textarea placeholder="Isi laporan..." className="bg-white" />
              </div>
            </div>
          ))}
          <Button
            variant="outline"
            className="w-full border-dashed border-orange-500 text-orange-500 hover:bg-orange-50"
            onClick={addMore}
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
