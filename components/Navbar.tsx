"use client";

import Image from "next/image";
import { NavBar } from "./ui/tubelight-navbar";
import { useAuth } from "@/context/AuthContext";

export default function NavigationMenu() {
  const { accessToken } = useAuth();
  const privateNavItems = [{ name: "Dashboard", url: "/dashboard" }];
  const publicNavItems = [
    { name: "Signup", url: "/signup" },
    { name: "Login", url: "/login" },
  ];
  const sharedNavItems = [
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ];

  return (
    <div className="fixed top-0 left-5 right-5 px-5 py-2 mx-auto my-4 rounded-4xl flex items-center justify-between z-50">
      <Image
        src="/logo.PNG"
        alt="Legallyai"
        width={60}
        height={60}
        // className="bg-red-800"
      />

      <NavBar
        sharedNavItems={sharedNavItems}
        privateNavItems={privateNavItems}
        publicNavItems={publicNavItems}
        isLoggedIn={!!accessToken}
      />
    </div>
  );
}
