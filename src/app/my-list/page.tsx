"use client";

import { motion } from "framer-motion";
import { Navigation, Footer } from "@/components/layout";
import { TitleCard, TitleModal } from "@/components/features";
import { useAppStore } from "@/lib/store";

export default function MyListPage() {
  const myList = useAppStore((state) => state.myList);

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navigation variant="browse" />

      <div className="pt-24 px-4 md:px-12 lg:px-16 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-2xl md:text-3xl font-semibold text-white mb-8">
            My List
          </h1>

          {myList.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {myList.map((title, index) => (
                <TitleCard key={title.id} title={title} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📺</div>
              <p className="text-gray-400 text-lg">Your list is empty</p>
              <p className="text-gray-500 mt-2">
                Add movies and TV shows to your list to watch them later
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
