"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ComingSoon } from "@/components/coming-soon";
import { DashboardShell } from "@/components/dashboard-shell";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const token = window.localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
    }
  }, [router]);

  return (
    <DashboardShell>
      <ComingSoon title="Dashboard" />
    </DashboardShell>
  );
}

