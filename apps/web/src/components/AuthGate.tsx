"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

const protectedRoutes = ["/cart", "/order", "/orders", "/reservations"];

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));

    if (!user && isProtected) {
      router.replace("/login");
      return;
    }

    if (user && (pathname === "/login" || pathname === "/signup")) {
      router.replace("/");
    }
  }, [user, isLoading, pathname, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen grid place-items-center bg-background px-margin-mobile text-center">
        <p className="font-sans text-body-lg text-on-surface-variant">Loading your session…</p>
      </div>
    );
  }

  return <>{children}</>;
}
