"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation"; // Fixed
import Link from "next/link";
import api from "@/lib/api";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import NavigationMenu from "@/components/Navbar";

const signupSchema = z.object({
  firmName: z.string().min(3, "Name must be at least 3 characters long"),
  email: z.string().email("Must be valid email"),
  password: z.string().min(8, "Must be atleast 8 character long"),
});

type SignupUser = z.infer<typeof signupSchema>;

export default function Signup() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const { accessToken, setAccessToken, isLoading, setIsLoading } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupUser>({
    resolver: zodResolver(signupSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: SignupUser) => {
    try {
      setIsLoading(true);

      const response = await api.post("/api/signup", data);
      const token = response.data?.access_token;
      setAccessToken(token);
      toast.success("Signup Succesfull");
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
            <Card className="w-full max-w-[480px] shadow-lg">
              <CardHeader className="space-y-2">
                <CardTitle>Create Your Firm Account</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Firm Name */}
                  <div className="space-y-2">
                    <Label htmlFor="firmName">Firm Name</Label>
                    <Input
                      id="firmName"
                      type="text"
                      placeholder="Enter your law firm name"
                      {...register("firmName")}
                    />
                    {errors.firmName && (
                      <p className="text-red-600 text-sm">
                        {errors.firmName.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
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

                  {/* Password */}
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        {...register("password")}
                        minLength={8}
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-red-600 text-sm">
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  {/* Terms Checkbox */}
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="terms"
                      checked={agreedToTerms}
                      onCheckedChange={(checked) =>
                        setAgreedToTerms(checked === true)
                      }
                      required
                    />
                    <Label
                      htmlFor="terms"
                      className="text-sm cursor-pointer leading-relaxed"
                    >
                      I agree to the{" "}
                      <a href="#" className="text-primary hover:underline">
                        Terms
                      </a>{" "}
                      &{" "}
                      <a href="#" className="text-primary hover:underline">
                        Privacy Policy
                      </a>
                    </Label>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full bg-violet-500 cursor-pointer hover:bg-violet-700"
                    disabled={isLoading || !agreedToTerms}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating Account...
                      </>
                    ) : (
                      "Create Firm Account"
                    )}
                  </Button>
                </form>

                {/* Footer Links */}
                <div className="mt-6 text-center text-sm text-gray-600">
                  Already have an account?{" "}
                  <Link href="/login" className="text-primary hover:underline">
                    Log In
                  </Link>
                </div>
              </CardContent>
            </Card>
          </main>
        </>
      )}
    </>
  );
}
