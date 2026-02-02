"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input, Button } from "@/components/ui";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate login - in production, use NextAuth or similar
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (email && password) {
      router.push("/browse");
    } else {
      setError("Please enter your email and password");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#141414] flex items-center justify-center px-4">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url(https://picsum.photos/seed/login/1920/1080)" }}
      />
      <div className="absolute inset-0 bg-black/60" />

      {/* Logo */}
      <Link href="/" className="absolute top-6 left-6 z-20">
        <h1 className="text-3xl md:text-4xl font-bold text-[#E50914]">STREAMFLIX</h1>
      </Link>

      {/* Login Form */}
      <motion.div
        className="relative z-10 w-full max-w-md bg-black/75 rounded-md p-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-white mb-8">Sign In</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="email"
            label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error && !email ? "Email is required" : undefined}
          />

          <Input
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={error && !password ? "Password is required" : undefined}
          />

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          <Button type="submit" className="w-full" loading={loading}>
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-gray-400 text-sm">
          <div className="flex items-center justify-between mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded bg-gray-600" />
              <span>Remember me</span>
            </label>
            <Link href="/help" className="hover:underline">
              Need help?
            </Link>
          </div>

          <p className="mt-6">
            New to StreamFlix?{" "}
            <Link href="/signup" className="text-white hover:underline">
              Sign up now
            </Link>
          </p>

          <p className="mt-4 text-xs text-gray-500">
            This page is protected by Google reCAPTCHA to ensure you&apos;re not a bot.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
