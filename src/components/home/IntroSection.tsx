import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function IntroSection() {
  return (
    <section className="py-20 md:py-28 bg-ivory text-espresso border-b border-sand/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Story & Philosophy (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-walnut">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Hearth &amp; Grain Philosophy</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-espresso font-medium tracking-tight leading-tight text-balance">
              Designed for Living. Made for Everyday Moments.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-espresso/80 font-sans leading-relaxed">
              <p>
                At Hearth &amp; Grain, we believe furniture should be more than an
                aesthetic statement. It should elevate your daily rituals — the quiet
                morning coffees, lively family dinners, and relaxed evenings that make
                a house feel like a cherished home.
              </p>
              <p className="text-sm sm:text-base text-espresso/70">
                Our showroom brings together thoughtfully selected pieces featuring
                honest natural materials: kiln-dried hardwoods, breathable natural
                textiles, and sculptural silhouettes that withstand the rhythm of
                modern family life while growing richer with time.
              </p>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <Button variant="outline" href="/about">
                <span>Our Story &amp; Approach</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Right Column: Editorial Visual (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full rounded-sm overflow-hidden bg-beige/40 shadow-card border border-sand/40">
              <Image
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format,compress&fit=crop&w=640&q=70&fm=webp"
                alt="Architectural living room styled with Hearth & Grain natural linen sofa and walnut accents"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-ivory/90 backdrop-blur-md border border-sand/30 rounded-sm">
                <p className="text-xs font-serif italic text-espresso">
                  &ldquo;A room should feel collected, comfortable, and deeply personal.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
