import { Category } from "@/types";

export const COLLECTION_FILTERS = [
  { id: "all", label: "All Collections" },
  { id: "sofas-seating", label: "Sofas & Seating" },
  { id: "beds-bedroom", label: "Beds & Bedroom" },
  { id: "dining", label: "Dining Tables & Chairs" },
  { id: "storage-wardrobes", label: "Wardrobes & Storage" },
  { id: "tv-units", label: "TV Units & Consoles" },
  { id: "coffee-tables", label: "Coffee & Accent Tables" },
  { id: "office", label: "Home Office" },
] as const;

export const HOME_CATEGORIES: Category[] = [
  {
    id: "living-room",
    slug: "living-room",
    name: "Living Room",
    shortDesc: "Comfort-crafted sofas, statement coffee tables, and media lounges.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
    collectionFilters: ["sofas-seating", "tv-units", "coffee-tables"],
  },
  {
    id: "bedroom",
    slug: "bedroom",
    name: "Bedroom",
    shortDesc: "Quiet luxury beds, upholstered headboards, and nightstands.",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    collectionFilters: ["beds-bedroom"],
  },
  {
    id: "dining-room",
    slug: "dining-room",
    name: "Dining Room",
    shortDesc: "Solid hardwood dining tables and sculptural cushioned seating.",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",
    collectionFilters: ["dining"],
  },
  {
    id: "storage",
    slug: "storage",
    name: "Wardrobes & Storage",
    shortDesc: "Seamless architectural wardrobes, credenzas, and custom cabinetry.",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80",
    collectionFilters: ["storage-wardrobes"],
  },
  {
    id: "office-furniture",
    slug: "office-furniture",
    name: "Office Furniture",
    shortDesc: "Ergonomic executive desks, shelving, and leather study chairs.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    collectionFilters: ["office"],
  },
];
