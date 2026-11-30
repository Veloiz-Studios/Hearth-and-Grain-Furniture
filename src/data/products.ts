import { Product } from "@/types";

export const PRODUCTS: Product[] = [
  // 1. Sofas & Seating
  {
    id: "hg-sofa-01",
    name: "Aethel Three-Seater Linen Sofa",
    category: "Sofas & Seating",
    categorySlug: "sofas-seating",
    description:
      "Deep-seated contemporary silhouette wrapped in tactile textured Belgian linen with feather-blend down cushions and a kiln-dried walnut plinth base.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Upholstery", value: "Premium Textured Belgian Linen" },
      { label: "Frame", value: "FSC-Certified Solid Kiln-Dried Hardwood" },
      { label: "Cushioning", value: "High-Resilience Core with Feather Down Layer" },
      { label: "Base", value: "Natural Oiled Walnut Plinth" },
    ],
    availabilityNote: "Available in custom fabric grades & configurations",
    featured: true,
  },
  {
    id: "hg-chair-01",
    name: "Soren Upholstered Accent Chair",
    category: "Sofas & Seating",
    categorySlug: "sofas-seating",
    description:
      "Sculptural curved armchair offering generous lumbar support, dressed in warm bouclé upholstery with solid espresso-stained ash legs.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Upholstery", value: "Textured Cream Bouclé Fabric" },
      { label: "Legs", value: "Solid Ash with Espresso Finish" },
      { label: "Seat Depth", value: "Generous Ergonomic Contour" },
    ],
    availabilityNote: "Showroom display piece available for custom tailoring",
    featured: true,
  },
  {
    id: "hg-sofa-02",
    name: "Vardo Minimalist L-Sectional",
    category: "Sofas & Seating",
    categorySlug: "sofas-seating",
    description:
      "A modular conversational sectional designed for relaxed modern living, featuring wide track arms and tailored blind-tufted cushions.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Configuration", value: "Left or Right Facing Modular Chaise" },
      { label: "Fabric", value: "Performance Chenille Blend (Stain-Resistant)" },
      { label: "Suspension", value: "Heavy-Gauge Sinuous Spring System" },
    ],
    availabilityNote: "Customizable dimensions and layout configurations",
    featured: false,
  },

  // 2. Beds & Bedroom
  {
    id: "hg-bed-01",
    name: "Koto Solid Oak King Bed",
    category: "Beds & Bedroom",
    categorySlug: "beds-bedroom",
    description:
      "Low-profile Japanese-inspired platform bed constructed from sustainably harvested solid white oak with integrated floating nightstand shelves.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Wood", value: "Select Solid White Oak with Natural Matte Wax" },
      { label: "Headboard", value: "Slanted Solid Wood Support Plank" },
      { label: "Base", value: "Ventilated Engineered Slat Platform" },
    ],
    availabilityNote: "Standard King & Queen dimensions available for showroom booking",
    featured: true,
  },
  {
    id: "hg-bed-02",
    name: "Elysian Velvet Upholstered Bed",
    category: "Beds & Bedroom",
    categorySlug: "beds-bedroom",
    description:
      "Tailored wingback headboard with hand-folded vertical fluting, upholstered in matte moss-toned architectural velvet.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Headboard Style", value: "Architectural Vertical Channel Tufting" },
      { label: "Fabric", value: "Matte Cotton Velvet" },
      { label: "Frame", value: "Reinforced Multi-Ply Hardwood" },
    ],
    availabilityNote: "Made to order with selection of 18 textile shades",
    featured: false,
  },

  // 3. Dining Tables & Chairs
  {
    id: "hg-dining-01",
    name: "Talon Solid Walnut Dining Table",
    category: "Dining Tables & Chairs",
    categorySlug: "dining",
    description:
      "An heirloom dining table celebrating the organic beauty of walnut wood with chamfered reverse-bevel edges and sculptural trestle legs.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Material", value: "Solid American Black Walnut" },
      { label: "Capacity", value: "Comfortably seats 8–10 guests" },
      { label: "Finish", value: "Zero-VOC Protective Organic Oil Finish" },
    ],
    availabilityNote: "Available in custom lengths from 6 to 10 feet",
    featured: true,
  },
  {
    id: "hg-chair-02",
    name: "Maru Cane & Oak Dining Chair Set",
    category: "Dining Tables & Chairs",
    categorySlug: "dining",
    description:
      "Hand-woven natural rattan cane backrest paired with a curved steam-bent oak frame and a softly padded linen seat.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Backrest", value: "Octagonal Natural Hand-Woven Cane" },
      { label: "Frame", value: "Kiln-Dried European White Oak" },
      { label: "Seat", value: "High-Density Foam with Neutral Linen Cover" },
    ],
    availabilityNote: "Sold in pairs or sets of 4, 6, and 8",
    featured: false,
  },

  // 4. Wardrobes & Storage
  {
    id: "hg-storage-01",
    name: "Linea Four-Door Fluted Wardrobe",
    category: "Wardrobes & Storage",
    categorySlug: "storage-wardrobes",
    description:
      "Precision-milled vertical fluting along seamless full-height doors, concealed soft-close hinges, and integrated warm LED interior illumination.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Exterior", value: "Matte Warm Sand Lacquer with Fluted Ash Detail" },
      { label: "Interior", value: "Natural Linen Melamine with Solid Wood Rails" },
      { label: "Hardware", value: "German Concealed Push-to-Open & Soft-Close" },
    ],
    availabilityNote: "Modular interior fit-outs tailored to your bedroom layout",
    featured: true,
  },
  {
    id: "hg-storage-02",
    name: "Brutalist Low Walnut Credenza",
    category: "Wardrobes & Storage",
    categorySlug: "storage-wardrobes",
    description:
      "Horizontal four-bay sideboard with continuous grain matching across all cabinet fronts, elevated on solid architectural metal sled legs.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Wood", value: "Natural Crown-Cut Walnut Veneer & Solid Edging" },
      { label: "Doors", value: "Push-latch acoustic-damped front panels" },
      { label: "Cable Pass", value: "Concealed rear access for electronics" },
    ],
    availabilityNote: "Ready for showroom viewing or custom order",
    featured: false,
  },

  // 5. TV Units & Consoles
  {
    id: "hg-tv-01",
    name: "Kyoto Lowline Media Console",
    category: "TV Units & Consoles",
    categorySlug: "tv-units",
    description:
      "Slatted tambour sliding doors that permit infrared remote signals while neatly concealing entertainment devices and soundbars.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Construction", value: "Solid Ash Tambour Front with Oak Body" },
      { label: "Storage", value: "Adjustable central shelf with cord organizer" },
      { label: "Width", value: "Available in 6ft and 7.5ft spans" },
    ],
    availabilityNote: "Custom finishes available in Natural Oak or Dark Espresso",
    featured: true,
  },

  // 6. Coffee Tables & Accent Tables
  {
    id: "hg-table-01",
    name: "Travertine & Smoked Glass Nesting Set",
    category: "Coffee & Accent Tables",
    categorySlug: "coffee-tables",
    description:
      "Organic duo comprising a honed unfilled Italian travertine stone podium and an offset tempered smoked bronze glass round coffee table.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Stone", value: "Honed Roman Travertine" },
      { label: "Glass", value: "10mm Heavy Tempered Smoked Bronze Glass" },
      { label: "Profile", value: "Interlocking Organic Cylindrical Nesting" },
    ],
    availabilityNote: "Limited batch artisan collection",
    featured: false,
  },
  {
    id: "hg-table-02",
    name: "Arc Round Fluted Coffee Table",
    category: "Coffee & Accent Tables",
    categorySlug: "coffee-tables",
    description:
      "Subtle statement coffee table featuring a sculptural drum base encircled with delicate fluting and a flush natural stone top.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Material", value: "Fluted Engineered Hardwood with Stone Insert" },
      { label: "Diameter", value: "90 cm Round Profile" },
      { label: "Finish", value: "Matte Light Sand Polyurethane" },
    ],
    availabilityNote: "Showroom display available for inspection",
    featured: false,
  },

  // 7. Home Office
  {
    id: "hg-office-01",
    name: "Caelum Executive Desk",
    category: "Home Office",
    categorySlug: "office",
    description:
      "Architectural executive desk with leather blotter inset, dual felt-lined pencil drawers, and discreet integrated wireless charging surface.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Wood", value: "American Walnut with Beveled Solid Edging" },
      { label: "Worktop", value: "Full-Grain Italian Saddle Leather Inlay" },
      { label: "Cable Management", value: "Concealed Under-desk Wire Spine" },
    ],
    availabilityNote: "Built to order with left or right drawer orientation",
    featured: false,
  },
  {
    id: "hg-office-02",
    name: "Verona Leather Swivel Task Chair",
    category: "Home Office",
    categorySlug: "office",
    description:
      "Graceful ergonomic silhouette clad in supple saddle-brown top-grain leather with pneumatic height adjustment and polished bronze casters.",
    priceNote: "Enquire for Price",
    image: "https://images.unsplash.com/photo-1580481077195-73ab013f3367?auto=format&fit=crop&w=1200&q=80",
    lifestyleImage: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1400&q=80",
    specifications: [
      { label: "Leather", value: "Full Top-Grain Saddle Brown Aniline Leather" },
      { label: "Base", value: "5-Star Heavy Bronze Cast Alloy" },
      { label: "Mechanism", value: "Tilt Tension Lock with Smooth Gas Lift" },
    ],
    availabilityNote: "Available in Saddle Brown, Onyx Black, and Taupe",
    featured: false,
  },
];
