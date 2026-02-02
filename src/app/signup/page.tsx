"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input, Button } from "@/components/ui";

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStep(2);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate signup - in production, use NextAuth or similar
    await new Promise((resolve) => setTimeout(resolve, 1500));

    router.push("/browse");
  };

  return (
    <div className="min-h-screen bg-[#141414] flex items-center justify-center px-4">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url(https://picsum.photos/seed/signup/1920/1080)" }}
      />
      <div className="absolute inset-0 bg-black/60" />

      {/* Logo */}
      <Link href="/" className="absolute top-6 left-6 z-20">
        <h1 className="text-3xl md:text-4xl font-bold text-[#E50914]">STREAMFLIX</h1>
      </Link>

      {/* Signup Form */}
      <motion.div
        className="relative z-10 w-full max-w-md bg-black/75 rounded-md p-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {step === 1 ? (
          <>
            <p className="text-gray-400 text-sm mb-2">STEP 1 OF 2</p>
            <h2 className="text-3xl font-bold text-white mb-4">
              Create a password to start your membership
            </h2>
            <p className="text-gray-300 mb-6">
              Just a few more steps and you&apos;re done! We hate paperwork, too.
            </p>

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <Input
                type="email"
                label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <Button type="submit" className="w-full">
                Next
              </Button>
            </form>
          </>
        ) : (
          <>
            <p className="text-gray-400 text-sm mb-2">STEP 2 OF 2</p>
            <h2 className="text-3xl font-bold text-white mb-4">
              Create your password
            </h2>
            <p className="text-gray-300 mb-6">
              Enter your email and create a password to create your account.
            </p>

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <Input
                type="email"
                label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <Input
                type="password"
                label="Add a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Button type="submit" className="w-full" loading={loading}>
                Create Account
              </Button>
            </form>
          </>
        )}

        <p className="mt-6 text-gray-400 text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-white hover:underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
