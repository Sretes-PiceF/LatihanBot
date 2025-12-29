"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { Loader2, LogIn } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();

  // Pastikan inisialisasi selalu string kosong agar tidak "uncontrolled"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    const fallbackUrl = "/api/auth/login";

    const attemptLogin = async (url, label) => {
      try {
        const res = await fetch(url, fetchOptions);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data?.message || `Gagal di ${label}`);
        }

        console.log(`Berhasil login menggunakan: ${label}`);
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
      setError(
        "Email/Password salah atau server sedang tidak dapat dijangkau."
      );
      console.error("Login All Failed:", err);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#f8f9fa] dark:bg-slate-950 p-4 font-sans selection:bg-[#F04E30] selection:text-white transition-colors duration-300">
      <div className="w-full max-w-[450px] space-y-6">
        {/* Logo / Brand Name */}
        <Link href="/" className="flex justify-center">
          <div className="flex items-center justify-center mb-4 space-x-3">
            <Image
              src="/images/maganghublogo.png"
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
        <div className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-[24px] shadow-xl shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-500">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Masuk ke akun Anda
          </h1>

          <Button
            type="button"
            variant="outline"
            className="w-full h-12 text-sm font-medium flex items-center justify-center gap-3 border-gray-200 dark:border-slate-700 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
          >
            <FcGoogle className="text-xl" />
            <span className="text-gray-600 dark:text-slate-300">
              Masuk dengan Google
            </span>
          </Button>

          <div className="relative my-8 text-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-100 dark:border-slate-800"></span>
            </div>
            <span className="relative bg-white dark:bg-slate-900 px-4 text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-widest">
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
                className="h-12 bg-gray-50/50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 rounded-xl focus:ring-[#F04E30] focus:border-[#F04E30] dark:text-slate-100 transition-all"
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
                  title="Lupa password"
                  className="text-xs font-semibold text-[#F04E30] hover:underline"
                >
                  Lupa password?
                </Link>
              </div>
              <Input
                type="password"
                placeholder="Password"
                className="h-12 bg-gray-50/50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 rounded-xl focus:ring-[#F04E30] focus:border-[#F04E30] dark:text-slate-100 transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="text-red-500 dark:text-red-400 text-xs font-medium text-center bg-red-50 dark:bg-red-950/30 py-2 rounded-lg">
                {error}
              </p>
            )}

            <Button
              className="w-full h-12 text-base font-bold text-white rounded-xl bg-linear-to-r from-[#F04E30] to-[#F9A01B] hover:opacity-90 transition-opacity mt-2 flex items-center justify-center gap-2 shadow-lg shadow-orange-200 dark:shadow-orange-900/20"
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
        <div className="flex h-screen w-full items-center justify-center bg-white dark:bg-slate-950">
          <Loader2 className="h-10 w-10 animate-spin text-[#F04E30]" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
