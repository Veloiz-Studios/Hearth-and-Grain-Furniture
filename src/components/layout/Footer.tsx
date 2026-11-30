"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { COLLECTION_FILTERS } from "@/data/categories";
import { handleWhatsAppClick, getGeneralInquiryMessage } from "@/lib/whatsapp";
import { DemoNoticeModal } from "@/components/ui/DemoNoticeModal";

export function Footer() {
  const [showDemoModal, setShowDemoModal] = useState(false);

  const onWhatsAppClick = () => {
    handleWhatsAppClick(getGeneralInquiryMessage(), () => {
      setShowDemoModal(true);
    });
  };

  return (
    <>
      <footer className="bg-espresso text-ivory border-t border-walnut/30 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-walnut/30">
            {/* Column 1: Brand Story & Ethos (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <div>
                <span className="font-serif text-3xl font-semibold tracking-tight text-white block">
                  Hearth &amp; Grain
                </span>
                <span className="text-xs uppercase tracking-[0.25em] text-sand/80 font-sans block mt-0.5">
                  Furniture Showroom
                </span>
              </div>
              <p className="text-sm text-sand/90 font-sans leading-relaxed max-w-sm">
                Curating timeless, comfort-crafted furniture for contemporary homes.
                From custom living room lounges to solid hardwood dining and bespoke
                wardrobes, designed for everyday moments.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  onClick={onWhatsAppClick}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-walnut hover:bg-walnut-light text-white text-xs font-semibold tracking-wider uppercase transition shadow-sm w-fit"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </button>

                <div className="flex items-center gap-2 pt-1 sm:pt-0">
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-2 rounded bg-espresso-light text-sand/80 hover:text-white hover:bg-walnut/60 transition border border-walnut/30"
                    title="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="p-2 rounded bg-espresso-light text-sand/80 hover:text-white hover:bg-walnut/60 transition border border-walnut/30"
                    title="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links (2 cols) */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-serif text-lg text-white font-medium border-b border-walnut/40 pb-2">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-sand/80 font-sans">
                <li>
                  <Link href="/" className="hover:text-white transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/collections" className="hover:text-white transition">
                    All Collections
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-white transition">
                    Interior Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition">
                    Showroom &amp; Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Furniture Collections (3 cols) */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-serif text-lg text-white font-medium border-b border-walnut/40 pb-2">
                Collections
              </h3>
              <ul className="space-y-2 text-sm text-sand/80 font-sans">
                {COLLECTION_FILTERS.slice(1).map((filter) => (
                  <li key={filter.id}>
                    <Link
                      href={`/collections?filter=${filter.id}`}
                      className="hover:text-white transition inline-block py-0.5"
                    >
                      {filter.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Showroom & Hours (3 cols) */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-serif text-lg text-white font-medium border-b border-walnut/40 pb-2">
                Showroom
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-sand/80 font-sans">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-sand shrink-0 mt-0.5" />
                  <span>{siteConfig.contact.address.full}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-sand shrink-0" />
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, "")}`}
                    className="hover:text-white transition"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-sand shrink-0" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-white transition"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5 pt-1">
                  <Clock className="w-4 h-4 text-sand shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-white font-medium">Opening Hours:</span>
                    <span>{siteConfig.contact.hours.weekdays}</span>
                    <span className="block text-sand/90 text-xs mt-0.5">
                      {siteConfig.contact.hours.weekends}
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar: Copyright & Agency Attribution */}
          <div className="pt-8 pb-12 sm:pb-4 sm:pr-28 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sand/90">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
              <p>
                &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
              </p>
              <span className="hidden sm:inline text-walnut/60">•</span>
              <p className="text-sand/90 font-medium">
                {siteConfig.agency.tagline}{" "}
                <a
                  href={siteConfig.agency.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4 hover:text-sand transition"
                >
                  {siteConfig.agency.name}
                </a>
              </p>
            </div>

            <div className="flex items-center space-x-3 text-xs text-sand/90">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition hover:underline underline-offset-2"
              >
                Instagram
              </a>
              <span>•</span>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition hover:underline underline-offset-2"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </footer>

      <DemoNoticeModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </>
  );
}
