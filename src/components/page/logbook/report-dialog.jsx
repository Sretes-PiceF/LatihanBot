const { AlertDialogHeader } = require("@/components/ui/alert-dialog");
const { Badge } = require("@/components/ui/badge");
const { Button } = require("@/components/ui/button");
const {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} = require("@/components/ui/dialog");
const { Label } = require("@/components/ui/label");
const {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} = require("@/components/ui/select");
const { Textarea } = require("@/components/ui/textarea");
const { Trash2, ImageIcon, Plus, X } = require("lucide-react");

function ReportDialog({
  isOpen,
  onOpenChange,
  editData,
  onSave,
  onDelete,
  canDelete,
  locale,
}) {
  const [entries, setEntries] = useState([
    { id: Date.now(), groupId: "", tasks: "", previews: [] },
  ]);
  const [groups, setGroups] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);

  // Fetch Group saat dialog buka
  useEffect(() => {
    if (isOpen) {
      // Mock fetch groups (ganti endpoint asli)
      fetch(`/${locale}/api/groups`)
        .then((res) => res.json())
        .then(setGroups)
        .catch(() => {});

      if (editData) {
        // Jika mode edit, isi form dengan data yang dipilih
        setEntries([
          {
            id: editData.id,
            groupId: editData.group_id || "", // Pastikan key sesuai API
            tasks: editData.tasks.join("\n"),
            previews: editData.screenshots || [],
          },
        ]);
      } else {
        // Reset form
        setEntries([{ id: Date.now(), groupId: "", tasks: "", previews: [] }]);
      }
    }
  }, [isOpen, editData, locale]);

  const fetchTasksForGroup = (groupId) => {
    fetch(`/${locale}/api/tasks?groupId=${groupId}`)
      .then((res) => res.json())
      .then(setCompletedTasks)
      .catch(() => setCompletedTasks([]));
  };

  const handleUpdate = (index, field, value) => {
    const newEntries = [...entries];
    newEntries[index][field] = value;
    setEntries(newEntries);
  };

  const handleAutoFill = (index, taskName) => {
    const newEntries = [...entries];
    const current = newEntries[index].tasks;
    // Cek duplikat string sederhana
    if (!current.includes(taskName)) {
      newEntries[index].tasks = current ? `${current}\n${taskName}` : taskName;
      setEntries(newEntries);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto border-t-8 border-orange-500 p-0">
        <div className="p-6">
          <DialogHeader className="mb-4">
            <DialogTitle className="text-orange-500 font-bold text-xl uppercase tracking-tight">
              {editData ? "Detail Laporan" : "Laporan Baru"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-8">
            {entries.map((entry, index) => (
              <div
                key={entry.id}
                className="relative p-5 border border-slate-200 rounded-xl bg-slate-50/50 space-y-6"
              >
                {/* Tombol Hapus Entry (Hanya jika tambah baru dan lebih dari 1) */}
                {!editData && entries.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute -top-2 -right-2 bg-white text-red-500 border rounded-full h-7 w-7 shadow-sm"
                    onClick={() =>
                      setEntries(entries.filter((e) => e.id !== entry.id))
                    }
                  >
                    <Trash2 size={14} />
                  </Button>
                )}

                {/* 1. FOTO (PALING ATAS) */}
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-orange-600 uppercase tracking-widest flex items-center gap-2">
                    <ImageIcon size={14} /> 1. Bukti Pekerjaan
                  </Label>
                  <div className="flex flex-wrap gap-3">
                    {entry.previews.map((src, i) => (
                      <div
                        key={i}
                        className="w-24 h-24 rounded-lg border-2 border-white overflow-hidden shadow-sm relative group"
                      >
                        <img src={src} className="w-full h-full object-cover" />
                        <button
                          className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white"
                          onClick={() => {
                            const p = [...entry.previews];
                            p.splice(i, 1);
                            handleUpdate(index, "previews", p);
                          }}
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ))}
                    <label className="w-24 h-24 border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center bg-white hover:border-orange-500 hover:bg-orange-50 cursor-pointer transition-all">
                      <Plus className="text-slate-400 h-8 w-8" />
                      <input
                        type="file"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          const files = Array.from(e.target.files).map((f) =>
                            URL.createObjectURL(f),
                          );
                          handleUpdate(index, "previews", [
                            ...entry.previews,
                            ...files,
                          ]);
                        }}
                      />
                    </label>
                  </div>
                </div>

                {/* 2. PILIH PROJECT */}
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-orange-600 uppercase tracking-widest">
                    2. Pilih Project
                  </Label>
                  <Select
                    value={entry.groupId}
                    onValueChange={(val) => {
                      handleUpdate(index, "groupId", val);
                      fetchTasksForGroup(val);
                    }}
                  >
                    <SelectTrigger className="bg-white border-slate-200 h-11 focus:ring-orange-500 rounded-lg">
                      <SelectValue placeholder="Pilih Project / Group..." />
                    </SelectTrigger>
                    <SelectContent>
                      {groups.length > 0 ? (
                        groups.map((g) => (
                          <SelectItem key={g.id} value={g.id.toString()}>
                            {g.title}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="disabled" disabled>
                          Tidak ada project
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* 3. TUGAS (AUTO-FILL) */}
                <div className="space-y-3">
                  <Label className="text-xs font-bold text-orange-600 uppercase tracking-widest flex justify-between">
                    3. Detail Pekerjaan
                    <span className="text-[10px] text-slate-400 font-normal normal-case italic">
                      Klik badge untuk auto-fill
                    </span>
                  </Label>

                  <div className="bg-white p-3 border border-slate-200 rounded-lg min-h-[40px] flex flex-wrap gap-2">
                    {completedTasks.length > 0 ? (
                      completedTasks.map((task) => (
                        <Badge
                          key={task.id}
                          variant="outline"
                          className="cursor-pointer hover:bg-orange-500 hover:text-white border-slate-300 font-normal py-1"
                          onClick={() => handleAutoFill(index, task.name)}
                        >
                          + {task.name}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400 italic">
                        Pilih project untuk melihat tugas tersedia...
                      </span>
                    )}
                  </div>

                  <Textarea
                    placeholder="Deskripsikan pekerjaan manual di sini..."
                    className="bg-white min-h-[120px] border-slate-200 focus-visible:ring-orange-500 rounded-lg"
                    value={entry.tasks}
                    onChange={(e) =>
                      handleUpdate(index, "tasks", e.target.value)
                    }
                  />
                </div>
              </div>
            ))}

            {!editData && (
              <Button
                variant="outline"
                className="w-full border-dashed border-2 border-slate-200 text-slate-500 font-bold h-12 hover:bg-orange-50 hover:text-orange-500"
                onClick={() =>
                  setEntries([
                    ...entries,
                    { id: Date.now(), groupId: "", tasks: "", previews: [] },
                  ])
                }
              >
                <Plus className="mr-2 h-4 w-4" /> Tambah Project Lain
              </Button>
            )}
          </div>
        </div>

        <DialogFooter className="bg-slate-50 p-6 border-t flex flex-row items-center justify-between">
          <div className="flex gap-2">
            <Button
              variant="ghost"
              className="text-slate-500 font-semibold"
              onClick={() => onOpenChange(false)}
            >
              Batal
            </Button>
            {canDelete && editData && (
              <Button
                variant="destructive"
                className="bg-red-50 text-red-600 hover:bg-red-100 border-red-200"
                onClick={() => onDelete(editData.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" /> Hapus
              </Button>
            )}
          </div>
          <Button
            onClick={() => onSave(entries)}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 font-bold h-10 shadow-lg shadow-orange-100"
          >
            {editData ? "Simpan Perubahan" : "Simpan Laporan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
