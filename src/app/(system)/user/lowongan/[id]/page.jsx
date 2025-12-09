"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function InternshipDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [job, setJob] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    let mounted = true;

    const fetchJob = async () => {
      try {
        // coba dua bentuk endpoint:
        // 1) /api/internships/{id}
        // 2) /api/internships?id={id}
        const tryUrls = [`/api/internships/${id}`, `/api/internships?id=${id}`];

        let res, data;
        for (const url of tryUrls) {
          res = await fetch(url);
          if (!res.ok) {
            // jika 404 atau error, coba url berikutnya
            continue;
          }
          data = await res.json();
          break;
        }

        if (!res || !res.ok) {
          throw new Error("Lowongan tidak ditemukan dari API");
        }

        // data bisa array atau object; normalisasi:
        const item = Array.isArray(data) ? data[0] : data;
        if (!item) throw new Error("Format data tidak valid");

        if (mounted) setJob(item);
      } catch (err) {
        console.error("fetch job error:", err);
        if (mounted) setError(err.message || "Gagal memuat detail");
      }
    };

    fetchJob();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (error) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <p className="text-red-600">Error: {error}</p>
        <Button onClick={() => router.back()} className="mt-4">
          Kembali
        </Button>
      </div>
    );
  }

  if (!job) {
    return <p className="p-6">Memuat detail...</p>;
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>{job.title ?? "Untitled Position"}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-2">
            <span className="font-semibold">Perusahaan:</span>{" "}
            {job.company_name ?? job.company ?? "-"}
          </p>
          <p className="mb-2">
            <span className="font-semibold">Lokasi:</span> {job.location ?? "-"}
          </p>
          <p className="mb-4 whitespace-pre-line">
            {job.description ?? job.body ?? "Deskripsi tidak tersedia."}
          </p>

          <div className="flex gap-2">
            <Link href="/internships">
              <Button variant="outline">Kembali</Button>
            </Link>
            {job.apply_url && (
              <a href={job.apply_url} target="_blank" rel="noreferrer">
                <Button>Lamar</Button>
              </a>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
