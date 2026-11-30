"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SlidersHorizontal, Sparkles, MessageSquare, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { COLLECTION_FILTERS, HOME_CATEGORIES } from "@/data/categories";
import { Product } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailModal } from "@/components/products/ProductDetailModal";
import { Button } from "@/components/ui/Button";
import { handleWhatsAppClick, getGeneralInquiryMessage } from "@/lib/whatsapp";
import { DemoNoticeModal } from "@/components/ui/DemoNoticeModal";

function CollectionsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);

  // Sync with searchParams on mount or param changes
  useEffect(() => {
    const filterParam = searchParams.get("filter");
    const categoryParam = searchParams.get("category");

    if (filterParam) {
      setActiveFilter(filterParam);
    } else if (categoryParam) {
      // Find matching home category's first collection filter
      const matchedCat = HOME_CATEGORIES.find((c) => c.slug === categoryParam);
      if (matchedCat && matchedCat.collectionFilters.length > 0) {
        setActiveFilter(matchedCat.collectionFilters[0]);
      } else {
        setActiveFilter("all");
      }
    }
  }, [searchParams]);

  const handleFilterChange = (filterId: string) => {
    setActiveFilter(filterId);
    if (filterId === "all") {
      router.push("/collections", { scroll: false });
    } else {
      router.push(`/collections?filter=${filterId}`, { scroll: false });
    }
  };

  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.categorySlug === activeFilter);
  }, [activeFilter]);

  const onOpenDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const onCloseDetails = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const onShowroomConsult = () => {
    handleWhatsAppClick(getGeneralInquiryMessage(), () => {
      setShowDemoModal(true);
    });
  };

  return (
    <>
      {/* Header Banner */}
      <section className="bg-beige/40 border-b border-sand/40 py-16 md:py-20 text-espresso">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-walnut block mb-2">
              The Furniture Catalogue
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-espresso font-medium tracking-tight mb-4">
              Explore Our Collections
            </h1>
            <p className="text-base sm:text-lg text-espresso/75 font-sans leading-relaxed">
              Carefully curated for contemporary homes. Discover tactile living
              room lounges, solid oak bedroom sets, artisanal dining tables, and
              architectural storage systems.
            </p>
          </div>
        </div>
      </section>

      {/* Main Catalogue Grid Area */}
      <section className="py-12 md:py-16 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Tabs */}
          <div className="mb-10 pb-4 border-b border-sand/30 overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-2 min-w-max">
              <span className="text-xs font-semibold uppercase tracking-wider text-espresso/60 flex items-center gap-1.5 mr-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-walnut" />
                <span>Categories:</span>
              </span>

              {COLLECTION_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    onClick={() => handleFilterChange(filter.id)}
                    className={`px-4 py-2 text-xs font-sans tracking-wide rounded-sm transition-all duration-200 ${
                      isActive
                        ? "bg-walnut text-white font-medium shadow-sm"
                        : "bg-beige/50 text-espresso hover:bg-beige/90 border border-sand/30"
                    }`}
                  >
                    {filter.label}
                    {filter.id !== "all" && (
                      <span className="ml-1.5 text-[10px] opacity-75">
                        ({PRODUCTS.filter((p) => p.categorySlug === filter.id).length})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Summary */}
          <div className="flex items-center justify-between mb-8 text-xs text-espresso/70">
            <span>
              Showing <strong className="text-espresso">{filteredProducts.length}</strong>{" "}
              {filteredProducts.length === 1 ? "piece" : "pieces"} in catalogue
            </span>

            {activeFilter !== "all" && (
              <button
                onClick={() => handleFilterChange("all")}
                className="text-walnut hover:underline font-medium"
              >
                Reset to all categories
              </button>
            )}
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={onOpenDetails}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-beige/20 rounded-sm border border-sand/30 p-8">
              <h3 className="font-serif text-2xl text-espresso mb-2">
                No pieces found in this category
              </h3>
              <p className="text-sm text-espresso/70 max-w-md mx-auto mb-6">
                We are actively curating new additions for this collection. Connect with our showroom team to discuss custom bespoke orders.
              </p>
              <Button variant="primary" onClick={() => handleFilterChange("all")}>
                View All Collections
              </Button>
            </div>
          )}

          {/* Bottom Consultation Banner */}
          <div className="mt-16 p-8 md:p-12 bg-beige/40 rounded-sm border border-sand/40 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-espresso mb-2">
                Need Custom Dimensions or Fabric Swatches?
              </h3>
              <p className="text-sm text-espresso/75 leading-relaxed">
                Most of our furniture can be customized in terms of upholstery
                grades, wood stains, and modular measurements to suit your space.
              </p>
            </div>

            <button
              onClick={onShowroomConsult}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-walnut hover:bg-walnut-hover text-white text-sm font-sans font-medium transition shadow-sm shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Ask Our Design Team</span>
            </button>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={onCloseDetails}
      />

      <DemoNoticeModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </>
  );
}

export default function CollectionsPage() {
  return (
    <main>
      <Suspense
        fallback={
          <div className="py-24 text-center text-espresso font-sans">
            Loading collections...
          </div>
        }
      >
        <CollectionsContent />
      </Suspense>
    </main>
  );
}
