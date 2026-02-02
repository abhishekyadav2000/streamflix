"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Navigation, Footer } from "@/components/layout";
import { FAQAccordion } from "@/components/features";
import { Input, Button } from "@/components/ui";

const benefits = [
  {
    icon: "📺",
    title: "Watch on your TV",
    description: "Smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
  },
  {
    icon: "📱",
    title: "Download to watch offline",
    description: "Save your favorites easily and always have something to watch.",
  },
  {
    icon: "🌍",
    title: "Watch everywhere",
    description: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
  },
  {
    icon: "👶",
    title: "Create profiles for kids",
    description: "Send kids on adventures with their favorite characters in a space made just for them.",
  },
];

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navigation variant="landing" />

      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1 }}
          animate={shouldReduceMotion ? {} : { scale: 1.05 }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url(https://picsum.photos/seed/hero/1920/1080)" }}
          />
        </motion.div>

        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-[#141414]/40" />

        <motion.div
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Unlimited movies, TV shows, and more
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-2">Starts at $6.99. Cancel anytime.</p>
          <p className="text-base md:text-lg text-gray-300 mb-8">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          <form className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <div className="flex-1">
              <Input type="email" label="Email address" value={email} onChange={(e) => setEmail(e.target.value)} className="h-14" />
            </div>
            <Link href="/signup">
              <Button size="lg" className="h-14 whitespace-nowrap">
                Get Started <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
          </form>
        </motion.div>
      </section>

      <div className="h-2 bg-[#232323]" />

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="bg-gradient-to-br from-[#1f1f1f] to-[#2a2a2a] rounded-xl p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-400">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-2 bg-[#232323]" />

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Trending Now</h2>
          <p className="text-gray-400 mb-8">See what everyone is watching</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                className="relative aspect-[2/3] rounded-lg overflow-hidden group cursor-pointer"
                whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
              >
                <Image src={`https://picsum.photos/seed/trending${i}/300/450`} alt={`Trending ${i}`} fill className="object-cover" />
                <div className="absolute top-2 left-2 w-10 h-10 bg-black/70 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{i}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <Link href="/browse">
            <Button variant="secondary" className="mt-8">Explore All</Button>
          </Link>
        </div>
      </section>

      <div className="h-2 bg-[#232323]" />

      <section className="py-16">
        <FAQAccordion />
        <div className="max-w-xl mx-auto text-center mt-12 px-4">
          <p className="text-base md:text-lg text-gray-300 mb-6">
            Ready to watch? Enter your email to create or restart your membership.
          </p>
          <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
            <div className="flex-1">
              <Input type="email" label="Email address" value={email} onChange={(e) => setEmail(e.target.value)} className="h-14" />
            </div>
            <Link href="/signup">
              <Button size="lg" className="h-14 whitespace-nowrap">
                Get Started <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
          </form>
        </div>
      </section>

      <div className="h-2 bg-[#232323]" />
      <Footer />
    </div>
  );
}
