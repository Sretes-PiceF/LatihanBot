"use client";

import Link from "next/link";
import { LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function LoginDialog({ open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] text-center">
        <DialogHeader>
          <div className="mx-auto bg-orange-100 p-3 rounded-full w-fit mb-2">
            <LogIn className="w-6 h-6 text-orange-600" />
          </div>
          <DialogTitle className="text-xl text-center">
            Login Diperlukan
          </DialogTitle>
          <DialogDescription className="text-center">
            Anda perlu masuk ke akun Anda untuk melakukan tindakan ini (Melamar,
            Follow, atau Review).
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <Button asChild className="w-full bg-orange-600 hover:bg-orange-700">
            <Link href="/signin">Masuk Sekarang</Link>
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-muted-foreground">
                Belum punya akun?
              </span>
            </div>
          </div>

          <Button asChild variant="outline" className="w-full">
            <Link href="/signup">
              <UserPlus className="mr-2 h-4 w-4" /> Daftar Akun Baru
            </Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
