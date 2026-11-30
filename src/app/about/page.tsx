import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Compass, ShieldCheck, Heart, Sparkles, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us | Our Story & Design Philosophy",
  description:
    "Learn about Hearth & Grain's approach to furniture design, material curation, and creating warm, inviting homes.",
  openGraph: {
    title: "About Us | Hearth & Grain Furniture",
    description:
      "Crafting comfort, honest materiality, and timeless living spaces.",
  },
};

export default function AboutPage() {
  return (
    <main className="bg-ivory text-espresso">
      {/* 1. About Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-espresso">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85"
            alt="Hearth & Grain furniture studio showroom interior"
            fill
            priority
            sizes="100vw"
            className="object-cover brightness-75 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center text-white space-y-4">
          <span className="inline-block px-3 py-1 bg-white/10 text-sand text-xs font-sans font-medium uppercase tracking-[0.25em] rounded-full border border-white/20">
            Our Story &amp; Ethos
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-medium tracking-tight text-ivory">
            Furniture Conceived for Comfort, Made for Living.
          </h1>
          <p className="text-base sm:text-lg text-sand/90 font-sans max-w-2xl mx-auto leading-relaxed">
            We curate furniture that bridges quiet luxury with everyday utility,
            creating spaces where people naturally feel at ease.
          </p>
        </div>
      </section>

      {/* 2. Brand Introduction */}
      <section className="py-20 md:py-28 border-b border-sand/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-walnut block">
                The Origin of Hearth &amp; Grain
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight text-espresso leading-tight">
                Where Natural Materials Meet Thoughtful Proportion
              </h2>
              <div className="space-y-4 text-base text-espresso/80 font-sans leading-relaxed">
                <p>
                  Hearth &amp; Grain was founded on a simple conviction: the objects
                  you live with every single day should bring a sense of calm,
                  beauty, and physical comfort into your home.
                </p>
                <p>
                  In a market often divided between disposable fast-furniture and
                  unattainable imported luxury, we offer a grounded alternative. Our
                  collections celebrate honest materials — natural solid walnut and
                  oak, heavy Belgian linen weaves, unlacquered stone, and hand-finished
                  joinery — thoughtfully scaled for modern apartments and villas.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-sm overflow-hidden bg-beige/40 shadow-card border border-sand/40">
                <Image
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80"
                  alt="Natural wood craftsmanship and warm living room interior"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our 3 Core Pillars */}
      <section className="py-20 md:py-28 bg-beige/30 border-b border-sand/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-walnut block mb-2">
              Our Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-espresso font-medium tracking-tight mb-4">
              The Three Pillars of Our Collection
            </h2>
            <p className="text-sm sm:text-base text-espresso/70 leading-relaxed font-sans">
              Every piece in our showroom must satisfy three rigorous criteria
              before being presented to our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-sm border border-sand/40 shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-sm bg-beige/60 text-walnut flex items-center justify-center mb-6">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-espresso mb-3">
                  Ergonomics &amp; Comfort
                </h3>
                <p className="text-sm text-espresso/70 font-sans leading-relaxed">
                  A sofa must feel as generous at the end of a long workday as it
                  looks on a showroom floor. We test cushion density, back angles,
                  and seat depths for enduring tactile support.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-sm border border-sand/40 shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-sm bg-beige/60 text-walnut flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-espresso mb-3">
                  Honest Materiality
                </h3>
                <p className="text-sm text-espresso/70 font-sans leading-relaxed">
                  We champion genuine American walnut, white oak, natural stone,
                  and breathable woven textiles. Materials that breathe, hold warmth,
                  and acquire a rich patina over the years.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-sm border border-sand/40 shadow-subtle flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-sm bg-beige/60 text-walnut flex items-center justify-center mb-6">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-espresso mb-3">
                  Timeless Proportions
                </h3>
                <p className="text-sm text-espresso/70 font-sans leading-relaxed">
                  We avoid fleeting novelty trends. Our designs favor clean
                  horizontal lines, understated joinery details, and versatile forms
                  that integrate seamlessly across changing interior styles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Supporting Lifestyle Gallery Vignettes */}
      <section className="py-20 md:py-24 border-b border-sand/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden bg-beige/40">
              <Image
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80"
                alt="Living room linen upholstery and table styling"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden bg-beige/40">
              <Image
                src="https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80"
                alt="Solid walnut dining tabletop grain detail"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden bg-beige/40">
              <Image
                src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"
                alt="Fluted wardrobe storage architectural detail"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Closing CTA to Collections */}
      <section className="py-20 md:py-24 bg-espresso text-ivory text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] text-sand font-sans block">
            Begin Your Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white font-medium tracking-tight">
            Ready to Furnish Your Space?
          </h2>
          <p className="text-base text-sand/80 font-sans leading-relaxed">
            Browse our curated furniture collections or arrange a visit to our
            Pune showroom to touch the materials and experience our furniture in person.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg" href="/collections">
              <span>Explore Collections</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              href="/contact"
              className="text-ivory border-sand/50 hover:bg-white/10 hover:border-ivory"
            >
              <MapPin className="w-4 h-4 mr-2 text-sand" />
              <span>Visit Showroom</span>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
