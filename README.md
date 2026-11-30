# Hearth & Grain — Premium Furniture Showroom Website

A modern, high-converting showroom showcase website for **Hearth & Grain**, a fictional luxury furniture brand.  
Created as a portfolio and sales demonstration project by **Veloiz Studios** to showcase its Business Website Package to furniture businesses and showrooms.

---

## 🛋️ Project Overview

- **Concept**: Premium furniture showroom website designed to establish brand authority, present curated furniture collections, and generate high-intent customer inquiries.
- **Conversion Model**: Non-e-commerce lead engine — inquiries driven directly through WhatsApp, direct phone calls, and an interactive contact form.
- **Target Hosting**: Cloudflare Pages (100% static export ready).
- **Agency**: [Veloiz Studios](https://github.com/Veloiz-Studios)

---

## 🎨 Visual Identity & Design System

- **Palette**:
  - Warm Ivory: `#F8F5F0` (Base Canvas)
  - Beige: `#E9E0D5` (Secondary Warmth)
  - Light Sand: `#D7C6B2` (Borders & Dividers)
  - Walnut Brown: `#654B3B` (Brand Accent & Buttons)
  - Dark Espresso: `#28221E` (Typography & High Contrast)
  - Pure White: `#FFFFFF` (Surface Cards & Inputs)
- **Typography**:
  - Headings: Elegant Serif (`Cormorant Garamond` / `Playfair Display`)
  - Body & UI: Contemporary Clean Sans (`Plus Jakarta Sans`)

---

## 🛠️ Technology Stack

- **Framework**: Next.js (App Router, Static Export `output: 'export'`)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Cloudflare Pages / Static Hosting

---

## 📁 Project Structure

```
hearth-and-grain/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── categories/
│   │   ├── products/
│   │   ├── lifestyle/
│   │   └── gallery/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── page.tsx            # Home (8 sections)
│   │   ├── about/page.tsx      # About Us
│   │   ├── collections/page.tsx# Filterable Furniture Catalogue
│   │   ├── gallery/page.tsx    # Editorial Masonry & Lightbox
│   │   ├── contact/page.tsx    # Contact Info & Validated Enquiry Form
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   ├── config/
│   │   └── site.ts             # Central business config (Phone, WhatsApp, Address)
│   ├── data/
│   │   ├── products.ts         # Products catalogue
│   │   └── categories.ts       # Category metadata
│   └── lib/
│       └── whatsapp.ts         # WhatsApp message generator & demo safety handler
└── README.md
```

---

## 📄 License & Attribution

Concept project created by **Veloiz Studios**.
