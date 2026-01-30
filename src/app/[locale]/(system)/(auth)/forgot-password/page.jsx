"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Mail, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || ""}/api/auth/forgot-password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message || "Gagal mengirim email reset password.",
        );
      }

      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Terjadi kesalahan. Silakan coba lagi nanti.");
    } finally {
      setLoading(false);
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
          {!submitted ? (
            <>
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Lupa Password?
                </h1>
                <p className="text-sm text-gray-500 dark:text-slate-400 mt-2">
                  Masukkan email Anda dan kami akan mengirimkan tautan untuk
                  mengatur ulang password Anda.
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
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
                      <Mail className="h-5 w-5" />
                      Kirim
                    </>
                  )}
                </Button>
              </form>
            </>
          ) : (
            /* Success State */
            <div className="text-center py-4 space-y-6">
              <div className="flex justify-center">
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-full">
                  <CheckCircle2 className="h-12 w-12 text-green-500 dark:text-green-400" />
                </div>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Cek Email Anda
                </h2>
                <p className="text-sm text-gray-500 dark:text-slate-400">
                  Kami telah mengirimkan instruksi reset password ke: <br />
                  <span className="font-semibold text-gray-900 dark:text-slate-200">
                    {email}
                  </span>
                </p>
              </div>
              <Button
                variant="outline"
                className="w-full h-12 rounded-xl border-gray-200 dark:border-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 mt-4 transition-colors"
                onClick={() => setSubmitted(false)}
              >
                Gunakan email lain
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
