"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";
import { GalleryItem } from "@/types";
import { handleWhatsAppClick } from "@/lib/whatsapp";
import { DemoNoticeModal } from "@/components/ui/DemoNoticeModal";

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const [showDemoModal, setShowDemoModal] = useState(false);

  const currentItem = items[currentIndex];

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight") {
        onNavigate((currentIndex + 1) % items.length);
      }
    }
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !currentItem) return null;

  const onInquireStyle = () => {
    const message = `Hello, I saw the "${currentItem.title}" in your gallery (${currentItem.space}) and would like to enquire about similar furniture arrangements.`;
    handleWhatsAppClick(message, () => {
      setShowDemoModal(true);
    });
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Gallery Image Lightbox"
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-espresso/90 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Lightbox"
          className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-ivory/15 hover:bg-ivory/30 text-white transition shadow-lg"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Previous Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((currentIndex - 1 + items.length) % items.length);
          }}
          aria-label="Previous image"
          className="absolute left-3 sm:left-6 z-40 p-2.5 sm:p-3 rounded-full bg-ivory/15 hover:bg-ivory/30 text-white transition shadow-lg"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Next Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate((currentIndex + 1) % items.length);
          }}
          aria-label="Next image"
          className="absolute right-3 sm:right-6 z-40 p-2.5 sm:p-3 rounded-full bg-ivory/15 hover:bg-ivory/30 text-white transition shadow-lg"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Image & Caption Container */}
        <div
          className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[70vh] rounded-sm overflow-hidden bg-black/40 border border-sand/20 shadow-2xl">
            <Image
              src={currentItem.image}
              alt={currentItem.title}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-contain"
              priority
            />
          </div>

          {/* Caption & Inquiry Bar */}
          <div className="w-full mt-4 p-4 sm:p-5 bg-ivory/95 rounded-sm border border-sand/40 text-espresso flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-sans font-semibold uppercase tracking-wider text-walnut bg-beige/60 px-2 py-0.5 rounded">
                  {currentItem.space}
                </span>
                <span className="text-xs text-espresso/50">
                  {currentIndex + 1} of {items.length}
                </span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-espresso">
                {currentItem.title}
              </h3>
              <p className="text-xs text-espresso/70 font-sans mt-0.5">
                {currentItem.caption}
              </p>
            </div>

            <button
              onClick={onInquireStyle}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-walnut hover:bg-walnut-hover text-white text-xs font-semibold rounded-sm transition shadow-sm shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Enquire About This Room</span>
            </button>
          </div>
        </div>
      </div>

      <DemoNoticeModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </>
  );
}
