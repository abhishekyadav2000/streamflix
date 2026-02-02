"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Play, Plus, Check, ChevronDown } from "lucide-react";
import Image from "next/image";
import { Title } from "@/types";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface TitleCardProps {
  title: Title;
  index?: number;
}

export function TitleCard({ title, index = 0 }: TitleCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  
  const { openModal, addToList, removeFromList, isInList } = useAppStore();
  const inList = isInList(title.id);

  const handleListToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inList) {
      removeFromList(title.id);
    } else {
      addToList(title);
    }
  };

  return (
    <motion.div
      className="relative cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      onClick={() => openModal(title)}
    >
      {/* Poster Image */}
      <motion.div
        className="relative aspect-[2/3] rounded-md overflow-hidden bg-gray-800"
        animate={
          shouldReduceMotion
            ? {}
            : {
                scale: isHovered ? 1.08 : 1,
                zIndex: isHovered ? 30 : 1,
              }
        }
        transition={{ duration: 0.2 }}
      >
        {!imageError ? (
          <Image
            src={title.posterUrl}
            alt={title.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-800">
            <span className="text-gray-400 text-sm text-center px-2">{title.title}</span>
          </div>
        )}

        {/* Hover Overlay */}
        <motion.div
          className={cn(
            "absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent",
            "flex flex-col justify-end p-3"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Quick Actions */}
          <div className="flex items-center gap-2 mb-2">
            <motion.button
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center"
              whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Play"
            >
              <Play className="w-4 h-4 text-black fill-current ml-0.5" />
            </motion.button>

            <motion.button
              className={cn(
                "w-8 h-8 rounded-full border-2 flex items-center justify-center",
                inList
                  ? "border-white bg-white/20"
                  : "border-gray-400 hover:border-white"
              )}
              whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
              onClick={handleListToggle}
              aria-label={inList ? "Remove from My List" : "Add to My List"}
            >
              {inList ? (
                <Check className="w-4 h-4 text-white" />
              ) : (
                <Plus className="w-4 h-4 text-gray-300" />
              )}
            </motion.button>

            <motion.button
              className="w-8 h-8 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center ml-auto"
              whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                openModal(title);
              }}
              aria-label="More info"
            >
              <ChevronDown className="w-4 h-4 text-gray-300" />
            </motion.button>
          </div>

          {/* Title Info */}
          <h3 className="text-sm font-semibold text-white truncate">{title.title}</h3>
          <div className="flex items-center gap-2 text-xs text-gray-300 mt-1">
            <span className="text-green-500 font-medium">98% Match</span>
            <span className="border border-gray-500 px-1">{title.rating}</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-1">
            {title.genres.slice(0, 2).map((genre) => (
              <span key={genre} className="text-xs text-gray-400">
                {genre}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
