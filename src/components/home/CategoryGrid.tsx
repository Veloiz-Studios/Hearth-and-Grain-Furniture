import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME_CATEGORIES } from "@/data/categories";

export function CategoryGrid() {
  return (
    <section className="py-20 md:py-28 bg-beige/30 text-espresso border-b border-sand/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-walnut block mb-2">
              Curated Spaces
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-espresso font-medium tracking-tight">
              Explore by Furniture Category
            </h2>
          </div>
          <p className="text-sm sm:text-base text-espresso/70 max-w-md font-sans">
            From signature conversational sofas to quiet bedroom retreats and solid
            wood dining, find pieces tailored to every corner of your home.
          </p>
        </div>

        {/* Categories Grid: 1st row 2 large cards, 2nd row 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {HOME_CATEGORIES.map((cat, idx) => {
            // First 2 cards can span nicely on larger viewports
            const isFeatured = idx === 0 || idx === 1;
            return (
              <Link
                key={cat.id}
                href={`/collections?category=${cat.slug}`}
                className={`group relative overflow-hidden rounded-sm bg-white border border-sand/40 shadow-subtle hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between ${
                  isFeatured ? "lg:col-span-1" : "lg:col-span-1"
                }`}
              >
                <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-beige/40">
                  <Image
                    src={cat.image}
                    alt={`${cat.name} furniture collection`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Top Right Arrow */}
                  <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-ivory/90 backdrop-blur-sm flex items-center justify-center text-espresso group-hover:bg-walnut group-hover:text-white transition-all transform group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>

                  {/* Bottom Text Over Image */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-serif text-2xl font-medium tracking-tight mb-1 text-ivory">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-sand/90 font-sans line-clamp-1">
                      {cat.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-white flex items-center justify-between text-xs font-sans font-semibold tracking-wider uppercase text-walnut group-hover:text-espresso transition-colors">
                  <span>Explore Collection</span>
                  <span className="text-sand group-hover:translate-x-1 transition-transform">
                    &rarr;
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
