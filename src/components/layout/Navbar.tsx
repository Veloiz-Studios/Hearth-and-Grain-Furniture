"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, Phone, Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { handleWhatsAppClick, getGeneralInquiryMessage } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { DemoNoticeModal } from "@/components/ui/DemoNoticeModal";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/collections", label: "Collections" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);

  useEffect(() => {
    function onScroll() {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const onEnquireClick = () => {
    handleWhatsAppClick(getGeneralInquiryMessage(), () => {
      setShowDemoModal(true);
    });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-ivory/95 backdrop-blur-md shadow-subtle border-b border-sand/40 py-3.5"
            : "bg-ivory/80 backdrop-blur-sm border-b border-sand/20 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Wordmark */}
            <Link
              href="/"
              className="group flex flex-col items-start focus:outline-none"
              aria-label="Hearth & Grain - Back to homepage"
            >
              <span className="font-serif text-2xl sm:text-3xl tracking-tight text-espresso font-semibold group-hover:text-walnut transition-colors">
                Hearth &amp; Grain
              </span>
              <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase text-walnut/80 font-sans font-medium -mt-1">
                Furniture Showroom
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-3.5 py-2 text-sm font-sans tracking-wide transition-colors rounded-sm ${
                      isActive
                        ? "text-walnut font-semibold"
                        : "text-espresso/80 hover:text-espresso hover:bg-beige/30"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] bg-walnut rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action CTAs */}
            <div className="hidden lg:flex items-center space-x-3">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-sans font-medium text-espresso/80 hover:text-walnut transition-colors"
                title="Call showroom"
              >
                <Phone className="w-3.5 h-3.5 text-walnut" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>

              <Button
                variant="primary"
                size="sm"
                onClick={onEnquireClick}
                className="group"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1" />
                <span>Enquire Now</span>
              </Button>
            </div>

            {/* Mobile Actions: WhatsApp Icon + Hamburger */}
            <div className="flex items-center space-x-2 md:hidden">
              <button
                onClick={onEnquireClick}
                aria-label="Enquire on WhatsApp"
                className="p-2.5 text-walnut hover:text-espresso bg-beige/50 rounded-sm border border-sand/30"
              >
                <MessageSquare className="w-5 h-5" />
              </button>

              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                aria-label={isMobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileOpen}
                className="p-2.5 text-espresso hover:text-walnut bg-beige/50 rounded-sm border border-sand/30 focus:outline-none"
              >
                {isMobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileOpen && (
          <div className="md:hidden border-t border-sand/40 bg-ivory/98 backdrop-blur-lg px-4 pt-4 pb-6 shadow-xl animate-fade-in">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between px-4 py-3 text-base rounded-sm transition ${
                      isActive
                        ? "bg-beige/60 text-walnut font-semibold"
                        : "text-espresso/90 hover:bg-beige/30"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-walnut/60" />
                  </Link>
                );
              })}
            </div>

            {/* Mobile Showroom Info & Contact Buttons */}
            <div className="mt-6 pt-5 border-t border-sand/30 space-y-3">
              <div className="text-xs text-espresso/70 space-y-1 px-1">
                <p className="font-medium text-espresso">
                  {siteConfig.contact.address.showroom}
                </p>
                <p>{siteConfig.contact.address.area}, {siteConfig.contact.address.city}</p>
                <p className="text-walnut/80">{siteConfig.contact.hours.weekdays}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, "")}`}
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-sm border border-sand bg-beige/40 text-xs font-semibold text-espresso hover:bg-beige"
                >
                  <Phone className="w-3.5 h-3.5 text-walnut" />
                  <span>Call Now</span>
                </a>
                <button
                  onClick={onEnquireClick}
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-sm bg-walnut text-xs font-semibold text-white hover:bg-walnut-hover shadow-sm"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Demo Notification Modal */}
      <DemoNoticeModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </>
  );
}
