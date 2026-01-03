"use client";
import { Sidebar } from "@/components/ui/sidebar";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { accessToken, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !accessToken) router.replace("/login");
  }, [accessToken, isLoading]);

  return (
    <>
      {accessToken && (
        <div className="flex ">
          <Sidebar  />
          {children}
        </div>
      )}
    </>
  );
}
