"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn("bg-gray-800 rounded-md", className)}
      animate={
        shouldReduceMotion
          ? {}
          : {
              opacity: [0.5, 0.8, 0.5],
            }
      }
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export function TitleCardSkeleton() {
  return (
    <div className="flex-shrink-0" style={{ width: "200px" }}>
      <Skeleton className="aspect-[2/3] w-full" />
    </div>
  );
}

export function CarouselRowSkeleton() {
  return (
    <div className="py-4">
      <Skeleton className="h-8 w-48 mb-4 mx-4 md:mx-12 lg:mx-16" />
      <div className="flex gap-2 px-4 md:px-12 lg:px-16 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <TitleCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export function BillboardSkeleton() {
  return (
    <div className="relative h-[80vh] min-h-[500px] w-full overflow-hidden bg-gray-900">
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 pb-20 px-4 md:px-12 lg:px-16">
        <Skeleton className="h-12 w-96 mb-4" />
        <Skeleton className="h-4 w-48 mb-4" />
        <Skeleton className="h-20 w-[500px] mb-6" />
        <div className="flex gap-3">
          <Skeleton className="h-10 w-28" />
          <Skeleton className="h-10 w-36" />
        </div>
      </div>
    </div>
  );
}
