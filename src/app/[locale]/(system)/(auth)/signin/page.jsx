"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/LanguageProvider";
import { FcGoogle } from "react-icons/fc";
// Tambahkan import Eye dan EyeOff dari lucide-react
import { Loader2, LogIn, Eye, EyeOff } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { locale } = useLang();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Tambahkan state untuk show password
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (auth.isLoggedIn()) {
      router.push("/dashboard");
    }
  }, [router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const loginData = { email, password };
    const fetchOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    };

    const primaryUrl = `${
      process.env.NEXT_PUBLIC_API_URL || ""
    }/api/auth/login`;
    const fallbackUrl = `/${locale}/api/auth/login`;

    const attemptLogin = async (url, label) => {
      try {
        const res = await fetch(url, fetchOptions);
        const data = await res.json();
        if (!res.ok) throw new Error(data?.message || `Gagal di ${label}`);
        return { data, res };
      } catch (err) {
        throw err;
      }
    };

    try {
      const { data } = await Promise.any([
        attemptLogin(primaryUrl, "Server Utama"),
        attemptLogin(fallbackUrl, "Server Lokal"),
      ]);

      const sessionData = {
        ...data.user,
        id: data.user.id || data.user._id,
        token: data.token,
      };

      auth.save(sessionData);
      localStorage.setItem("session_user", JSON.stringify(sessionData));

      const redirectTo = params.get("redirect") || "/dashboard";
      router.push(redirectTo);
    } catch (err) {
      setLoading(false);
      setError("Email atau password salah.");
      console.error("Login All Failed:", err);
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
            Masuk ke akun Anda
          </h1>

          <Button
            type="button"
            variant="outline"
            className="w-full h-12 text-sm font-medium flex items-center justify-center gap-3 border-gray-200 dark:border-slate-700 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 dark:text-slate-300 transition-colors"
          >
            <FcGoogle className="text-xl" />
            <span>Masuk dengan Google</span>
          </Button>

          <div className="relative my-8 text-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-100 dark:border-slate-800"></span>
            </div>
            <span className="relative bg-white dark:bg-[#1e293b] px-4 text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-widest">
              Atau
            </span>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-slate-300 ml-1">
                Email
              </label>
              <Input
                type="email"
                placeholder="email@example.com"
                className="h-12 bg-gray-50/50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 dark:text-white dark:placeholder:text-slate-500 rounded-xl focus:ring-[#F04E30] focus:border-[#F04E30] transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-sm font-bold text-gray-700 dark:text-slate-300">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-[#F04E30] hover:underline"
                  prefetch={false}
                >
                  Lupa password?
                </Link>
              </div>

              {/* Wrapper relative untuk input password dan tombol mata */}
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"} // Ubah tipe dinamis
                  placeholder="Password"
                  className="h-12 pr-10 bg-gray-50/50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 dark:text-white rounded-xl focus:ring-[#F04E30] focus:border-[#F04E30] transition-all" // Tambahkan pr-10 agar teks tidak tertutup ikon
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors focus:outline-none"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-500 dark:text-red-400 text-xs font-medium text-center bg-red-50 dark:bg-red-900/20 py-2 rounded-lg">
                {error}
              </p>
            )}

            <Button
              className="w-full h-12 text-base font-bold text-white rounded-xl bg-linear-to-r from-[#F04E30] to-[#F9A01B] hover:opacity-90 transition-opacity mt-2 flex items-center justify-center gap-2 shadow-lg shadow-orange-200 dark:shadow-none"
              disabled={loading}
              type="submit"
            >
              {loading ? (
                <Loader2 className="animate-spin h-5 w-5" />
              ) : (
                <>
                  <LogIn className="h-5 w-5" /> Masuk
                </>
              )}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 dark:text-slate-400">
              Belum punya akun?{" "}
              <Link
                href="/signup"
                className="font-bold text-[#F04E30] hover:underline"
                prefetch={false}
              >
                Daftar sekarang
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center bg-[#f8f9fa] dark:bg-[#0f172a]">
          <Loader2 className="h-10 w-10 animate-spin text-[#F04E30]" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
