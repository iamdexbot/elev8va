"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, LogIn, AlertCircle } from "lucide-react";
import { signInWithEmail, signInWithGoogle } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await signInWithEmail(email, password);
    setLoading(false);
    if (error) {
      setError("Invalid email or password. Please try again.");
    } else {
      router.push("/dashboard");
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    const { error } = await signInWithGoogle();
    if (error) setError("Google sign-in failed. Please try again.");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-elev8-navy relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="absolute inset-0 noise opacity-50" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-elev8-blue to-elev8-blue-dark rounded-xl flex items-center justify-center">
            <span className="text-white font-display font-bold text-sm">E8</span>
          </div>
          <span className="font-display font-bold text-2xl text-white tracking-tight">
            ELEV8 VA
          </span>
        </div>

        <div className="relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
          >
            Welcome back to your{" "}
            <span className="text-gradient">Real Estate Hub</span>
          </motion.h2>
          <p className="text-white/60 text-lg">
            Track requests, download deliverables, and manage your real estate
            operations — all in one place.
          </p>

          {/* Feature list */}
          <div className="mt-10 space-y-4">
            {[
              "Submit video rendering requests",
              "Manage virtual assistant tasks",
              "Download completed deliverables",
              "Real-time project tracking",
            ].map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-5 h-5 rounded-full bg-elev8-blue/20 border border-elev8-blue/40 flex items-center justify-center flex-shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-elev8-blue-light" />
                </div>
                <span className="text-white/70 text-sm">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-white/30 text-xs">
          © {new Date().getFullYear()} ELEV8 VA. All rights reserved.
        </div>
      </div>

      {/* Right panel — Login form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-gradient-to-br from-elev8-blue to-elev8-blue-dark rounded-lg flex items-center justify-center">
              <span className="text-white font-display font-bold text-xs">E8</span>
            </div>
            <span className="font-display font-bold text-xl text-elev8-navy">
              ELEV8 VA
            </span>
          </div>

          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-elev8-navy mb-2">
              Sign in to your account
            </h1>
            <p className="text-elev8-gray">
              Don&rsquo;t have an account?{" "}
              <Link
                href="/register"
                className="text-elev8-blue hover:text-elev8-blue-dark font-medium transition-colors"
              >
                Create one free
              </Link>
            </p>
          </div>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </motion.div>
          )}

          {/* Google OAuth */}
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 px-4 py-3.5 border-2 border-elev8-gray-mid hover:border-elev8-blue/40 rounded-xl text-elev8-navy font-medium transition-all duration-200 hover:bg-elev8-blue-pale/30 mb-6"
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
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          <div className="relative flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-elev8-gray-mid" />
            <span className="text-xs text-elev8-gray">or sign in with email</span>
            <div className="flex-1 h-px bg-elev8-gray-mid" />
          </div>

          {/* Email form */}
          <form onSubmit={handleEmailLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-elev8-navy mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-elev8-navy">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-elev8-blue hover:text-elev8-blue-dark transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-elev8-gray hover:text-elev8-navy transition-colors"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-elev8-blue hover:bg-elev8-blue-dark disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-elev8-blue/20"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <LogIn className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
