"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Eye, SlidersHorizontal, ArrowUpRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { LightboxModal } from "@/components/gallery/LightboxModal";
import { Button } from "@/components/ui/Button";

const GALLERY_SPACE_FILTERS = [
  { id: "all", label: "All Spaces" },
  { id: "living", label: "Living Room" },
  { id: "bedroom", label: "Bedroom" },
  { id: "dining", label: "Dining Area" },
  { id: "office", label: "Home Office" },
  { id: "storage", label: "Storage & Wardrobes" },
];

export default function GalleryPage() {
  const [activeSpace, setActiveSpace] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredGallery =
    activeSpace === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeSpace);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  return (
    <main className="bg-ivory text-espresso min-h-screen">
      {/* Header Banner */}
      <section className="bg-beige/40 border-b border-sand/40 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-walnut block mb-2">
              Visual Editorial
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-espresso font-medium tracking-tight mb-4">
              Interior Showcase Gallery
            </h1>
            <p className="text-base sm:text-lg text-espresso/75 font-sans leading-relaxed">
              Explore how Hearth &amp; Grain furniture harmonizes within styled
              living, dining, and bedroom environments. Click any image to view
              in full resolution.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Image Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Space Filter Bar */}
          <div className="mb-10 pb-4 border-b border-sand/30 overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-2 min-w-max">
              <span className="text-xs font-semibold uppercase tracking-wider text-espresso/60 flex items-center gap-1.5 mr-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-walnut" />
                <span>Filter by Space:</span>
              </span>

              {GALLERY_SPACE_FILTERS.map((filter) => {
                const isActive = activeSpace === filter.id;
                return (
                  <button
                    key={filter.id}
                    onClick={() => setActiveSpace(filter.id)}
                    className={`px-4 py-2 text-xs font-sans tracking-wide rounded-sm transition-all duration-200 ${
                      isActive
                        ? "bg-walnut text-white font-medium shadow-sm"
                        : "bg-beige/50 text-espresso hover:bg-beige/90 border border-sand/30"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Grid: Varied aspect ratios for masonry feel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredGallery.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => openLightbox(idx)}
                className="group relative cursor-pointer overflow-hidden rounded-sm bg-white border border-sand/40 shadow-subtle hover:shadow-card-hover transition-all duration-300"
              >
                <div className="relative aspect-[4/3] sm:aspect-[4/3] w-full overflow-hidden bg-beige/30">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-white" />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 bg-ivory/95 backdrop-blur-sm text-[10px] font-sans font-semibold uppercase tracking-wider text-walnut rounded-sm shadow-sm border border-sand/30">
                      {item.space}
                    </span>
                  </div>

                  {/* Hover Inspect Icon */}
                  <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8 rounded-full bg-ivory/90 text-espresso flex items-center justify-center shadow">
                    <Eye className="w-4 h-4 text-walnut" />
                  </div>

                  {/* Bottom Info on Hover */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white">
                    <h3 className="font-serif text-lg font-medium text-ivory mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-sand/90 font-sans line-clamp-1">
                      {item.caption}
                    </p>
                  </div>
                </div>

                {/* Visible Card Footer */}
                <div className="p-4 bg-white flex items-center justify-between border-t border-sand/20">
                  <div>
                    <h3 className="font-serif text-base font-semibold text-espresso group-hover:text-walnut transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-espresso/60 font-sans mt-0.5">
                      {item.space}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-walnut uppercase tracking-wider">
                    View &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <LightboxModal
          items={filteredGallery}
          currentIndex={lightboxIndex}
          isOpen={lightboxIndex !== null}
          onClose={closeLightbox}
          onNavigate={(newIdx) => setLightboxIndex(newIdx)}
        />
      )}
    </main>
  );
}
