"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { Loader2, LogIn } from "lucide-react"; // Menggunakan LogIn icon agar mirip gambar

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();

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

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = res.ok ? await res.json() : null;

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
    <div className="flex min-h-screen w-full items-center justify-center bg-[#f8f9fa] p-4 font-sans selection:bg-[#F04E30] selection:text-white">
      <div className="w-full max-w-[450px] space-y-6">
        {/* Logo / Brand Name */}
       <div className="flex items-center justify-center mb-4 space-x-3">
  <Image src="/images/maganghub.png" alt="MagangHub Logo" width={48} height={48} className="w-10 h-10" />

  <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-[#F04E30] to-[#F9A01B]">
    MagangHub
  </h2>
</div>


        {/* Card Container */}
        <div className="bg-white p-8 md:p-10 rounded-[24px] shadow-xl shadow-gray-200/50 border border-gray-100  animate-in fade-in zoom-in-95 duration-500">
          <h1 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Masuk ke akun Anda
          </h1>

          {/* Google Login Button */}
          <Button
            type="button"
            variant="outline"
            className="w-full h-12 text-sm font-medium flex items-center justify-center gap-3 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <FcGoogle className="text-xl" />
            <span className="text-gray-600">Masuk dengan Google</span>
          </Button>

          {/* Separator */}
          <div className="relative my-8 text-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-100"></span>
            </div>
            <span className="relative bg-white px-4 text-xs font-medium text-gray-400 uppercase tracking-widest">
              Atau
            </span>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">
                Email
              </label>
              <Input
                type="email"
                placeholder="email@example.com"
                className="h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:ring-[#F04E30] focus:border-[#F04E30] transition-all"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-sm font-bold text-gray-700">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-[#F04E30] hover:underline"
                >
                  Lupa password?
                </Link>
              </div>
              <Input
                type="password"
                placeholder="Password"
                className="h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:ring-[#F04E30] focus:border-[#F04E30] transition-all"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="text-red-500 text-xs font-medium text-center bg-red-50 py-2 rounded-lg">
                {error}
              </p>
            )}

            {/* Login Button */}
            <Button
              className="w-full h-12 text-base font-bold text-white rounded-xl bg-linear-to-r from-[#F04E30] to-[#F9A01B] hover:opacity-90 transition-opacity mt-2 flex items-center justify-center gap-2 shadow-lg shadow-orange-200"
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

          {/* Footer Card */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Belum punya akun?{" "}
              <Link href="/signup" className="font-bold text-[#F04E30] hover:underline">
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
        <div className="flex h-screen w-full items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-[#F04E30]" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}