"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { auth } from "@/lib/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (auth.isLoggedIn()) {
      router.push("/");
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/@api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.message);
      return;
    }

    auth.save(data.user);

    const redirectTo = params.get("redirect") || "/";
    router.push(redirectTo);
  };

  return (
    <div className="flex min-h-screen w-full bg-gray-100 overflow-hidden">
      {/* KIRI: GAMBAR */}
      {/* Kita buat lebarnya lebih besar (65%) agar saat sisi kanan 'menarik' ke kiri, gambar tetap dominan */}
      <div className="hidden md:flex w-full md:w-[65%] relative h-screen">
        <img
          src="/images/login.png"
          alt="Login background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* KANAN: FORM */}
      {/* 
         - md:-ml-20: Memberikan margin negatif ke kiri agar menumpuk di atas gambar 
         - z-10: Memastikan layer ini di atas gambar
         - rounded-l-[50px] atau [60px]: Membuat lengkungan besar
      */}
      <div className="flex w-full md:w-[55%] flex-col justify-center items-center bg-white px-8 md:px-16 lg:px-24 py-12 md:rounded-l-[40px] md:-ml-20 z-10 shadow-2xl h-screen overflow-y-auto">
        <div className="w-full max-w-xl text-center space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
              Selamat Datang Kembali
            </h1>
            <p className="text-gray-500 text-lg">
              Silakan masukkan detail akun Anda
            </p>
          </div>

          <Button
            type="button"
            className="w-full h-14 text-lg font-medium flex items-center justify-center gap-4 border border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50 rounded-xl transition-all"
          >
            <FcGoogle className="text-3xl" /> Lanjutkan dengan Google
          </Button>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-sm font-semibold text-gray-400">ATAU</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="text-left space-y-2">
              <label className="text-base font-semibold text-gray-700 ml-1">
                Email
              </label>
              <Input
                type="email"
                placeholder="nama@email.com"
                className="h-14 text-lg px-4 rounded-xl border-gray-300 focus:border-black focus:ring-black"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="text-left space-y-2">
              <label className="text-base font-semibold text-gray-700 ml-1">
                Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                className="h-14 text-lg px-4 rounded-xl border-gray-300 focus:border-black focus:ring-black"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl">
                <p className="text-red-600 text-sm font-medium">{error}</p>
              </div>
            )}

            <Button
              className="w-full h-14 text-lg font-bold bg-gray-900 text-white hover:bg-black rounded-xl shadow-lg hover:shadow-xl transition-all mt-4"
              disabled={loading}
              type="submit"
            >
              {loading ? "Memproses..." : "Masuk Sekarang"}
            </Button>
          </form>

          <p className="text-base text-gray-600">
            Belum punya akun?{" "}
            <Link
              href="/register"
              className="text-blue-600 font-bold hover:text-blue-800 transition-colors"
            >
              Daftar disini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
