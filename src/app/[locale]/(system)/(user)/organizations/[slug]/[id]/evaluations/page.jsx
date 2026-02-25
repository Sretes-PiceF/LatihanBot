"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Loader2,
  User,
  UserCheck,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useLang } from "@/components/LanguageProvider";

export default function EvaluationPage() {
  const params = useParams();
  const orgId = params.id;
  const { locale } = useLang();

  const [evaluations, setEvaluations] = useState([]);
  const [organization, setOrganization] = useState(null);
  const [users, setUsers] = useState([]); // Berisi list user: [{id: 1, name: 'Budi'}, {id: 2, name: 'Siti'}]
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [orgRes, userRes, evalRes] = await Promise.all([
        fetch(`/${locale}/api/organization?id=${orgId}`),
        fetch(`/${locale}/api/users`),
        fetch(`/${locale}/api/evaluations?orgId=${orgId}`),
      ]);

      const orgData = await orgRes.json();
      const userData = await userRes.json();
      const evalData = await evalRes.json();

      setOrganization(orgData);

      // Pastikan users yang masuk ke state selalu ARRAY
      // Jika API Anda membungkus array di dalam properti 'data', gunakan userData.data
      setUsers(Array.isArray(userData) ? userData : userData.data || []);

      setEvaluations(Array.isArray(evalData) ? evalData : evalData.data || []);
    } catch (error) {
      console.error("Fetch Error:", error);
      setUsers([]); // Fallback ke array kosong jika error
    } finally {
      setLoading(false);
    }
  }, [orgId]);

  useEffect(() => {
    if (orgId) fetchData();
  }, [orgId, fetchData]);

  const getUserName = (userId) => {
    // Jika users belum ada atau bukan array, kembalikan ID saja dulu
    if (!users || !Array.isArray(users)) {
      return `User #${userId}`;
    }

    const user = users.find((u) => u.id === userId);
    return user ? user.name : `User #${userId}`;
  };

  const filteredData = evaluations.filter((item) => {
    if (item.orgId !== parseInt(orgId)) return false;

    const matchesSearch =
      item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      getUserName(item.user_id)
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      getUserName(item.created_by)
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || item.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  if (loading)
    return (
      <div className="p-8">
        <Skeleton className="h-20 w-full mb-4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Daftar Penilaian
          </h1>
          <p className="text-muted-foreground">
            {organization?.name} (ID: {orgId})
          </p>
        </div>
        <Button size="lg" className="shadow-lg">
          <Plus className="mr-2 h-5 w-5" /> Tambah Penilaian
        </Button>
      </div>

      {/* Filter & Search */}
      <Card className="bg-slate-50/50 border-dashed">
        <CardContent className="pt-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari nama anggota, penilai, atau deskripsi..."
              className="pl-10 bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-[200px] bg-white">
              <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
              <SelectValue placeholder="Kategori" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Kategori</SelectItem>
              <SelectItem value="Kinerja">Kinerja</SelectItem>
              <SelectItem value="Kedisiplinan">Kedisiplinan</SelectItem>
              <SelectItem value="Sikap">Sikap</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={fetchData}>
            <Loader2 className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="pl-6 w-[100px]">ID</TableHead>
                <TableHead>Anggota (Target)</TableHead>
                <TableHead>Penilai (Oleh)</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead className="text-center">Nilai</TableHead>
                <TableHead className="text-right pr-6">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <TableRow key={item.id} className="group">
                    <TableCell className="pl-6 font-mono text-xs text-muted-foreground">
                      #{item.id}
                    </TableCell>

                    {/* Mengambil nama dari user_id */}
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-blue-500" />
                        <span className="font-semibold">
                          {getUserName(item.user_id)}
                        </span>
                      </div>
                    </TableCell>

                    {/* Mengambil nama dari created_by */}
                    <TableCell>
                      <div className="flex items-center gap-2 text-muted-foreground italic">
                        <UserCheck className="h-4 w-4 text-green-600" />
                        <span className="text-sm">
                          {getUserName(item.created_by)}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <Badge variant="secondary" className="font-normal">
                        {item.category}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-center">
                      <div className="flex flex-col items-center">
                        <span className="font-bold">{item.value_number}</span>
                        <span className="text-[10px] font-black text-blue-600 uppercase">
                          {item.value_alphabet}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="text-right pr-6">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-32 text-center text-muted-foreground"
                  >
                    Tidak ada data ditemukan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
