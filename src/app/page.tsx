import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { LifestyleShowcase } from "@/components/home/LifestyleShowcase";
import { ValueProps } from "@/components/home/ValueProps";
import { ShowroomCTA } from "@/components/home/ShowroomCTA";

export const metadata: Metadata = {
  title: "Hearth & Grain | Premium Furniture Showroom Pune",
  description:
    "Thoughtfully selected furniture for beautiful, comfortable and inspiring living spaces. Explore contemporary living, bedroom, dining, and custom home furnishing in Pune.",
  openGraph: {
    title: "Hearth & Grain | Premium Furniture Showroom Pune",
    description:
      "Thoughtfully selected furniture for beautiful, comfortable and inspiring living spaces. Explore contemporary living, bedroom, dining, and custom home furnishing in Pune.",
  },
};

export default function HomePage() {
  return (
    <main>
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Introduction */}
      <IntroSection />

      {/* Section 3: Shop by Category */}
      <CategoryGrid />

      {/* Section 4: Featured Collections with Modal */}
      <FeaturedProducts />

      {/* Section 5: Lifestyle / Interior Showcase */}
      <LifestyleShowcase />

      {/* Section 6: Why Choose Us */}
      <ValueProps />

      {/* Section 7: Showroom CTA */}
      <ShowroomCTA />
    </main>
  );
}
