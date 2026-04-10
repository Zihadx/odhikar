"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Eye, EyeOff, LogIn, Mail, Lock, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070b16] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(99,102,241,0.28),transparent_38%),radial-gradient(circle_at_82%_12%,rgba(236,72,153,0.2),transparent_34%),radial-gradient(circle_at_50%_88%,rgba(14,165,233,0.2),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom_right,rgba(255,255,255,0.06),transparent_30%)]" />

      <div className="relative flex min-h-screen items-center justify-center p-4 sm:p-8">
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.97 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8"
      >
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white/90"
        >
          <Sparkles size={14} className="text-indigo-300" />
          Secure sign in
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-center text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Welcome back
        </motion.h1>

        <p className="mb-8 mt-3 text-center text-sm text-slate-300">
          Sign in to continue building with confidence.
        </p>

        <form className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Email
            </label>
            <div className="relative">
              <Mail
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <Input
                type="email"
                placeholder="you@example.com"
                className="h-11 border-white/15 bg-white/10 pl-10 text-white placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-indigo-400/70"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Password
            </label>
            <div className="relative">
              <Lock
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="h-11 border-white/15 bg-white/10 pl-10 pr-11 text-white placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-indigo-400/70"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-white/30 bg-transparent accent-indigo-500"
              />
              Remember me
            </label>
            <button
              type="button"
              className="text-sm text-slate-300 transition hover:text-white"
            >
              Forgot password?
            </button>
          </div>

          <Button
            type="submit"
            className="mt-1 h-11 w-full rounded-xl bg-linear-to-r from-indigo-500 via-violet-500 to-pink-500 text-base font-semibold shadow-lg shadow-indigo-700/30 transition hover:brightness-110"
          >
            <LogIn size={20} />
            Log In
          </Button>
        </form>

        <div className="mt-7 text-center text-sm text-slate-300">
          Don&apos;t have an account?{" "}
          <button
            type="button"
            className="font-medium text-indigo-300 transition hover:text-indigo-200 hover:underline"
          >
            Create one
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="mt-8 text-center text-xs text-slate-400"
        >
          By continuing, you agree to our Terms and Privacy Policy.
        </motion.div>
      </motion.div>
      </div>
    </div>
  );
}
