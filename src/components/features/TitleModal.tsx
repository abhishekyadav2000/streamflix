"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Play, Plus, Check, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { useAppStore } from "@/lib/store";
import { getSimilarTitles } from "@/lib/data";
import { formatRuntime, cn } from "@/lib/utils";
import { TitleCard } from "./TitleCard";

export function TitleModal() {
  const shouldReduceMotion = useReducedMotion();
  const { 
    selectedTitle, 
    isModalOpen, 
    closeModal, 
    addToList, 
    removeFromList, 
    isInList 
  } = useAppStore();

  const inList = selectedTitle ? isInList(selectedTitle.id) : false;
  const similarTitles = selectedTitle ? getSimilarTitles(selectedTitle) : [];

  // Handle escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    },
    [closeModal]
  );

  useEffect(() => {
    if (isModalOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isModalOpen, handleKeyDown]);

  const handleListToggle = () => {
    if (!selectedTitle) return;
    if (inList) {
      removeFromList(selectedTitle.id);
    } else {
      addToList(selectedTitle);
    }
  };

  return (
    <Dialog.Root open={isModalOpen} onOpenChange={(open) => !open && closeModal()}>
      <AnimatePresence>
        {isModalOpen && selectedTitle && (
          <Dialog.Portal forceMount>
            {/* Backdrop */}
            <Dialog.Overlay asChild>
              <motion.div
                className="fixed inset-0 bg-black/70 z-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              />
            </Dialog.Overlay>

            {/* Modal Content */}
            <Dialog.Content asChild>
              <motion.div
                className={cn(
                  "fixed left-1/2 top-[5vh] z-50 w-[95vw] max-w-4xl",
                  "bg-[#181818] rounded-lg overflow-hidden shadow-2xl",
                  "max-h-[90vh] overflow-y-auto"
                )}
                style={{ x: "-50%" }}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.95 }}
                transition={{ 
                  duration: shouldReduceMotion ? 0 : 0.3,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                {/* Hero Section */}
                <div className="relative aspect-video">
                  <Image
                    src={selectedTitle.backdropUrl}
                    alt={selectedTitle.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
                  
                  {/* Close Button */}
                  <Dialog.Close asChild>
                    <motion.button
                      className={cn(
                        "absolute top-4 right-4 w-9 h-9 rounded-full",
                        "bg-[#181818] flex items-center justify-center",
                        "hover:bg-[#2a2a2a] transition-colors"
                      )}
                      whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
                      whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                      aria-label="Close"
                    >
                      <X className="w-5 h-5 text-white" />
                    </motion.button>
                  </Dialog.Close>

                  {/* Title & Actions */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                      {selectedTitle.title}
                    </h2>
                    <div className="flex items-center gap-3">
                      <motion.button
                        className={cn(
                          "flex items-center gap-2 px-6 py-2 rounded-md font-semibold",
                          "bg-white text-black hover:bg-white/80 transition-colors"
                        )}
                        whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                        whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                      >
                        <Play className="w-5 h-5 fill-current" />
                        Play
                      </motion.button>

                      <motion.button
                        className={cn(
                          "w-10 h-10 rounded-full border-2 flex items-center justify-center",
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
                          <Check className="w-5 h-5 text-white" />
                        ) : (
                          <Plus className="w-5 h-5 text-gray-300" />
                        )}
                      </motion.button>

                      <motion.button
                        className="w-10 h-10 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center ml-auto"
                        whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
                        whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                        aria-label="Toggle sound"
                      >
                        <VolumeX className="w-5 h-5 text-gray-300" />
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-8 pt-4">
                  <div className="grid md:grid-cols-3 gap-8">
                    {/* Left: Main Info */}
                    <div className="md:col-span-2">
                      <div className="flex items-center gap-3 text-sm mb-4">
                        <span className="text-green-500 font-semibold">98% Match</span>
                        <span className="text-gray-400">{selectedTitle.year}</span>
                        <span className="border border-gray-500 px-1.5 py-0.5 text-xs text-gray-300">
                          {selectedTitle.rating}
                        </span>
                        <span className="text-gray-400">{formatRuntime(selectedTitle.runtime)}</span>
                        {selectedTitle.type === "series" && selectedTitle.seasons && (
                          <span className="text-gray-400">
                            {selectedTitle.seasons} Season{selectedTitle.seasons > 1 ? "s" : ""}
                          </span>
                        )}
                        <span className="border border-gray-500 px-1.5 py-0.5 text-xs text-gray-300">
                          HD
                        </span>
                      </div>
                      <p className="text-gray-200 text-base leading-relaxed">
                        {selectedTitle.synopsis}
                      </p>
                    </div>

                    {/* Right: Metadata */}
                    <div className="text-sm">
                      <p className="text-gray-400 mb-2">
                        <span className="text-gray-500">Cast: </span>
                        {selectedTitle.cast.slice(0, 4).join(", ")}
                      </p>
                      <p className="text-gray-400 mb-2">
                        <span className="text-gray-500">Genres: </span>
                        {selectedTitle.genres.join(", ")}
                      </p>
                      {selectedTitle.director && (
                        <p className="text-gray-400">
                          <span className="text-gray-500">Director: </span>
                          {selectedTitle.director}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Similar Titles */}
                  {similarTitles.length > 0 && (
                    <div className="mt-10">
                      <h3 className="text-xl font-semibold text-white mb-4">More Like This</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {similarTitles.map((similar, index) => (
                          <div key={similar.id} className="max-w-[200px]">
                            <TitleCard title={similar} index={index} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
