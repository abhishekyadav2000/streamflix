"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Search, Bell, ChevronDown, X } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface NavigationProps {
  variant?: "landing" | "browse";
}

export function Navigation({ variant = "browse" }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { isSearchOpen, setSearchOpen, searchQuery, setSearchQuery } = useAppStore();
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const navLinks = [
    { href: "/browse", label: "Home" },
    { href: "/browse?genre=series", label: "TV Shows" },
    { href: "/browse?genre=movies", label: "Movies" },
    { href: "/browse?genre=new", label: "New & Popular" },
    { href: "/my-list", label: "My List" },
  ];

  return (
    <motion.nav
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        isScrolled || variant === "landing"
          ? "bg-[#141414]/95 backdrop-blur-md"
          : "bg-gradient-to-b from-black/80 to-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
    >
      <div className="flex items-center justify-between px-4 md:px-12 lg:px-16 py-4">
        {/* Left Section */}
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="text-2xl md:text-3xl font-bold text-[#E50914] tracking-tight">
              STREAMFLIX
            </h1>
          </Link>

          {/* Desktop Nav Links */}
          {variant === "browse" && (
            <div className="hidden md:flex items-center gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-300 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          {/* Mobile Menu Button */}
          {variant === "browse" && (
            <button
              className="md:hidden flex items-center gap-1 text-sm text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              Browse
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {variant === "browse" ? (
            <>
              {/* Search */}
              <div className="relative flex items-center">
                <AnimatePresence>
                  {isSearchOpen && (
                    <motion.div
                      className="absolute right-0 flex items-center"
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 250, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                    >
                      <input
                        ref={searchInputRef}
                        type="text"
                        placeholder="Titles, people, genres"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={cn(
                          "w-full bg-black/80 border border-white/50 rounded-sm",
                          "px-3 py-1.5 pl-9 text-sm text-white placeholder-gray-400",
                          "focus:outline-none focus:border-white"
                        )}
                      />
                      <Search className="absolute left-2 w-4 h-4 text-gray-400" />
                      <button
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="absolute right-2"
                      >
                        <X className="w-4 h-4 text-gray-400 hover:text-white" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
                {!isSearchOpen && (
                  <button
                    onClick={() => setSearchOpen(true)}
                    className="text-white hover:text-gray-300 transition-colors"
                    aria-label="Search"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Notifications */}
              <button
                className="hidden md:block text-white hover:text-gray-300 transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
              </button>

              {/* Profile */}
              <button className="flex items-center gap-1 group">
                <div className="w-8 h-8 rounded-md bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">U</span>
                </div>
                <ChevronDown className="w-4 h-4 text-white group-hover:rotate-180 transition-transform" />
              </button>
            </>
          ) : (
            /* Landing variant */
            <Link
              href="/login"
              className={cn(
                "px-4 py-1.5 rounded-md text-sm font-medium",
                "bg-[#E50914] text-white hover:bg-[#f40612] transition-colors"
              )}
            >
              Sign In
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && variant === "browse" && (
          <motion.div
            className="md:hidden bg-[#141414]/95 border-t border-gray-800"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          >
            <div className="flex flex-col py-4 px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-3 text-gray-300 hover:text-white transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
