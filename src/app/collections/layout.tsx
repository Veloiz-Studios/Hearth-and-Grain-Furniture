import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Furniture Collections | Sofas, Beds, Dining & Wardrobes",
  description:
    "Explore our complete furniture catalogue. Filter by contemporary sofas, solid oak beds, dining tables, wardrobes, TV consoles, and office furniture.",
  openGraph: {
    title: "Furniture Collections | Hearth & Grain",
    description:
      "Explore contemporary furniture collections crafted for comfort and inspiring living spaces.",
  },
};

export default function CollectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
