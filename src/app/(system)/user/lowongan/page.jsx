"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function InternshipsPage() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

    useEffect(() => {

    }, [])
 

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Lowongan Magang</h1>

      {loading && <p className="text-sm text-gray-500">Memuat data...</p>}

      {error && (
        <p className="text-red-600 bg-red-50 p-3 rounded-lg border mb-3">
          {error}
        </p>
      )}

      {internships.length === 0 && !loading && !error && (
        <p className="text-sm text-gray-500">Belum ada lowongan.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {internships.map((job) => (
          <Card key={job.id}>
            <CardHeader>
              <CardTitle>{job.title}</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm mb-2">
                <span className="font-semibold">Perusahaan: </span>
                {job.company_name || "-"}
              </p>

              <p className="text-sm mb-4">
                <span className="font-semibold">Lokasi: </span>
                {job.location || "-"}
              </p>

              <Link href={`/internships/${job.id}`}>
                <Button className="w-full">Lihat Detail</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
