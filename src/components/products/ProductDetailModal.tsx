"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X, MessageSquare, CheckCircle2, ShieldCheck, Truck, HelpCircle } from "lucide-react";
import { Product } from "@/types";
import { handleWhatsAppClick, getProductInquiryMessage } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { DemoNoticeModal } from "@/components/ui/DemoNoticeModal";

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  isOpen,
  onClose,
}: ProductDetailModalProps) {
  const [activeImage, setActiveImage] = useState<string>("");
  const [showDemoModal, setShowDemoModal] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
    }
  }, [product]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        onClose();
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
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const onInquire = () => {
    handleWhatsAppClick(getProductInquiryMessage(product.name), () => {
      setShowDemoModal(true);
    });
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-espresso/70 backdrop-blur-sm overflow-y-auto"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-4xl my-auto bg-ivory border border-sand/50 shadow-modal rounded-sm overflow-hidden text-espresso animate-fade-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close product view"
            className="absolute top-3.5 right-3.5 z-20 p-2 text-espresso/70 hover:text-espresso bg-ivory/90 hover:bg-beige rounded-full border border-sand/40 transition shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto">
            {/* Left: Product Images (6 cols) */}
            <div className="md:col-span-6 bg-beige/30 p-4 sm:p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-sand/40">
              <div className="relative aspect-[4/3] sm:aspect-square w-full rounded-sm overflow-hidden bg-sand/20 border border-sand/30">
                <Image
                  src={activeImage || product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-all duration-300"
                />
              </div>

              {/* Thumbnail Selector if lifestyle image exists */}
              {product.lifestyleImage && (
                <div className="flex gap-2.5 mt-4">
                  <button
                    onClick={() => setActiveImage(product.image)}
                    aria-label="View product studio photo"
                    className={`relative w-16 h-16 rounded-sm overflow-hidden border-2 transition ${
                      activeImage === product.image
                        ? "border-walnut ring-1 ring-walnut"
                        : "border-sand/60 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={product.image}
                      alt={`${product.name} studio`}
                      fill
                      className="object-cover"
                    />
                  </button>

                  <button
                    onClick={() => setActiveImage(product.lifestyleImage!)}
                    aria-label="View product lifestyle interior photo"
                    className={`relative w-16 h-16 rounded-sm overflow-hidden border-2 transition ${
                      activeImage === product.lifestyleImage
                        ? "border-walnut ring-1 ring-walnut"
                        : "border-sand/60 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={product.lifestyleImage}
                      alt={`${product.name} room setting`}
                      fill
                      className="object-cover"
                    />
                  </button>
                </div>
              )}
            </div>

            {/* Right: Product Details & Inquiries (6 cols) */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-walnut block mb-1">
                  {product.category}
                </span>
                <h2
                  id="product-modal-title"
                  className="text-2xl sm:text-3xl font-serif text-espresso font-semibold mb-2"
                >
                  {product.name}
                </h2>

                <div className="inline-block px-3 py-1 bg-beige/60 border border-sand/40 rounded-sm text-xs font-medium text-walnut mb-4">
                  {product.priceNote}
                </div>

                <p className="text-sm text-espresso/80 leading-relaxed font-sans mb-6">
                  {product.description}
                </p>

                {/* Specifications List */}
                {product.specifications && product.specifications.length > 0 && (
                  <div className="border-t border-sand/30 pt-4 mb-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-espresso/70 mb-2.5">
                      Specifications &amp; Craft
                    </h4>
                    <dl className="grid grid-cols-1 gap-2 text-xs">
                      {product.specifications.map((spec, i) => (
                        <div
                          key={i}
                          className="flex items-start justify-between py-1 border-b border-sand/20"
                        >
                          <dt className="text-espresso/60 font-medium">{spec.label}</dt>
                          <dd className="text-espresso font-medium text-right ml-4">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {/* Availability Note */}
                <div className="flex items-center gap-2 text-xs text-walnut/90 bg-beige/40 p-2.5 rounded-sm border border-sand/30 mb-6">
                  <CheckCircle2 className="w-4 h-4 text-walnut shrink-0" />
                  <span>{product.availabilityNote}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-sand/40 space-y-2">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                  onClick={onInquire}
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  <span>Enquire on WhatsApp</span>
                </Button>

                <p className="text-[11px] text-center text-espresso/60 font-sans">
                  Connect with our Pune showroom team for pricing, custom dimensions, and fabric swatches.
                </p>
              </div>
            </div>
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
