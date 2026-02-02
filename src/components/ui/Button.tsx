"use client";

import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", size = "md", loading, className, children, disabled, type = "button", onClick, ...props },
    ref
  ) => {
    const shouldReduceMotion = useReducedMotion();

    const variants = {
      primary: "bg-[#E50914] text-white hover:bg-[#f40612]",
      secondary: "bg-gray-500/70 text-white hover:bg-gray-500/50",
      ghost: "bg-transparent text-white hover:bg-white/10",
    };

    const sizes = {
      sm: "px-4 py-1.5 text-sm",
      md: "px-6 py-2.5 text-base",
      lg: "px-8 py-3 text-lg",
    };

    return (
      <motion.button
        ref={ref}
        type={type}
        className={cn(
          "rounded-md font-semibold transition-colors",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "flex items-center justify-center gap-2",
          variants[variant],
          sizes[size],
          className
        )}
        whileHover={shouldReduceMotion || disabled ? undefined : { scale: 1.02 }}
        whileTap={shouldReduceMotion || disabled ? undefined : { scale: 0.98 }}
        disabled={disabled || loading}
        onClick={onClick}
      >
        {loading && <Loader2 className="w-5 h-5 animate-spin" />}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
