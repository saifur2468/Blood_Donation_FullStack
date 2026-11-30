"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { showToast } from "@/components/ui/toast";

const loginSchema = z.object({
  email: z.string().email("Valid email dite hobe"),
  password: z.string().min(6, "Password kamti 6 character hote hobe"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  // Role onujayi redirect path set kora
  const redirectByRole = (role: string) => {
    const normalizedRole = role.toUpperCase();
    if (normalizedRole === "ADMIN") router.push("/dashboard/admin");
    else if (normalizedRole === "DONOR") router.push("/dashboard/donor");
    else router.push("/dashboard");
  };

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      const response = await fetch(`${backendUrl}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        const token = result.data?.accessToken || result.data?.token;
        const userObj = result.data?.user || result.data;
        const rawRole = userObj?.role || result.data?.role;
        const role = String(rawRole || "")
          .trim()
          .toUpperCase();

        if (!token || !role) {
          showToast("Login response invalid (token/role missing)", "error");
          return;
        }

        localStorage.setItem("accessToken", token);
        localStorage.setItem("userRole", role);
        localStorage.setItem("user", JSON.stringify({ ...userObj, role }));

        showToast("Login successful!", "success");
        redirectByRole(role);
      } else {
        showToast(result.message || "Login failed!", "error");
      }
    } catch (error) {
      console.error("Login error:", error);
      showToast("Something went wrong during login!", "error");
    }
  };

  const handleGoogleLogin = () => {
    const backendUrl =
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
    window.location.href = `${backendUrl}/api/v1/auth/google`;
  };

  const handleDemoLogin = (role: "ADMIN" | "PATIENT" | "DONOR") => {
    const demoUser = {
      id: "demo-id",
      name: "Demo User",
      email: `demo-${role.toLowerCase()}@gmail.com`,
      role: role,
    };

    localStorage.setItem("accessToken", "demo-token-" + role.toLowerCase());
    localStorage.setItem("userRole", role);
    localStorage.setItem("user", JSON.stringify(demoUser));

    showToast(`Logged in as Demo ${role}`, "success");
    redirectByRole(role);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-8 transition-colors">
      <div className="w-full max-w-5xl">
        {/* Top Back to Home Link */}
        {/* <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            Back to Home
          </Link>
        </div> */}

        {/* Main Split Card */}
        <div className="w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl dark:shadow-black/50 border border-slate-200/80 dark:border-slate-800 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Side Image & Quote Panel */}
          <div className="relative hidden lg:flex lg:col-span-5 flex-col justify-end p-8 xl:p-10 min-h-[620px] bg-slate-900">
            <img
              src="/blood-donor-animated-v2.svg"
              alt="Blood donation care"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

            {/* Bottom Text Overlay */}
            <div className="relative z-10 text-white space-y-3">
              <p className="text-xs font-medium tracking-wide text-slate-200/90">
                Kindred BloodLink Network
              </p>
              <blockquote className="font-serif text-2xl xl:text-[28px] font-bold leading-snug tracking-tight text-white">
                “Donate blood: save people and be saved.”
              </blockquote>
              <div className="pt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-200/90 font-medium">
                <span>10,000+ Verified Donors</span>
                <span>•</span>
                <span>24/7 Emergency Dispatch</span>
                <span>•</span>
                <span>Safe Clinical Screening</span>
              </div>
            </div>
          </div>

          {/* Right Side Form Panel */}
          <div className="lg:col-span-7 flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14 xl:px-16">
            {/* Heading */}
            <div className="mb-7">
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                Welcome Back
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1.5">
                Login to your account
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="user@example.com"
                  {...register("email")}
                  className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-600/30 focus:border-red-600 dark:focus:border-red-500 transition-all"
                />
                {errors.email && (
                  <p className="text-red-500 dark:text-red-400 text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs font-medium text-red-600 dark:text-red-400 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter Your Password"
                    {...register("password")}
                    className="w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl pl-4 pr-11 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-600/30 focus:border-red-600 dark:focus:border-red-500 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="text-red-500 dark:text-red-400 text-xs mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#B91C1C] hover:bg-[#991B1B] dark:bg-red-600 dark:hover:bg-red-500 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm disabled:opacity-50 cursor-pointer text-sm"
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200 dark:border-slate-800" />
              </div>
              <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
                <span className="bg-white dark:bg-slate-900 px-3 text-slate-400 dark:text-slate-500 font-medium">
                  OR
                </span>
              </div>
            </div>

            {/* Google Login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors text-sm cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.13 0-5.78-2.11-6.73-4.96H1.19v3.15C3.17 21.31 7.27 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.6H1.19C.43 8.13 0 9.87 0 12s.43 3.87 1.19 5.4l4.08-3.16z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.27 0 3.17 2.69 1.19 6.6l4.08 3.15c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              Continue with Google
            </button>

            {/* Quick Demo Login */}
            <div className="mt-7">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                Quick Demo Login
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Admin Demo */}
                <button
                  type="button"
                  onClick={() => handleDemoLogin("ADMIN")}
                  className="group flex flex-col items-start text-left bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/90 hover:border-red-300 dark:hover:border-red-500/50 p-3.5 rounded-xl transition-all cursor-pointer"
                >
                  <svg
                    className="w-4 h-4 text-red-600 dark:text-red-400 mb-2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                    />
                  </svg>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    Admin
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Demo
                  </span>
                </button>

                {/* Patient Demo */}
                <button
                  type="button"
                  onClick={() => handleDemoLogin("PATIENT")}
                  className="group flex flex-col items-start text-left bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/90 hover:border-red-300 dark:hover:border-red-500/50 p-3.5 rounded-xl transition-all cursor-pointer"
                >
                  <svg
                    className="w-4 h-4 text-red-600 dark:text-red-400 mb-2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                    />
                  </svg>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    Patient
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Demo
                  </span>
                </button>

                {/* Donor Demo */}
                <button
                  type="button"
                  onClick={() => handleDemoLogin("DONOR")}
                  className="group flex flex-col items-start text-left bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/90 hover:border-red-300 dark:hover:border-red-500/50 p-3.5 rounded-xl transition-all cursor-pointer"
                >
                  <svg
                    className="w-4 h-4 text-red-600 dark:text-red-400 mb-2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    Donor
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Demo
                  </span>
                </button>
              </div>
            </div>

            {/* Register Link */}
            <p className="text-center text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-7">
              Don&apos;t have an account?{" "}
              <Link
                href="/Register"
                className="text-red-600 dark:text-red-400 font-semibold hover:underline"
              >
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}