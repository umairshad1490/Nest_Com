"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-hot-toast";
import { authSchema, AuthFormData } from "@/types/auth";
import { Mail, Lock, User, ShoppingBag } from "lucide-react";
import axiosInstance from "@/lib/axiosInstance";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const { user, refreshUser } = useAuth();
  const router = useRouter();

  // If user accesses /signin while already logged in, push them back to home
  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = async (data: AuthFormData) => {
    try {
      const endpoint = isLogin
        ? "/auth/login"
        : "/auth/signup";

      const payload = isLogin
        ? { email: data.email, password: data.password }
        : { email: data.email, password: data.password, name: data.name };

      const response = await axiosInstance.post(endpoint, payload);
      if (response.status === 200) {
        await refreshUser();
        toast.success(
          isLogin ? "Welcome back to your shop!" : "Welcome to the family!",
        );
      }

    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Authentication failed.";
      toast.error(typeof errorMessage === 'string' ? errorMessage : errorMessage[0] || "Authentication failed.");
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/auth/google`;
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left Side: Visual/Marketing Section (Visible on MD and up) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-primary items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070')] bg-cover bg-center" />
        <div className="relative z-10 text-white max-w-lg">
          <div className="flex items-center gap-2 mb-6">
            <ShoppingBag size={40} className="text-white" />
            <span className="text-3xl font-bold tracking-tighter">
              NestShop
            </span>
          </div>
          <h2 className="text-5xl font-bold mb-6 leading-tight">
            Start your premium shopping journey.
          </h2>
          <p className="text-lg opacity-90 leading-relaxed">
            Join thousands of users and get access to exclusive deals, fast
            shipping, and a seamless checkout experience.
          </p>
        </div>
        {/* Decorative Circle */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
      </div>

      {/* Right Side: Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden flex items-center gap-2 justify-center">
            <ShoppingBag size={32} className="text-primary" />
            <span className="text-2xl font-bold text-text-main">NestShop</span>
          </div>

          <div className="mb-8">
            <h1 className="h1">
              {isLogin ? "Login to Account" : "Join NestShop"}
            </h1>
            <p className="subheading mt-2">
              {isLogin
                ? "Welcome back! Please enter your details."
                : "Create an account to start shopping."}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {!isLogin && (
              <div>
                <label className="form-label">Full Name</label>
                <div className="input-wrapper">
                  <User className="input-icon" size={18} />
                  <input
                    {...register("name")}
                    className={
                      errors.name
                        ? "input-field-error pl-10"
                        : "input-with-icon"
                    }
                    placeholder="Enter your name"
                  />
                </div>
                {errors.name && (
                  <p className="error-message">{errors.name.message}</p>
                )}
              </div>
            )}

            <div>
              <label className="form-label">Email Address</label>
              <div className="input-wrapper">
                <Mail className="input-icon" size={18} />
                <input
                  {...register("email")}
                  className={
                    errors.email ? "input-field-error pl-10" : "input-with-icon"
                  }
                  placeholder="name@email.com"
                />
              </div>
              {errors.email && (
                <p className="error-message">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="form-label">Password</label>
              <div className="input-wrapper">
                <Lock className="input-icon" size={18} />
                <input
                  type="password"
                  {...register("password")}
                  className={
                    errors.password
                      ? "input-field-error pl-10"
                      : "input-with-icon"
                  }
                  placeholder="••••••••"
                />
              </div>
              {errors.password && (
                <p className="error-message">{errors.password.message}</p>
              )}
            </div>

            {isLogin && (
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full py-3.5 mt-2"
            >
              {isSubmitting
                ? "Processing..."
                : isLogin
                  ? "Sign In"
                  : "Create Account"}
            </button>
          </form>

          <button
            onClick={handleGoogleLogin}
            className="btn-outline w-full mt-4 flex items-center justify-center gap-3 py-3 font-bold"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          <p className="mt-8 text-center body-text text-sm">
            {isLogin ? "New to NestShop?" : "Already have an account?"}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 font-bold text-primary hover:underline"
            >
              {isLogin ? "Sign up for free" : "Log in here"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
