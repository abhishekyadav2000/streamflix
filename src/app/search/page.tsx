"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Navigation, Footer } from "@/components/layout";
import { TitleCard, TitleModal } from "@/components/features";
import { useAppStore } from "@/lib/store";
import { searchTitles, titles } from "@/lib/data";

export default function SearchPage() {
  const searchQuery = useAppStore((state) => state.searchQuery);

  const results = useMemo(() => {
    if (!searchQuery.trim()) return titles;
    return searchTitles(searchQuery);
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navigation variant="browse" />

      <div className="pt-24 px-4 md:px-12 lg:px-16 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {searchQuery ? (
            <h1 className="text-2xl md:text-3xl font-semibold text-white mb-8">
              Results for &ldquo;{searchQuery}&rdquo;
            </h1>
          ) : (
            <h1 className="text-2xl md:text-3xl font-semibold text-white mb-8">
              Browse All
            </h1>
          )}

          {results.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {results.map((title, index) => (
                <TitleCard key={title.id} title={title} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">
                No results found for &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-gray-500 mt-2">
                Try different keywords or browse our categories
              </p>
            </div>
          )}
        </motion.div>
      </div>

      <Footer />
      <TitleModal />
    </div>
  );
}
