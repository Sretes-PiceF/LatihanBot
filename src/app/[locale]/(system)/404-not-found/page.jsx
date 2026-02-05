"use client";

import "@/app/globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function NotFound() {
    const router = useRouter();

    const handleGoHome = () => {
        const user = auth.getUser();
        if (user) {
            const roles = user.roles || [];
            // Check specific roles for specific dashboards
            if (roles.includes("support")) {
                router.push("/id/admin/support/dashboard");
            } else if (roles.includes("superadmin") || roles.includes("admin")) {
                router.push("/id/admin/dashboard");
            } else if (roles.includes("billing")) {
                router.push("/id/admin/billing/dashboard");
            } else {
                // Default member/user
                router.push("/id/dashboard");
            }
        } else {
            router.push("/");
        }
    };

    return (
        <html lang="id">
            <body>
                <div className="flex h-screen w-full flex-col items-center justify-center bg-white dark:bg-black p-4 text-center font-sans">
                    <div className="space-y-6">
                        <h1 className="text-9xl font-bold text-[#ff841f] select-none tracking-tight">
                            404
                        </h1>
                        <div className="space-y-4 max-w-[600px] mx-auto">
                            <h2 className="text-3xl font-bold text-[#1E293B] dark:text-white">
                                Halaman Tidak Ditemukan
                            </h2>
                            <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed">
                                Maaf, halaman yang Anda cari tidak dapat ditemukan.<br />
                                Mungkin halaman telah dipindahkan atau dihapus.
                            </p>
                            <div className="flex items-center justify-center gap-4 pt-4">
                                <Button
                                    onClick={handleGoHome}
                                    className="rounded-md bg-[#ff841f] hover:bg-[#ffc31f] text-white font-medium px-6 h-10 shadow-sm transition-colors cursor-pointer"
                                >
                                    Kembali ke Beranda
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </body>
        </html>
    );
}
