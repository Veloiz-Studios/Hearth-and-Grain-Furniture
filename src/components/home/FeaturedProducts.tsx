"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailModal } from "@/components/products/ProductDetailModal";
import { Button } from "@/components/ui/Button";

export function FeaturedProducts() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter 6 featured pieces
  const featuredList = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  const handleOpenDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseDetails = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <>
      <section className="py-20 md:py-28 bg-ivory text-espresso border-b border-sand/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-walnut mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Showroom Highlights</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-espresso font-medium tracking-tight">
                Featured Showroom Pieces
              </h2>
            </div>

            <Button variant="outline" href="/collections">
              <span>View All Collections</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>

          {/* Product Cards Grid: 1 col on mobile, 2 col on tablet, 3 col on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredList.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={handleOpenDetails}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseDetails}
      />
    </>
  );
}
