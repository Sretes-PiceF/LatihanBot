"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/auth";

export default function ClientAuthRedirect() {
  const router = useRouter();

  useEffect(() => {
    if (auth.isLoggedIn()) router.push("/");
  }, [router]);

  return null;
}
