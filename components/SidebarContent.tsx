"use client";

import {
  Home,
  FileText,
  Users,
  Briefcase,
  Upload,
  Settings,
  Scale,
  LogOut,
  Loader2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import api from "@/lib/api";
import { toast } from "sonner";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Clients", href: "/clients", icon: Users },
  { label: "Team", href: "/team", icon: Briefcase },
  { label: "Upload", href: "/upload", icon: Upload },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function SidebarContent() {
  const router = useRouter();
  const path = usePathname();
  const [activeItem, setActiveItem] = useState<null | string>();
  const { setAccessToken, isLoading, setIsLoading } = useAuth();

  useEffect(() => {
    const pathName = path.split("/")[1];
    setActiveItem(pathName);
  }, [activeItem]);

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      const response = await api.post("/api/logout");
      setAccessToken(null);
      toast("Logout Successfully");
      router.push("/login");
    } catch (error: any) {
      toast("Logout Failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed min-w-[220px] h-screen flex flex-col items-center bg-white border-r border-gray-200">
      {/* Logo Section */}
      <Link
        href="/dashboard"
        className="w-full border-b border-gray-200 flex gap-3 items-center p-4 bg-white cursor-pointer"
      >
        <div className="relative w-10 h-10 rounded-lg flex items-center justify-center">
          <Image src="/logo.PNG" alt="legally ai" width={50} height={50} />
        </div>
        <h1 className="font-semibold text-xl text-primary tracking-tight">
          Legally AI
        </h1>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 w-full p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.href.split("/")[1];
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 font-medium group ${
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/25"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Icon
                className={`h-5 w-5 ${
                  isActive
                    ? "text-white"
                    : "text-gray-400 group-hover:text-gray-600"
                }`}
              />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section - Optional for future use */}
      <div className="w-full flex flex-col items-center justify-between gap-4 p-4 border-t border-gray-200">
        <Button
          type="submit"
          className="w-full bg-violet-500 hover:bg-violet-700 cursor-pointer"
          disabled={isLoading}
          onClick={handleLogout}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              logging out...
            </>
          ) : (
            <>
              <LogOut />
              Login Out
            </>
          )}
        </Button>

        <div className="text-xs text-gray-500 text-center">
          © 2025 Legally AI
        </div>
      </div>
    </div>
  );
}
