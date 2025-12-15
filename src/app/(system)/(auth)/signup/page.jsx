"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { auth } from "@/lib/auth";

// UI Components
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// Icons
import { FcGoogle } from "react-icons/fc";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  ArrowRight,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
        }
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
    <div className="flex min-h-screen w-full overflow-hidden font-sans selection:bg-[#F04E30] selection:text-white">
      {/* --- KIRI: FORM --- */}
      {/* Note: rounded-r-[60px] dan -mr-28 digunakan agar form menumpuk ke arah kanan (ke arah gambar) */}
      <div className="flex w-full md:w-[55%] flex-col justify-center items-center bg-white px-8 md:px-12 lg:px-20 py-12 md:rounded-r-[60px] md:-mr-28 z-10 h-screen overflow-y-auto relative shadow-2xl shadow-black/20 order-1">
        <div className="w-full max-w-[470px] space-y-7 animate-in fade-in slide-in-from-left-8 duration-700">
          {/* HEADER */}
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-block p-2 bg-orange-50 rounded-lg mb-2 md:hidden">
              <div className="w-8 h-8 bg-gradient-to-r from-[#F04E30] to-[#F9A01B] rounded-md"></div>
            </div>
            <h1 className="text-3xl md:text-4xl text-center font-extrabold text-gray-900 tracking-tight">
              Buat Akun Baru
            </h1>
            {/* <p className="text-gray-500 text-base">
              Mulai perjalanan bisnis Anda bersama kami hari ini.
            </p> */}
          </div>

          {/* SOCIAL LOGIN */}
          <Button
            type="button"
            variant="outline"
            className="w-full h-12 text-base font-medium flex items-center justify-center gap-3 border-gray-200 text-gray-700 bg-white hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300 rounded-xl transition-all duration-200"
          >
            <FcGoogle className="text-2xl" />
            <span>Daftar dengan Google</span>
          </Button>

          {/* DIVIDER */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs font-bold text-gray-400 tracking-wider uppercase">
              atau email
            </span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* FORM */}
          <form className="space-y-4" onSubmit={handleRegister}>
            {/* Input Nama */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700 ml-1">
                Nama Lengkap
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400 group-focus-within:text-[#F04E30] transition-colors" />
                </div>
                <Input
                  placeholder="Nama Lengkap Anda"
                  className="h-12 pl-12 pr-4 rounded-xl border-gray-200 bg-gray-50/50 focus:bg-white transition-all focus:border-[#F04E30] focus:ring-2 focus:ring-[#F04E30]/20 placeholder:text-gray-400"
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Input Email */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700 ml-1">
                Email
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-[#F04E30] transition-colors" />
                </div>
                <Input
                  type="email"
                  placeholder="nama@gmail.com"
                  className="h-12 pl-12 pr-4 rounded-xl border-gray-200 bg-gray-50/50 focus:bg-white transition-all focus:border-[#F04E30] focus:ring-2 focus:ring-[#F04E30]/20 placeholder:text-gray-400"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Input Password */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700 ml-1">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-[#F04E30] transition-colors" />
                </div>
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="h-12 pl-12 pr-12 rounded-xl border-gray-200 bg-gray-50/50 focus:bg-white transition-all focus:border-[#F04E30] focus:ring-2 focus:ring-[#F04E30]/20 placeholder:text-gray-400"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
                <div className="bg-red-100 p-1 rounded-full text-red-600 shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-red-600 text-sm font-medium mt-0.5">
                  {error}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <Button
              className="w-full h-12 text-lg font-bold text-white rounded-xl shadow-[0_10px_20px_-10px_rgba(240,78,48,0.5)] hover:shadow-[0_15px_25px_-10px_rgba(240,78,48,0.6)] transition-all transform hover:-translate-y-0.5 mt-2 bg-gradient-to-r from-[#F04E30] to-[#F9A01B] hover:opacity-95 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={loading}
              type="submit"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" /> Memproses...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Daftar Sekarang <ArrowRight className="w-5 h-5 opacity-80" />
                </span>
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="text-center pt-2">
            <p className="text-sm text-gray-600">
              Sudah punya akun?{" "}
              <Link
                href="/signin"
                className="font-bold text-[#F04E30] hover:text-[#d13e24] transition-colors inline-flex items-center gap-1 hover:underline decoration-2 underline-offset-4"
              >
                Masuk disini
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* --- KANAN: GAMBAR --- */}
      <div className="hidden md:flex w-full md:w-[65%] relative h-screen order-2">
        <Image
          src="/images/login.png"
          alt="Register background"
          fill
          className="object-cover transition-transform duration-1000 hover:scale-105"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 to-black/20 mix-blend-multiply"></div>

        {/* Dekorasi Text */}
        <div className="absolute bottom-10 right-10 text-white z-20 max-w-lg hidden lg:block text-right animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h2 className="text-4xl font-bold mb-2">Join Komunitas Kita</h2>
          <p className="text-white/80 text-lg">
            Nikmati fitur eksklusif dan kemudahan manajemen dalam satu platform.
          </p>
        </div>
      </div>
    </div>
  );
}
