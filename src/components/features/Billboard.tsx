"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Play, Info } from "lucide-react";
import { Title } from "@/types";
import { useAppStore } from "@/lib/store";
import { formatRuntime, cn } from "@/lib/utils";

interface BillboardProps {
  title: Title;
}

export function Billboard({ title }: BillboardProps) {
  const shouldReduceMotion = useReducedMotion();
  const openModal = useAppStore((state) => state.openModal);

  return (
    <div className="relative h-[80vh] min-h-[500px] w-full overflow-hidden">
      {/* Background Image with subtle zoom animation */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={shouldReduceMotion ? {} : { scale: 1.04 }}
        transition={{ duration: 12, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${title.backdropUrl})` }}
        />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 pb-20 px-4 md:px-12 lg:px-16">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            {title.title}
          </h1>

          {/* Metadata */}
          <div className="flex items-center gap-3 text-sm text-gray-300 mb-4">
            <span className="text-green-500 font-semibold">98% Match</span>
            <span>{title.year}</span>
            <span className="border border-gray-500 px-1.5 py-0.5 text-xs">
              {title.rating}
            </span>
            <span>{formatRuntime(title.runtime)}</span>
            {title.type === "series" && title.seasons && (
              <span>{title.seasons} Season{title.seasons > 1 ? "s" : ""}</span>
            )}
          </div>

          {/* Synopsis */}
          <p className="text-base md:text-lg text-gray-200 mb-6 line-clamp-3 drop-shadow">
            {title.synopsis}
          </p>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <motion.button
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-md font-semibold text-lg",
                "bg-white text-black hover:bg-white/80 transition-colors"
              )}
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            >
              <Play className="w-6 h-6 fill-current" />
              Play
            </motion.button>

            <motion.button
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-md font-semibold text-lg",
                "bg-gray-500/70 text-white hover:bg-gray-500/50 transition-colors"
              )}
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              onClick={() => openModal(title)}
            >
              <Info className="w-6 h-6" />
              More Info
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Maturity Rating Badge */}
      <div className="absolute right-0 bottom-32 flex items-center">
        <div className="bg-gray-800/80 border-l-4 border-white/40 px-4 py-1.5">
          <span className="text-sm text-white">{title.rating}</span>
        </div>
      </div>
    </div>
  );
}
