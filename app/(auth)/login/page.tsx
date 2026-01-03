"use client";

import { useContext, useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation"; // Fixed
import Link from "next/link";
import api from "@/lib/api";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { toast } from "sonner";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuth } from "@/context/AuthContext";
import NavigationMenu from "@/components/Navbar";

export const loginSchema = z.object({
  email: z.string().email("Must be valid email"),
  password: z.string().min(8, "Must be atleast 8 character long"),
});

export type LoginUser = z.infer<typeof loginSchema>;

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const { accessToken, setAccessToken, isLoading, setIsLoading } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginUser>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: LoginUser) => {
    try {
      setIsLoading(true);
      const response = await api.post("/api/login", data);
      const token = response.data?.access_token;
      setAccessToken(token);
      toast.success("Login Succesfull");
      router.replace("/dashboard");
    } catch (error: any) {
      toast.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isLoading && accessToken) router.replace("/dashboard");
  }, [accessToken, isLoading]);

  return (
    <>
      {!accessToken && (
        <>
          <HeroGeometric />
          <NavigationMenu />
          <main className="absolute top-28 left-20 right-20 z-50 flex items-center justify-center">
            {/* Main Card */}
            <Card className="w-full max-w-[480px] shadow-lg mt-16">
              <CardHeader className="space-y-1 text-center">
                <CardTitle>Log In to Your Firm</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Email Field */}
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="smith@law.com"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="text-red-600 text-sm">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        {...register("password")}
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                      {errors.password && (
                        <p className="text-red-600 text-sm">
                          {errors.password.message}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <a
                        href="#"
                        className="text-sm text-violet-500 hover:text-violet-700 transition-colors"
                      >
                        Forgot password?
                      </a>
                    </div>
                  </div>

                  {/* Login Button */}
                  <Button
                    type="submit"
                    className="w-full bg-violet-500 hover:bg-violet-700 cursor-pointer"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        logging...
                      </>
                    ) : (
                      "Login In"
                    )}
                  </Button>
                </form>
              </CardContent>
              <CardFooter className="flex justify-center">
                <p className="text-sm text-slate-600">
                  Don't have an account?{" "}
                  <Link
                    href="/signup"
                    className="text-violet-500 hover:text-violet-700 transition-colors"
                  >
                    Sign Up
                  </Link>
                </p>
              </CardFooter>
            </Card>
          </main>
        </>
      )}
    </>
  );
}
