"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.message);
      return;
    }

    auth.save(data.user);
    router.push("/");
  };

  return (
    <div className="flex min-h-screen w-full bg-gray-100 overflow-hidden">
      {/* KIRI: GAMBAR */}
      <div className="hidden md:flex w-full md:w-[65%] relative h-screen">
        <img
          src="/images/login.png"
          alt="Register background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* KANAN: FORM */}
      <div className="flex w-full md:w-[55%] flex-col justify-center items-center bg-white px-8 md:px-16 lg:px-24 py-12 md:rounded-l-[40px] md:-ml-20 z-10 shadow-2xl h-screen overflow-y-auto">
        <div className="w-full max-w-xl text-center space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
              Buat Akun Baru
            </h1>
            <p className="text-gray-500 text-lg">
              Isi detail di bawah untuk mendaftar
            </p>
          </div>

          <Button
            type="button"
            className="w-full h-14 text-lg font-medium flex items-center justify-center gap-4 border border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50 rounded-xl transition-all"
          >
            <FcGoogle className="text-3xl" /> Daftar dengan Google
          </Button>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-sm font-semibold text-gray-400">ATAU</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <form className="space-y-6" onSubmit={handleRegister}>
            <div className="text-left space-y-2">
              <label className="text-base font-semibold text-gray-700 ml-1">
                Nama Lengkap
              </label>
              <Input
                placeholder="Nama lengkap"
                className="h-14 text-lg px-4 rounded-xl border-gray-300 focus:border-black focus:ring-black"
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="text-left space-y-2">
              <label className="text-base font-semibold text-gray-700 ml-1">
                Email
              </label>
              <Input
                type="email"
                placeholder="contoh@gmail.com"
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
              {loading ? "Memproses..." : "Daftar Sekarang"}
            </Button>
          </form>

          <p className="text-base text-gray-600">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="text-blue-600 font-bold hover:text-blue-800 transition-colors"
            >
              Masuk disini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
