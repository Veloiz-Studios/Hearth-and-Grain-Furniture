# Hearth & Grain — Premium Furniture Showroom Website

A modern, high-converting showroom showcase website for **Hearth & Grain**, a fictional luxury furniture showroom brand.  
Created as a portfolio and sales demonstration project by **Veloiz Studios** to showcase its Business Website Package to furniture businesses, interior showrooms, and artisanal woodcrafters in Pune and other markets.

---

## 🛋️ Project Overview

- **Concept**: Premium furniture showroom website designed to establish brand authority, present curated furniture collections, and generate high-intent customer inquiries.
- **Conversion Model**: Non-e-commerce lead engine — inquiries driven directly through WhatsApp with prefilled product details, direct phone calls, and an interactive validated contact form.
- **Deployment Ready**: 100% static export (`output: 'export'`), ready for instant deployment to **Cloudflare Pages**, Netlify, or Vercel.
- **Design Aesthetic**: Editorial warm luxury inspired by architectural interiors — featuring warm ivory (`#F8F5F0`), beige (`#E9E0D5`), light sand (`#D7C6B2`), walnut brown (`#654B3B`), and dark espresso (`#28221E`).
- **Agency**: [Veloiz Studios](https://github.com/Veloiz-Studios)

---

## 🌐 The 5 Complete Website Pages

1. **Home (`/`)**:
   - **Hero Section**: High-resolution contemporary living room backdrop, headline, dual CTAs (*"Explore Collections"*, *"Visit Our Showroom"*), and WhatsApp quick button.
   - **Brand Introduction**: *"Designed for Living. Made for Everyday Moments."*
   - **Shop by Category**: 5 visual category cards with deep links that pre-filter the Collections catalogue.
   - **Featured Collections**: 6 handpicked showroom flagship pieces with "View Details" modal and direct inquiry.
   - **Lifestyle Showcase**: Full-bleed magazine style interior editorial.
   - **Why Choose Us**: 4 value pillars covering curation, tailored fit, materials, and showroom assistance.
   - **Showroom CTA**: High-contrast section inviting showroom visits and WhatsApp consultations.
   - **Footer**: Brand story, navigation, categories, contact details, and Veloiz Studios attribution.

2. **About Us (`/about`)**:
   - Editorial brand storytelling focusing on ergonomic comfort, honest natural materiality, and timeless proportions.
   - The 3 Pillars of Hearth & Grain furniture curation.
   - High-resolution interior vignettes and direct showroom call-to-action.

3. **Collections (`/collections`)**:
   - Interactive category filter bar: *All Collections*, *Sofas & Seating*, *Beds & Bedroom*, *Dining Tables & Chairs*, *Wardrobes & Storage*, *TV Units & Consoles*, *Coffee & Accent Tables*, *Home Office*.
   - Responsive product grid with active item counters.
   - Accessible **Product Detail Modal** featuring zoom, specifications, availability status, and prefilled WhatsApp inquiry action.
   - Supports deep linking via URL query parameters (`/collections?filter=sofas-seating` or `/collections?category=living-room`).

4. **Gallery (`/gallery`)**:
   - Editorial showcase grid featuring living rooms, bedrooms, dining areas, home offices, and storage suites.
   - Space filter bar (*Living Room*, *Bedroom*, *Dining*, *Home Office*, *Storage*).
   - Full-screen **Lightbox Modal** with previous/next controls, keyboard navigation (`Escape`, arrow keys), and room-specific WhatsApp inquiries.

5. **Contact (`/contact`)**:
   - Showroom location, address, business hours, and phone call actions.
   - Google Maps interactive location placeholder.
   - Validated Enquiry Form with client-side field checks (Full Name, 10-digit Phone Number, Optional Email, Category, and Details).
   - Form submission automatically composes a formatted enquiry message and opens WhatsApp.

---

## ⚙️ Customization Guide

All business details, products, categories, and gallery items live in centralized files. **No hard-coded business information exists in the UI components.**

### 1. Update Business Contact Information
Edit **`src/config/site.ts`**:
```typescript
export const siteConfig = {
  name: "Your Furniture Showroom Name",
  contact: {
    whatsappNumber: "919876543210", // Your live WhatsApp digits with country code
    phone: "+91 98765 43210",
    phoneDisplay: "+91 98765 43210",
    email: "contact@yourshowroom.com",
    address: {
      showroom: "Your Showroom Address",
      area: "Your Neighborhood",
      city: "Pune",
      pincode: "411001",
      full: "Full Showroom Address, Pune, Maharashtra",
    },
    hours: {
      weekdays: "10:30 AM – 8:30 PM (Mon – Sat)",
      weekends: "11:00 AM – 9:00 PM (Sunday)",
      note: "Walk-ins welcome.",
    },
  },
  // Social links & agency details...
};
```
> **Safety Feature**: If `whatsappNumber` is left blank or unset, clicking any WhatsApp button will open an informative **Demo Mode Notice Modal** rather than sending users to a broken or fake phone number.

### 2. Update Furniture Products
Edit **`src/data/products.ts`**:
```typescript
export const PRODUCTS: Product[] = [
  {
    id: "your-product-id",
    name: "Custom Product Name",
    category: "Sofas & Seating",
    categorySlug: "sofas-seating",
    description: "Detailed description of materials, ergonomics, and cushions...",
    priceNote: "Enquire for Price",
    image: "https://your-image-url.com/photo.jpg", // or /images/products/photo.jpg
    lifestyleImage: "https://your-image-url.com/room.jpg",
    specifications: [
      { label: "Material", value: "Solid American Walnut" },
      { label: "Fabric", value: "Belgian Linen" },
    ],
    availabilityNote: "Showroom display piece available for custom tailoring",
    featured: true, // Appears on Homepage if true
  },
  // ...
];
```

### 3. Update Gallery Images
Edit **`src/data/gallery.ts`** to add or replace showcase photography and room captions.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) 15 (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Google Fonts (`Cormorant Garamond` for Serif headings, `Plus Jakarta Sans` for Sans body)

---

## 🚀 Local Development

```bash
# Clone the repository
git clone https://github.com/Veloiz-Studios/Hearth-and-Grain-Furniture.git
cd Hearth-and-Grain-Furniture

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 📦 Production Static Build & Cloudflare Pages Deployment

### 1. Build Static Output
```bash
npm run build
```
The static website files are generated inside the **`out/`** directory.

### 2. Cloudflare Pages Deployment
1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages**.
2. Select **Create application** > **Pages** > **Connect to Git**.
3. Select the repository `Veloiz-Studios/Hearth-and-Grain-Furniture`.
4. Configure Build Settings:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
5. Click **Save and Deploy**.

---

## 📄 Quality & Standards Checklist

- [x] All 5 pages (`/`, `/about`, `/collections`, `/gallery`, `/contact`) fully functional
- [x] Responsive navigation bar with mobile drawer and prominent "Enquire Now" CTA
- [x] Product category filters with instant reaction and URL parameter persistence
- [x] Accessible product detail modal with image zoom and WhatsApp prefilled inquiries
- [x] Editorial gallery with keyboard-navigable Lightbox (`Esc`, arrow keys)
- [x] Validated contact form with telephone checks and WhatsApp message generator
- [x] Floating WhatsApp quick consultation button on all pages
- [x] Zero-runtime dependencies on backend, database, or cart/checkout
- [x] Static build test passed (`output: 'export'`)
- [x] Clean separation of config, data, components, and pages

---

## ⚖️ Attribution

Concept demonstration project designed and developed by **[Veloiz Studios](https://veloizstudios.in)**.
