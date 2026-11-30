"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageSquare, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { handleWhatsAppClick, getGeneralInquiryMessage } from "@/lib/whatsapp";
import { DemoNoticeModal } from "@/components/ui/DemoNoticeModal";

export function HeroSection() {
  const [showDemoModal, setShowDemoModal] = useState(false);

  const onWhatsAppClick = () => {
    handleWhatsAppClick(getGeneralInquiryMessage(), () => {
      setShowDemoModal(true);
    });
  };

  return (
    <>
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-espresso">
        {/* Background Image with warm editorial grade */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1280&q=75"
            alt="Warm contemporary living room interior with Hearth & Grain designer furniture"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center scale-105 brightness-90 transition-transform duration-1000 ease-out"
          />
          {/* Subtle gradient overlays for contrast and luxury warm mood */}
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/85 via-espresso/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-transparent to-espresso/30" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-white w-full">
          <div className="max-w-2xl lg:max-w-3xl space-y-6">
            {/* Tagline pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ivory/15 backdrop-blur-md border border-white/20 text-sand text-xs font-sans font-medium tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-sand" />
              <span>Pune Showroom &bull; Custom Living</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-medium tracking-tight text-ivory leading-[1.08] text-balance">
              Furniture That Makes Every Space Feel Like Home.
            </h1>

            {/* Supporting Subtext */}
            <p className="text-base sm:text-lg md:text-xl text-sand/90 font-sans font-normal leading-relaxed max-w-xl">
              Thoughtfully selected furniture for beautiful, comfortable and
              inspiring living spaces. Crafted with enduring hardwoods, tailored
              textiles, and timeless design.
            </p>

            {/* CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <Button
                variant="primary"
                size="lg"
                href="/collections"
                className="group"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                href="/contact"
                className="text-ivory border-sand/50 hover:bg-white/10 hover:border-ivory hover:text-white"
              >
                <MapPin className="w-4 h-4 mr-1.5 text-sand" />
                <span>Visit Our Showroom</span>
              </Button>

              <button
                onClick={onWhatsAppClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-[#25D366]/20 hover:bg-[#25D366]/30 text-white border border-[#25D366]/40 text-sm font-sans font-medium transition"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Enquiry</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <DemoNoticeModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </>
  );
}
