"use client";

import { Navigation, Footer } from "@/components/layout";
import { Billboard, CarouselRow, TitleModal } from "@/components/features";
import { contentRows, featuredTitle } from "@/lib/data";

export default function BrowsePage() {
  return (
    <div className="min-h-screen bg-[#141414]">
      <Navigation variant="browse" />
      
      {/* Billboard Hero */}
      <Billboard title={featuredTitle} />

      {/* Content Rows */}
      <div className="-mt-32 relative z-10 pb-16">
        {contentRows.map((row) => (
          <CarouselRow key={row.id} title={row.title} titles={row.titles} />
        ))}
      </div>

      <Footer />

      {/* Title Modal */}
      <TitleModal />
    </div>
  );
}
