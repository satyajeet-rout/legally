"use client";

import api from "@/lib/api";
import { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function refresh() {
      try {
        const res = await api.post("/api/refresh");
        setAccessToken(res.data?.access_token);
      } catch (error) {
        setAccessToken(null);
      } finally {
        setIsLoading(false);
      }
    }
    refresh();
  }, []);

  return (
    <AuthContext.Provider
      value={{ accessToken, setAccessToken, isLoading, setIsLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return ctx;
};
