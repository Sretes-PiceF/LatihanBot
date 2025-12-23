"use client";

import { useState, useEffect, Suspense } from "react"; // Tambahkan Suspense
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";

// --- KOMPONEN UTAMA FORM ---
function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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

    try {
      const res = await fetch(
  `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  }
);


      const data = (await res.ok) ? await res.json() : null;

      if (!res.ok) {
        setLoading(false);
        setError(data?.message || "Email atau password salah.");
        return;
      }

      auth.save({
  ...data.user,
  token: data.token,
});

      setLoading(false);

      const redirectTo = params.get("redirect") || "/dashboard";
      router.push(redirectTo);
    } catch (err) {
      setLoading(false);
      setError("Gagal terhubung ke server.");
    }
  };

  return (
    <div className="flex min-h-screen w-full overflow-hidden font-sans selection:bg-[#F04E30] selection:text-white">
      {/* --- KIRI: GAMBAR BACKGROUND --- */}
      <div className="hidden md:flex w-full md:w-[60%] relative h-screen">
        <Image
          src="/images/login.png"
          alt="Login background"
          fill
          className="object-cover transition-transform duration-1000 hover:scale-105"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/60 to-black/20 mix-blend-multiply"></div>
        <div className="absolute bottom-10 left-10 text-white z-20 max-w-lg hidden lg:block animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h2 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
            Maganghub.com
          </h2>
          <p className="text-white/80 text-lg">
            Kelola manajemen magang dengan lebih mudah, cepat, dan efisien.
          </p>
        </div>
      </div>

      {/* --- KANAN: FORM --- */}
      <div className="flex w-full md:w-[50%] flex-col justify-center items-center bg-white px-8 md:px-12 lg:px-20 py-12 md:rounded-l-[60px] md:-ml-28 z-10 h-screen overflow-y-auto relative">
        <div className="w-full max-w-[480px] space-y-7 animate-in fade-in slide-in-from-right-8 duration-700">
          <div className="space-y-2 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 tracking-tight">
              Selamat Datang Kembali
            </h1>
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full h-12 text-base font-medium flex items-center justify-center gap-3 border-gray-200 rounded-xl"
          >
            <FcGoogle className="text-2xl" />
            <span>Masuk dengan Google</span>
          </Button>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs font-bold text-gray-400 uppercase">
              atau email
            </span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700">
                Email
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="email"
                  placeholder="example@gmail.com"
                  className="h-12 pl-12 rounded-xl"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-gray-700">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  size="sm"
                  className="text-xs text-[#F04E30]"
                >
                  Lupa Password?
                </Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="h-12 pl-12 pr-12 rounded-xl"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm font-medium">{error}</p>
            )}

            <Button
              className="w-full h-12 text-lg font-bold text-white rounded-xl bg-linear-to-r from-[#F04E30] to-[#F9A01B]"
              disabled={loading}
              type="submit"
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                "Masuk Sekarang"
              )}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Belum memiliki akun?{" "}
              <Link href="/signup" className="font-bold text-[#F04E30]">
                Ajukan Magang
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- EXPORT DEFAULT YANG DIBUNGKUS SUSPENSE ---
export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-orange-500" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
