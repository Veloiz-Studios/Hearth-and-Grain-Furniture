import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";
import { Button } from "@/components/ui/Button";

const SHOWCASES = [
  {
    title: "Contemporary Living Room",
    subtitle: "Tactile Belgian linens, natural light, and sculpted walnut tables.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format,compress&fit=crop&w=720&q=70&fm=webp",
    link: "/collections?filter=sofas-seating",
  },
  {
    title: "Minimal Serene Bedroom",
    subtitle: "Low platform white oak beds accented with warm earthy neutrals.",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format,compress&fit=crop&w=720&q=70&fm=webp",
    link: "/collections?filter=beds-bedroom",
  },
  {
    title: "Elegant Gathering Dining",
    subtitle: "Handcrafted solid American walnut tables celebrating organic grain.",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format,compress&fit=crop&w=720&q=70&fm=webp",
    link: "/collections?filter=dining",
  },
];

export function LifestyleShowcase() {
  return (
    <section className="py-20 md:py-28 bg-espresso text-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sand block mb-2">
              Interior Editorial
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white font-medium tracking-tight">
              See How Beautiful Spaces Come Together.
            </h2>
          </div>
          <Button
            variant="outline"
            href="/gallery"
            className="text-ivory border-sand/40 hover:bg-white/10 hover:border-ivory"
          >
            <span>Explore Full Gallery</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>

        {/* 3 Large Editorial Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SHOWCASES.map((item, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col justify-between overflow-hidden rounded-sm bg-espresso-light border border-walnut/30"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-espresso">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs uppercase tracking-[0.25em] text-sand font-sans block mb-1">
                    Room Vignette
                  </span>
                  <h3 className="font-serif text-2xl font-medium tracking-tight text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-sand/90 font-sans leading-relaxed mb-4">
                    {item.subtitle}
                  </p>

                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-sand hover:text-white transition"
                  >
                    <span>View Room Pieces</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
