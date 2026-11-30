"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Eye, MessageSquare, ArrowRight } from "lucide-react";
import { Product } from "@/types";
import { handleWhatsAppClick, getProductInquiryMessage } from "@/lib/whatsapp";
import { DemoNoticeModal } from "@/components/ui/DemoNoticeModal";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const [showDemoModal, setShowDemoModal] = useState(false);

  const onQuickInquire = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleWhatsAppClick(getProductInquiryMessage(product.name), () => {
      setShowDemoModal(true);
    });
  };

  return (
    <>
      <article
        onClick={() => onViewDetails(product)}
        className="group cursor-pointer bg-white border border-sand/40 rounded-sm overflow-hidden flex flex-col justify-between shadow-subtle hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-1"
      >
        {/* Product Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-beige/30">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Badge */}
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-block px-2.5 py-1 bg-ivory/95 backdrop-blur-sm text-[10px] font-sans font-semibold tracking-wider uppercase text-walnut rounded-sm shadow-sm border border-sand/30">
              {product.category}
            </span>
          </div>

          {/* Quick View Overlay on hover */}
          <div className="absolute inset-0 bg-espresso/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(product);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-ivory text-espresso text-xs font-semibold rounded-sm shadow hover:bg-white transition"
              aria-label={`View details of ${product.name}`}
            >
              <Eye className="w-3.5 h-3.5 text-walnut" />
              <span>View Details</span>
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-5 flex flex-col flex-1 justify-between bg-white">
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-1.5">
              <h3 className="font-serif text-lg text-espresso font-semibold group-hover:text-walnut transition-colors line-clamp-1">
                {product.name}
              </h3>
            </div>

            <p className="text-xs text-espresso/70 font-sans line-clamp-2 leading-relaxed mb-4">
              {product.description}
            </p>
          </div>

          <div className="pt-3 border-t border-sand/30 flex items-center justify-between">
            <span className="text-xs font-medium text-walnut/90 font-sans">
              {product.priceNote}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                onClick={onQuickInquire}
                className="inline-flex items-center gap-1 text-xs font-semibold text-walnut hover:text-espresso bg-beige/40 hover:bg-beige/70 px-2.5 py-1.5 rounded-sm transition border border-sand/30"
                title="Enquire on WhatsApp"
              >
                <MessageSquare className="w-3 h-3" />
                <span>Enquire</span>
              </button>
            </div>
          </div>
        </div>
      </article>

      <DemoNoticeModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </>
  );
}
