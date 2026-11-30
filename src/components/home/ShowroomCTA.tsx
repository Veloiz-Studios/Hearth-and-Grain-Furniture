"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MessageSquare, MapPin, Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { handleWhatsAppClick, getGeneralInquiryMessage } from "@/lib/whatsapp";
import { DemoNoticeModal } from "@/components/ui/DemoNoticeModal";

export function ShowroomCTA() {
  const [showDemoModal, setShowDemoModal] = useState(false);

  const onWhatsAppClick = () => {
    handleWhatsAppClick(getGeneralInquiryMessage(), () => {
      setShowDemoModal(true);
    });
  };

  return (
    <>
      <section className="relative py-24 md:py-32 overflow-hidden bg-walnut text-ivory">
        {/* Subtle background texture/image with deep overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format,compress&fit=crop&w=960&q=65&fm=webp"
            alt="Hearth & Grain showroom interior background"
            fill
            sizes="100vw"
            className="object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-walnut-dark/95 via-walnut/90 to-walnut-dark/95" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/10 text-sand text-xs font-semibold tracking-[0.2em] uppercase backdrop-blur-sm border border-white/15">
            Visit Us in Pune
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white font-medium tracking-tight text-balance leading-tight">
            Let&apos;s Find the Perfect Furniture for Your Home.
          </h2>

          <p className="text-base sm:text-lg text-sand/90 font-sans max-w-2xl mx-auto leading-relaxed">
            Whether you are furnishing a new apartment or searching for a
            statement dining table, our showroom team is here to assist with
            spatial layout recommendations, fabric swatches, and custom pricing.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Button
              variant="secondary"
              size="lg"
              href="/contact"
              className="w-full sm:w-auto"
            >
              <MapPin className="w-4 h-4 mr-2 text-walnut" />
              <span>Contact Us &amp; Directions</span>
            </Button>

            <button
              onClick={onWhatsAppClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-[#075E54] hover:bg-[#054c44] text-white text-base font-sans font-semibold transition shadow-md"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Enquire on WhatsApp</span>
            </button>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-sand/80 font-sans">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-sand" />
              <span>{siteConfig.contact.address.area}, {siteConfig.contact.address.city}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-sand" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </div>
            <span>•</span>
            <div>{siteConfig.contact.hours.weekdays}</div>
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
