"use client";

import React, { useState, useEffect } from "react";
import {
  Briefcase,
  Building2,
  GraduationCap,
  Users,
  FileText,
  Heart,
  MapPin,
  Clock,
  ChevronRight,
  Loader2,
} from "lucide-react";

// Import Shadcn UI
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    // Ambil ID dari localStorage
    const sessionData = localStorage.getItem("session_user");
    if (sessionData) {
      try {
        const user = JSON.parse(sessionData);
        setUserId(user.id);
      } catch (e) {
        console.error("Error parsing session_user", e);
      }
    }
  }, []);

  useEffect(() => {
    if (userId) {
      fetchFavorites();
    }
  }, [userId]);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/favorites?userId=${userId}`);
      const data = await response.json();
      setFavorites(data);
    } catch (error) {
      console.error("Error fetching favorites:", error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredData = (tab) => {
    switch (tab) {
      case "lowongan":
        return favorites.filter((f) => f.targetType === "internship");
      case "tempat-magang":
        return favorites.filter(
          (f) =>
            f.targetType === "organization" &&
            f.data?.status === "Tempat Magang"
        );
      case "pendidikan":
        return favorites.filter(
          (f) =>
            f.targetType === "organization" && f.data?.status === "Pendidikan"
        );
      case "anggota":
        return favorites.filter((f) => f.targetType === "user");
      case "blog":
        return favorites.filter((f) => f.targetType === "blog");
      default:
        return [];
    }
  };

  const tabsConfig = [
    { id: "lowongan", label: "Lowongan", icon: Briefcase },
    { id: "tempat-magang", label: "Tempat Magang", icon: Building2 },
    { id: "pendidikan", label: "Pendidikan", icon: GraduationCap },
    { id: "anggota", label: "Anggota", icon: Users },
    { id: "blog", label: "Blog", icon: FileText },
  ];

  if (!userId && !loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">
          Silakan login terlebih dahulu untuk melihat favorit.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-50 rounded-lg">
              <Heart className="text-red-500 fill-red-500 w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Simpanan Saya
            </h1>
          </div>

          <Tabs defaultValue="lowongan" className="w-full">
            <TabsList className="bg-slate-100 p-1 h-auto flex-wrap justify-start gap-1">
              {tabsConfig.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm px-4 py-2 rounded-md transition-all flex items-center gap-2"
                >
                  <tab.icon size={16} />
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {tabsConfig.map((tab) => (
              <TabsContent
                key={tab.id}
                value={tab.id}
                className="mt-8 outline-none"
              >
                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map((i) => (
                      <Skeleton
                        key={i}
                        className="h-[200px] w-full rounded-xl"
                      />
                    ))}
                  </div>
                ) : getFilteredData(tab.id).length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {getFilteredData(tab.id).map((item) => (
                      <FavoriteCard
                        key={item.id}
                        type={tab.id}
                        item={item.data}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState label={tab.label} />
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function FavoriteCard({ type, item }) {
  if (!item) return null;

  // Render Lowongan
  if (type === "lowongan") {
    return (
      <Card className="hover:shadow-md transition-all group overflow-hidden border-slate-200">
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
          <div className="bg-blue-50 p-2.5 rounded-xl">
            <Briefcase className="text-blue-600 w-5 h-5" />
          </div>
          <Badge
            variant="secondary"
            className="bg-orange-50 text-orange-700 hover:bg-orange-50 border-orange-100"
          >
            {item.location_type}
          </Badge>
        </CardHeader>
        <CardContent>
          <CardTitle className="text-lg group-hover:text-blue-600 transition-colors line-clamp-1 mb-1">
            {item.title}
          </CardTitle>
          <p className="text-sm text-muted-foreground mb-4">{item.category}</p>
          <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-slate-400" />{" "}
              {item.work_location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-slate-400" /> Baru saja
            </span>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Render Organisasi
  if (type === "tempat-magang" || type === "pendidikan") {
    return (
      <Card className="hover:shadow-md transition-all border-slate-200 flex items-center p-4 gap-4">
        <Avatar className="w-14 h-14 rounded-lg border bg-slate-50">
          <AvatarImage src={item.logo} alt={item.name} />
          <AvatarFallback className="rounded-lg bg-slate-100 text-slate-400 font-bold">
            {item.name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-slate-900 truncate">{item.name}</h3>
          <p className="text-xs text-blue-600 font-semibold mb-1">
            {item.type}
          </p>
          <div className="flex items-center gap-1 text-slate-400 text-[11px]">
            <MapPin size={12} />
            <span className="truncate">{item.addresses?.[0]?.detail}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="text-slate-300">
          <ChevronRight size={20} />
        </Button>
      </Card>
    );
  }

  // Render Anggota
  if (type === "anggota") {
    return (
      <Card className="hover:shadow-md transition-all border-slate-200 text-center overflow-hidden">
        <CardHeader className="pb-2 flex flex-col items-center">
          <Avatar className="w-20 h-20 border-4 border-white shadow-sm">
            <AvatarImage src={item.avatar} className="object-cover" />
            <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-base mt-2">{item.name}</CardTitle>
          <p className="text-xs text-blue-600 font-bold">{item.role_display}</p>
        </CardHeader>
        <CardContent className="pb-4">
          <p className="text-[11px] text-slate-500 line-clamp-1">
            {item.institution}
          </p>
        </CardContent>
        <CardFooter className="p-0 border-t">
          <Button
            variant="ghost"
            className="w-full rounded-none h-11 text-blue-600 text-xs font-bold hover:bg-blue-50"
          >
            Lihat Profil
          </Button>
        </CardFooter>
      </Card>
    );
  }

  // Render Blog
  if (type === "blog") {
    return (
      <Card className="hover:shadow-md transition-all border-slate-200 overflow-hidden group">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <Badge className="absolute top-3 left-3 bg-white/90 backdrop-blur text-slate-900 hover:bg-white/90 shadow-sm border-none text-[10px]">
            {item.category}
          </Badge>
        </div>
        <CardContent className="p-4">
          <h3 className="font-bold text-slate-900 leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors mb-4 min-h-[40px]">
            {item.title}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1.5">
              <Clock size={12} /> {item.readTime}
            </span>
            <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">
              Baca Selengkapnya
            </span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
}

function EmptyState({ label }) {
  return (
    <Card className="border-2 border-dashed bg-transparent shadow-none">
      <CardContent className="flex flex-col items-center justify-center py-20">
        <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
          <Heart size={32} className="text-slate-300" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900">
          Belum ada yang disimpan
        </h3>
        <p className="text-sm text-slate-500 mt-1 text-center">
          Cari dan simpan {label.toLowerCase()} favoritmu sekarang agar lebih
          mudah diakses.
        </p>
      </CardContent>
    </Card>
  );
}
