import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interior Gallery | Furniture Living & Showroom Vignettes",
  description:
    "Explore our visual interior gallery featuring styled living rooms, minimal bedrooms, walnut dining arrangements, and showroom vignettes.",
  openGraph: {
    title: "Interior Gallery | Hearth & Grain Furniture",
    description:
      "See how beautiful spaces come together with Hearth & Grain curated furniture.",
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
