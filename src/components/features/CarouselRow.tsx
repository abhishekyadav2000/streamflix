"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Title } from "@/types";
import { TitleCard } from "./TitleCard";
import { cn } from "@/lib/utils";

interface CarouselRowProps {
  title: string;
  titles: Title[];
}

export function CarouselRow({ title, titles }: CarouselRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftArrow(scrollLeft > 20);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20);
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className="relative group py-4">
      {/* Row Title */}
      <h2 className="text-xl md:text-2xl font-bold text-white mb-2 px-4 md:px-12 lg:px-16">
        {title}
      </h2>

      {/* Carousel Container */}
      <div className="relative">
        {/* Left Arrow */}
        <motion.button
          className={cn(
            "absolute left-0 top-0 bottom-0 z-20 w-12 md:w-16",
            "bg-gradient-to-r from-[#141414]/90 to-transparent",
            "flex items-center justify-center",
            "opacity-0 group-hover:opacity-100 transition-opacity",
            !showLeftArrow && "pointer-events-none"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: showLeftArrow ? 1 : 0 }}
          onClick={() => scroll("left")}
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-10 h-10 text-white" />
        </motion.button>

        {/* Right Arrow */}
        <motion.button
          className={cn(
            "absolute right-0 top-0 bottom-0 z-20 w-12 md:w-16",
            "bg-gradient-to-l from-[#141414]/90 to-transparent",
            "flex items-center justify-center",
            "opacity-0 group-hover:opacity-100 transition-opacity",
            !showRightArrow && "pointer-events-none"
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: showRightArrow ? 1 : 0 }}
          onClick={() => scroll("right")}
          aria-label="Scroll right"
        >
          <ChevronRight className="w-10 h-10 text-white" />
        </motion.button>

        {/* Scrollable Row */}
        <div
          ref={scrollRef}
          className={cn(
            "flex gap-2 overflow-x-auto scrollbar-hide px-4 md:px-12 lg:px-16",
            "scroll-smooth snap-x snap-mandatory"
          )}
          onScroll={handleScroll}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {titles.map((item, index) => (
            <div
              key={item.id}
              className="flex-shrink-0 snap-start"
              style={{ width: "calc((100% - 3rem) / 2)", minWidth: "200px", maxWidth: "280px" }}
            >
              <TitleCard title={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
