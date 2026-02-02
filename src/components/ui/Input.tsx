"use client";

import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="w-full">
        <div className="relative">
          <input
            ref={ref}
            className={cn(
              "w-full bg-[#333] text-white rounded-md px-4 py-4",
              "border border-transparent focus:border-white/50",
              "focus:outline-none focus:ring-0",
              "placeholder-transparent peer",
              error && "border-red-500",
              className
            )}
            placeholder={label}
            {...props}
          />
          {label && (
            <label
              className={cn(
                "absolute left-4 top-1/2 -translate-y-1/2 text-gray-400",
                "transition-all duration-200 pointer-events-none",
                "peer-focus:top-2 peer-focus:text-xs peer-focus:translate-y-0",
                "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:translate-y-0"
              )}
            >
              {label}
            </label>
          )}
        </div>
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
