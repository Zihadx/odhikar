"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#0F2027] via-[#203A43] to-[#2C5364] text-white p-4">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl p-8"
      >
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold text-center mb-2 tracking-wide"
        >
          Welcome Back
        </motion.h1>

        <p className="text-center text-gray-300 mb-8 text-sm">
          Step into your world of creation and connection 🌍
        </p>

        <form className="space-y-5">
          <div>
            <label className="block text-sm text-gray-300 mb-2">Email</label>
            <Input
              type="email"
              placeholder="you@example.com"
              className="bg-white/10 border-white/20 focus:border-white/40 text-white"
            />
          </div>

          <div className="relative">
            <label className="block text-sm text-gray-300 mb-2">Password</label>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="bg-white/10 border-white/20 focus:border-white/40 text-white pr-10"
            />
            <div
              className="absolute top-9 right-3 cursor-pointer text-gray-400 hover:text-white"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </div>
          </div>

          <div className="text-right text-sm text-gray-400 hover:text-white cursor-pointer">
            Forgot password?
          </div>

          <Button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-90 transition rounded-xl py-3 text-lg"
          >
            <LogIn size={20} />
            Log In
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          Don’t have an account?{" "}
          <span className="text-indigo-400 hover:underline cursor-pointer">
            Create one
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center text-xs text-gray-500"
        >
          “Where creativity meets clarity.” — Nestico
        </motion.div>
      </motion.div>
    </div>
  );
}
