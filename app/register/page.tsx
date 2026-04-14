"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, UserPlus, AlertCircle, CheckCircle2 } from "lucide-react";
import { signUpWithEmail, signInWithGoogle } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    const { error } = await signUpWithEmail(form.email, form.password, form.name);
    setLoading(false);

    if (error) {
      setError(error.message || "Registration failed. Please try again.");
    } else {
      setSuccess(true);
    }
  };

  const handleGoogleLogin = async () => {
    const { error } = await signInWithGoogle();
    if (error) setError("Google sign-up failed. Please try again.");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-elev8-navy relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 bg-hero-mesh" />
        <div className="absolute inset-0 noise opacity-50" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-elev8-blue to-elev8-blue-dark rounded-xl flex items-center justify-center">
            <span className="text-white font-display font-bold text-sm">E8</span>
          </div>
          <span className="font-display font-bold text-2xl text-white tracking-tight">
            ELEV8 VA
          </span>
        </div>

        <div className="relative z-10">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Start elevating your real estate{" "}
            <span className="text-gradient">business today</span>
          </h2>
          <p className="text-white/60 text-lg mb-10">
            Join 500+ real estate professionals who trust ELEV8 VA to handle
            their operations and marketing.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "Free", label: "to get started" },
              { value: "48hrs", label: "first delivery" },
              { value: "500+", label: "clients trust us" },
              { value: "15+", label: "countries served" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-4 border border-white/10"
              >
                <div className="font-display text-2xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-white/50 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-white/30 text-xs">
          © {new Date().getFullYear()} ELEV8 VA. All rights reserved.
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md py-8"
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

          {success ? (
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" />
              </div>
              <h2 className="font-display text-2xl font-bold text-elev8-navy mb-3">
                Account Created!
              </h2>
              <p className="text-elev8-gray mb-6">
                We&rsquo;ve sent a confirmation email to <strong>{form.email}</strong>.
                Please verify your email to activate your account.
              </p>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-6 py-3 bg-elev8-blue text-white font-semibold rounded-xl hover:bg-elev8-blue-dark transition-colors"
              >
                Go to Sign In
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h1 className="font-display text-3xl font-bold text-elev8-navy mb-2">
                  Create your account
                </h1>
                <p className="text-elev8-gray">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="text-elev8-blue hover:text-elev8-blue-dark font-medium transition-colors"
                  >
                    Sign in
                  </Link>
                </p>
              </div>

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

              <button
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-3 px-4 py-3.5 border-2 border-elev8-gray-mid hover:border-elev8-blue/40 rounded-xl text-elev8-navy font-medium transition-all duration-200 hover:bg-elev8-blue-pale/30 mb-6"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Continue with Google
              </button>

              <div className="relative flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-elev8-gray-mid" />
                <span className="text-xs text-elev8-gray">or register with email</span>
                <div className="flex-1 h-px bg-elev8-gray-mid" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-elev8-navy mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="John Smith"
                    className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-elev8-navy mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-elev8-navy mb-2">Password</label>
                  <div className="relative">
                    <input
                      type={showPass ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      required
                      placeholder="Minimum 6 characters"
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
                <div>
                  <label className="block text-sm font-medium text-elev8-navy mb-2">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="Repeat your password"
                    className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50"
                  />
                </div>
                <p className="text-xs text-elev8-gray">
                  By creating an account you agree to our{" "}
                  <Link href="/terms" className="text-elev8-blue hover:underline">Terms of Service</Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-elev8-blue hover:underline">Privacy Policy</Link>.
                </p>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-elev8-blue hover:bg-elev8-blue-dark disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-elev8-blue/20"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Create Account
                      <UserPlus className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
