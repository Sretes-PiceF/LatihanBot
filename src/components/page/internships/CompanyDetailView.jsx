"use client";

import React from "react";
import { MapPin, ExternalLink, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function CompanyDetailView({ organization }) {
  if (!organization) return null;

  // Data galeri statis untuk menyamakan visual dengan referensi
  const galleryImages = [1, 2, 3].map((i) => ({
    src: `https://picsum.photos/800/600?random=${organization.id + i}`,
    title: `Dokumentasi Kegiatan ${i}`,
  }));

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-300">
      {/* 1. DESKRIPSI (Identik dengan CompanyDetailPage) */}
      <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
        <CardHeader>
          <CardTitle className="text-xl text-gray-800 dark:text-gray-100">
            Deskripsi
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm md:prose-base text-gray-600 dark:text-gray-300 max-w-none whitespace-pre-line leading-relaxed dark:prose-invert">
            {organization.description ||
              `Deskripsi lengkap mengenai ${organization.name} belum tersedia.`}
          </div>
        </CardContent>
      </Card>

      {/* 2. LOKASI KANTOR (Identik dengan CompanyDetailPage) */}
      {organization.addresses && organization.addresses.length > 0 && (
        <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
          <CardHeader>
            <CardTitle className="text-xl text-gray-800 dark:text-gray-100 flex items-center gap-2">
              Lokasi Kantor
              <Badge
                variant="outline"
                className="font-normal text-xs dark:border-gray-600 dark:text-gray-300"
              >
                {organization.addresses.length} Cabang
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {organization.addresses.map((loc, index) => {
              const locationMapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                loc.detail,
              )}`;
              return (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row gap-4 ${
                    index !== organization.addresses.length - 1
                      ? "pb-4 border-b border-gray-100 dark:border-gray-800"
                      : ""
                  }`}
                >
                  <div className="w-full md:w-48 h-32 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden flex-shrink-0 relative group">
                    <iframe
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        loc.detail,
                      )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                      className="w-full h-full grayscale-[0.2] dark:grayscale-[0.5] dark:invert-[0.9] dark:contrast-[0.85]"
                    ></iframe>
                    <a
                      href={locationMapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-2 right-2 bg-white/90 dark:bg-slate-800/90 p-1.5 rounded-full shadow-sm hover:bg-white dark:hover:bg-slate-700 transition-colors z-10"
                      title="Buka di Google Maps"
                    >
                      <ExternalLink className="w-3 h-3 text-gray-600 dark:text-gray-300" />
                    </a>
                  </div>

                  <div className="flex-1 space-y-2">
                    <h4 className="font-bold text-gray-800 dark:text-gray-100 text-base flex items-center justify-between">
                      {loc.label || `Kantor ${index + 1}`}
                      {index === 0 && (
                        <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-900/50 border-0 text-[10px]">
                          Utama
                        </Badge>
                      )}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {loc.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* 3. GALERI KEGIATAN (Identik dengan CompanyDetailPage) */}
      <Card className="border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-900">
        <CardHeader>
          <CardTitle className="text-xl text-gray-800 dark:text-gray-100">
            Galeri Kegiatan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2">
            {galleryImages.map((imgItem, index) => (
              <div
                key={index}
                className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-md overflow-hidden relative group cursor-pointer"
              >
                <img
                  src={imgItem.src}
                  alt={imgItem.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                  <ExternalLink className="w-6 h-6 text-white drop-shadow-md" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
