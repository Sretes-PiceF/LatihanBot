"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";
// Tambahkan import Eye dan EyeOff dari lucide-react
import { Loader2, ArrowRight, Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Tambahkan state untuk show password
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        },
      );

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        setError(data.message || "Gagal mendaftar. Silakan coba lagi.");
        return;
      }

      router.push("/signin");
    } catch (err) {
      setLoading(false);
      setError("Gagal terhubung ke server.");
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#f8f9fa] dark:bg-[#0f172a] p-4 font-sans selection:bg-[#F04E30] selection:text-white transition-colors duration-300">
      <div className="w-full max-w-[450px] space-y-6">
        {/* Logo / Brand Name */}
        <Link href="/" className="flex justify-center" prefetch={false}>
          <div className="flex items-center justify-center mb-4 space-x-3">
            <Image
              src="/images/maganghub.webp"
              alt="MagangHub Logo"
              width={48}
              height={48}
              className="w-10 h-10"
            />
            <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-[#F04E30] to-[#F9A01B]">
              MagangHub
            </h2>
          </div>
        </Link>

        {/* Card Container */}
        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-10 rounded-[24px] shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-500">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Buat akun baru
          </h1>

          {/* Google Register Button */}
          <Button
            type="button"
            variant="outline"
            className="w-full h-12 text-sm font-medium flex items-center justify-center gap-3 border-gray-200 dark:border-slate-700 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 dark:text-slate-300 transition-colors"
          >
            <FcGoogle className="text-xl" />
            <span>Daftar dengan Google</span>
          </Button>

          {/* Separator */}
          <div className="relative my-8 text-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-100 dark:border-slate-800"></span>
            </div>
            <span className="relative bg-white dark:bg-[#1e293b] px-4 text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-widest transition-colors">
              Atau
            </span>
          </div>

          <form className="space-y-5" onSubmit={handleRegister}>
            {/* Name Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-slate-300 ml-1">
                Nama Lengkap
              </label>
              <Input
                type="text"
                placeholder="Masukkan nama lengkap"
                className="h-12 bg-gray-50/50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 dark:text-white dark:placeholder:text-slate-500 rounded-xl focus:ring-[#F04E30] focus:border-[#F04E30] transition-all"
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-slate-300 ml-1">
                Email
              </label>
              <Input
                type="email"
                placeholder="email@example.com"
                className="h-12 bg-gray-50/50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 dark:text-white dark:placeholder:text-slate-500 rounded-xl focus:ring-[#F04E30] focus:border-[#F04E30] transition-all"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-slate-300 ml-1">
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"} // Tipe berubah sesuai state
                  placeholder="Buat password"
                  className="h-12 pr-10 bg-gray-50/50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 dark:text-white dark:placeholder:text-slate-500 rounded-xl focus:ring-[#F04E30] focus:border-[#F04E30] transition-all" // Tambahan pr-10 untuk ruang ikon
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-4 pr-5 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors focus:outline-none"
                >
                  {showPassword ? (
                    <Eye className="h-5 w-5" />
                  ) : (
                    <EyeOff className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-500 dark:text-red-400 text-xs font-medium text-center bg-red-50 dark:bg-red-900/20 py-2 rounded-lg border border-red-100 dark:border-red-900/30 transition-colors">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <Button
              className="w-full h-12 text-base font-bold text-white rounded-xl bg-linear-to-r from-[#F04E30] to-[#F9A01B] hover:opacity-90 transition-opacity mt-2 flex items-center justify-center gap-2 shadow-lg shadow-orange-200 dark:shadow-none"
              disabled={loading}
              type="submit"
            >
              {loading ? (
                <Loader2 className="animate-spin h-5 w-5" />
              ) : (
                <>
                  Daftar Sekarang <ArrowRight className="h-5 w-5" />
                </>
              )}
            </Button>
          </form>

          {/* Footer Card */}
          <div className="mt-2 text-center border-t border-gray-100 dark:border-slate-800 pt-6">
            <p className="text-sm text-gray-500 dark:text-slate-400">
              Sudah punya akun?{" "}
              <Link
                href="/signin"
                className="font-bold text-[#F04E30] hover:underline"
                prefetch={false}
              >
                Masuk disini
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
