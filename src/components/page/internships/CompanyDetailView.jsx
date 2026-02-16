"use client";

import React from "react";
import {
  Globe,
  Mail,
  MapPin,
  Building2,
  ExternalLink,
  Info,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function CompanyDetailView({ organization }) {
  if (!organization) return null;

  // Mendapatkan link pencarian maps
  const mainMapsLink = (address) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      {/* 1. Deskripsi Perusahaan */}
      <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900 overflow-hidden">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <Info className="w-5 h-5 text-orange-500" />
            Tentang Perusahaan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line">
              {organization.description ||
                "Deskripsi perusahaan belum tersedia."}
            </p>
          </div>

          <Separator className="my-6" />

          {/* Info Ringkas: Website & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href={organization.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-orange-50 dark:hover:bg-orange-950/20 transition-colors group"
            >
              <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                <Globe className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Website Resmi
                </p>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200 group-hover:text-orange-600 transition-colors">
                  {organization.website || "-"}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-orange-50 dark:hover:bg-orange-950/20 transition-colors group">
              <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                <Mail className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Email Kontak
                </p>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  {organization.email || "-"}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 2. Lokasi Kantor (Mirip di Company Detail Page) */}
      {organization.addresses && organization.addresses.length > 0 && (
        <Card className="border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900">
          <CardHeader>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-500" />
              Lokasi Kantor
              <Badge variant="outline" className="font-medium text-xs ml-2">
                {organization.addresses.length} Cabang
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {organization.addresses.map((loc, index) => (
              <div
                key={index}
                className={cn(
                  "flex flex-col md:flex-row gap-6",
                  index !== organization.addresses.length - 1 &&
                    "pb-6 border-b border-slate-100 dark:border-slate-800",
                )}
              >
                {/* Map Preview */}
                <div className="w-full md:w-64 h-40 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden relative group shrink-0">
                  <iframe
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(loc.detail)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    className="grayscale-[0.2] dark:invert-[0.9] dark:contrast-[0.8]"
                  />
                  <a
                    href={mainMapsLink(loc.detail)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-2 right-2 bg-white/90 dark:bg-slate-800/90 p-2 rounded-full shadow-md hover:bg-orange-500 hover:text-white transition-all z-10"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Address Details */}
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">
                      {loc.label || `Kantor ${index + 1}`}
                    </h4>
                    {index === 0 && (
                      <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-none">
                        Pusat
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {loc.detail}
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-xs text-[#F04E30] font-bold">
                    <Building2 className="w-3.5 h-3.5" />
                    {organization.type || "Pihak Swasta"}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// Fungsi helper untuk classname (pastikan sudah ada di lib/utils)
function cn(...inputs) {
  return inputs.filter(Boolean).join(" ");
}
