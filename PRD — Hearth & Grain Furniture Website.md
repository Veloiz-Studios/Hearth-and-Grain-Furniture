# PRD — Hearth & Grain Furniture Website

Nov 30, 2026 · @Moiz Shaikh

## 1. Overview

Hearth & Grain is a five-page, frontend-only furniture showroom website, built by Veloiz Studios as a concept project to sell its Business Website Package to local furniture businesses in Pune and other markets. It is not e-commerce: visitors browse furniture and enquire through WhatsApp, phone or a contact form.

### 1.1 Purpose

The site must show a local showroom how a professional online presence can display its collections, build trust and generate enquiries. It should look like the website of an established premium brand, not a generic template, and be adaptable to a real showroom by swapping the demo branding, photography and business details.

### 1.2 Goals

- Make a first impression that communicates quality, professionalism, simplicity and trust.
- Showcase furniture through a filterable catalogue with product detail views.
- Drive enquiries via WhatsApp, phone and a validated contact form.
- Serve as a sales asset for cold outreach and as a polished subject for vertical screen-recording videos.
- Be easy to re-skin: all business details and products live in central config and data files.

### 1.3 Intended uses

| # | Use |
| --- | --- |
| 1 | Demonstrating the Veloiz Studios Business Website Package |
| 2 | Cold outreach to furniture businesses |
| 3 | Showing prospects what a professional furniture website could look like |
| 4 | Recording website showcase videos |
| 5 | Publishing a clearly labelled concept project on LinkedIn, Instagram and Threads |

### 1.4 Target audience

- Homeowners furnishing new homes.
- Families upgrading their furniture.
- Interior designers.
- Customers searching for sofas, beds, wardrobes and dining furniture.

(Secondary audience: furniture business owners evaluating Veloiz Studios.)

### 1.5 Success criteria

The brief sets no numeric targets, so these are proposed and should be confirmed.

| Area | Criterion |
| --- | --- |
| Completeness | All five pages delivered, every checklist item in section 9 passes |
| Functionality | No dead buttons, no console errors, no broken images, no horizontal overflow |
| Quality | Strong Lighthouse scores for performance, accessibility, best practices and SEO (target to be agreed, e.g. 90+) |
| Build | Production static build succeeds; deployment documented but only claimed once tested |
| Presentation | Layouts look polished in smooth, vertical screen recordings |

## 2. Scope

The project delivers a complete, static, five-page showroom website with enquiry flows. Anything resembling a shopping, payment or account flow is excluded.

### 2.1 In scope

- Five pages: Home, About Us, Collections, Gallery, Contact.
- Consistent responsive navbar with mobile menu and a prominent "Enquire Now" CTA.
- Filterable product catalogue driven by a local TypeScript data file.
- Product detail modal or drawer with enquiry option.
- Gallery with lightbox.
- Contact form with validation that opens WhatsApp with a generated message.
- WhatsApp, Call Now and email/placeholder contact options driven by central config.
- Page-specific SEO metadata, favicon, Open Graph tags.
- Static export, README, and Cloudflare Pages deployment preparation.

### 2.2 Out of scope (must NOT be built)

| Excluded feature | Note |
| --- | --- |
| Online ordering, cart, checkout | No shopping flow of any kind |
| Payment gateway or online payments |  |
| Customer account registration and login |  |
| Inventory and order management |  |
| Admin dashboard and CMS | Content changes happen in code and config files |
| Live stock tracking | Availability is only a static note |
| AR furniture visualisation and 3D placement | A possible future premium feature, intentionally excluded |
| Separate mobile application |  |
| Supabase, separate backend, authentication, database | Not required |

### 2.3 Constraints and guardrails

- Do not invent years of experience, manufacturing credentials, awards, certifications, milestones or business achievements.
- Do not invent real customer testimonials.
- Do not invent prices, exact dimensions, materials or stock availability; use "Enquire for Price" and sample demo descriptions.
- Do not invent real contact details; use clearly marked placeholders.
- Do not imply the sample products are real inventory of any actual business.
- Include a small "Concept Website by Veloiz Studios" attribution in the footer.

## 3. Brand and Design System

Hearth & Grain is positioned as premium, modern, welcoming and quality-focused, with a warm, natural, minimal luxury look that stays restrained rather than decorative.

### 3.1 Colour palette

| Name | Hex | Suggested role |
| --- | --- | --- |
| Warm ivory | #F8F5F0 | Page background |
| Beige | #E9E0D5 | Alternate section background |
| Light sand | #D7C6B2 | Borders, dividers, subtle fills |
| Walnut brown | #654B3B | Accents, buttons, links |
| Dark espresso | #28221E | Headings, body text, dark sections |
| White | #FFFFFF | Cards, form fields, text on dark |

The role column is a proposal; the brief only specifies the colours.

### 3.2 Typography

- Elegant serif typeface for headings; clean sans-serif for body text.
- Strong hierarchy, generous spacing, clear line heights.
- Font choice is left to the builder; load fonts without causing layout shift.

### 3.3 Visual characteristics

- Premium furniture photography and large editorial-style hero sections.
- Beautiful interior imagery and spacious layouts.
- Clean product cards with subtle borders and shadows.
- Soft transitions and well-balanced whitespace.

### 3.4 Avoid

- Excessive gradients and bright or distracting colours.
- Unnecessary animations.
- Generic, AI-looking or template-looking layouts.
- Excessively rounded cards.
- Cluttered sections and overuse of icons.

### 3.5 Motion

- Smooth entry animation on the hero, subtle scroll animations, elegant hover states, smooth image transitions, smooth page transitions where appropriate.
- Animations stay lightweight and must respect the user's reduced-motion preference.

## 4. Technical Requirements

The site is a lightweight, frontend-only Next.js project suitable for static deployment on Cloudflare Pages.

### 4.1 Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js with App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Structure | Reusable React components, semantic HTML |
| Backend, auth, database, admin | None |

Avoid unnecessary dependencies.

### 4.2 Project structure

The structure below is the brief's suggestion; it may be improved as long as pages, components, data and configuration stay clearly separated.

```
hearth-and-grain/
├── public/
│   ├── images/ (hero, products, categories, gallery, lifestyle)
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── about/page.tsx
│   │   ├── collections/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/ (layout, home, products, gallery, contact, ui)
│   ├── data/ (products.ts, categories.ts)
│   ├── config/site.ts
│   └── lib/whatsapp.ts
├── README.md
├── package.json
└── next.config.ts
```

### 4.3 Central configuration

`src/config/site.ts` is the single source for business details. No contact detail may be hard-coded in components.

- Business WhatsApp number.
- Business phone.
- Business email.
- Address (and business hours placeholder).
- Social media links.

The README must say where to change these values.

### 4.4 Data files

- `src/data/products.ts` holds all products so they can be replaced or updated easily.
- `src/data/categories.ts` holds the category definitions used by the homepage cards, collection filters and footer.
- `src/lib/whatsapp.ts` builds prefilled WhatsApp URLs and messages from the config.

### 4.5 Deployment readiness

- Target: Cloudflare Pages static deployment, subject to compatibility checks.
- Use Next.js static export; avoid server-only functionality; ensure all routes generate statically.
- Configure image handling for static export (no runtime image optimisation server).
- Test the production build and document deployment steps in the README.
- Do not claim deployment is complete until build and deployment have actually been tested.

## 5. Page Requirements

The homepage is the most important page. Copy marked "suggested" comes from the brief and may be refined.

### 5.1 Global navigation (all pages)

- Responsive navbar: brand wordmark, Home, About Us, Collections, Gallery, Contact, and a prominent "Enquire Now" CTA.
- Clean, functional mobile menu; navigation must work correctly on every page.
- A WhatsApp CTA is required in the navbar.

### 5.2 Home

| # | Section | Requirements |
| --- | --- | --- |
| 1 | Hero | Large premium living-room photo with subtle overlay if needed. Suggested headline: "Furniture That Makes Every Space Feel Like Home." Supporting text: "Thoughtfully selected furniture for beautiful, comfortable and inspiring living spaces." Primary CTA: Explore Collections. Secondary CTA: Visit Our Showroom. WhatsApp CTA. Smooth entry animation, excellent mobile layout. |
| 2 | Introduction | Suggested heading: "Designed for Living. Made for Everyday Moments." Concise brand intro with a supporting interior image. No invented years of experience, credentials or achievements. |
| 3 | Shop by Category | Image cards for Living Room, Bedroom, Dining Room, Storage, Office Furniture. Each has image, title, short text, Explore CTA that navigates to or filters the matching collection. |
| 4 | Featured Collections | About 4 to 6 products (e.g. Contemporary Three-Seater Sofa, Modern King Size Bed, Wooden Dining Table, Minimal TV Unit, Premium Wardrobe, Upholstered Accent Chair). Card: photo, name, category, short description, View Details CTA, Enquire Now CTA. "Enquire for Price" instead of prices. Clicking opens the product detail modal or drawer. |
| 5 | Lifestyle / Interior Showcase | Editorial section with large interior photos. Suggested heading: "See How Beautiful Spaces Come Together." Settings: contemporary living room, minimal bedroom, elegant dining area. |
| 6 | Why Choose Us | Generic showroom value points: carefully selected furniture, designs for modern living, multiple furniture categories, personalised customer assistance, visit our showroom. |
| 7 | Showroom CTA | Suggested heading: "Let's Find the Perfect Furniture for Your Home." Buttons: Contact Us, Enquire on WhatsApp. |
| 8 | Footer | Brand wordmark, short intro, quick navigation, furniture categories, contact placeholders, social placeholders, copyright, small "Concept Website by Veloiz Studios" attribution, WhatsApp CTA. |

### 5.3 About Us

A premium brand-storytelling page using persuasive but honest sample copy, with no invented testimonials, milestones, certifications or awards.

1. About hero with an interior photograph.
2. Brand introduction.
3. Approach to furniture and home styling.
4. Focus on comfort, functionality and design.
5. Supporting lifestyle photography.
6. CTA to explore collections.

### 5.4 Collections

The major selling point: an organised furniture catalogue.

**Categories:** Sofas and Seating; Beds and Bedroom Furniture; Wardrobes and Storage; Dining Tables and Chairs; TV Units and Entertainment Furniture; Coffee Tables; Office Furniture.

**Functionality:**

- Category filters plus an All Products filter.
- Responsive product grid.
- Product detail modal or drawer with image, description, optional lifestyle image, optional specifications, availability note and enquiry CTA.
- Enquiry buttons with clear product descriptions.
- Homepage category cards deep-link to or pre-select the matching filter.

**Imagery:** two asset types, product photography (furniture shown clearly) and lifestyle imagery (furniture in a living room, bedroom or dining setting). Quality, lighting and visual treatment must be consistent.

### 5.5 Gallery

- Visual gallery covering living room interiors, bedroom interiors, dining spaces, sofa collections, modern furniture arrangements and showroom-style presentations.
- Responsive editorial grid or masonry layout with consistent crops and spacing.
- Lightbox so visitors can open and inspect images.

### 5.6 Contact

- Contact information placeholders: business phone, WhatsApp, email, showroom address, business hours. No invented real details.
- Enquiry form (fields in section 6.2).
- WhatsApp CTA and Call Now CTA.
- Google Maps location placeholder.

## 6. Cross-Cutting Features

Enquiries are the conversion goal. Every button must perform its intended action; no decorative buttons.

### 6.1 WhatsApp integration

WhatsApp enquiry is essential. A CTA is required in each location below.

| Location | Behaviour |
| --- | --- |
| Navbar | "Enquire Now" CTA |
| Homepage hero | WhatsApp CTA |
| Product cards | Enquire Now opens a prefilled message for that product |
| Product detail modal or drawer | Enquiry CTA with prefilled product message |
| Showroom CTA | "Enquire on WhatsApp" |
| Contact page | WhatsApp CTA and form submission |
| Footer | WhatsApp CTA |

Prefilled product message (from the brief): "Hello, I'm interested in the \[Product Name\]. Could you please share more details and pricing?"

The number comes only from `src/config/site.ts`. If it is not configured, show a clear demo configuration message; never send to an invented number or pretend an enquiry was delivered.

### 6.2 Contact enquiry form

| Field | Required | Validation |
| --- | --- | --- |
| Full Name | Yes | Required-field check |
| Phone Number | Yes | Required plus phone number format validation |
| Email Address | No | Format check if provided |
| Furniture Category | Yes (proposed) | Selected from the category list |
| Message | Yes (proposed) | Required-field check |

The brief requires required-field validation, phone validation, clear error messages and submission feedback. Which fields are required beyond name and phone is a proposal to confirm.

On valid submit, the form composes an enquiry message and opens WhatsApp. There is no server submission.

### 6.3 Product detail modal or drawer

- Opens from product cards on the homepage and Collections page.
- Shows image, name, category, description, optional lifestyle image, optional specifications, availability note, "Enquire for Price" and the WhatsApp enquiry CTA.
- Must be keyboard accessible, closable with Escape and by clicking outside, and return focus on close (proposed accessibility behaviour).

### 6.4 Gallery lightbox

- Opens any gallery image at a larger size, with close control and previous/next navigation (proposed), keyboard support and descriptive alt text.

### 6.5 Interaction and motion

- Smooth page transitions where appropriate, subtle scroll animations, elegant hover states, smooth image transitions.
- Animations are lightweight and respect `prefers-reduced-motion`.

## 7. Non-Functional Requirements

Responsive quality is called "extremely important" in the brief: the mobile experience must be properly designed, not a shrunken desktop layout.

### 7.1 Responsive design

- Supported devices: desktop, laptop, tablet, Android phones, iPhones.
- Properly sized text, easy navigation, well-organised product grids, touch-friendly buttons.
- Correct image cropping, appropriate mobile spacing, and no horizontal overflow.
- Layouts must also look excellent in smooth, vertical screen recordings.

### 7.2 SEO

- Page-specific metadata with unique titles and meta descriptions.
- Open Graph metadata.
- Descriptive image alt text.
- Semantic heading hierarchy and page structure.
- Clean URLs and a favicon.

### 7.3 Performance

- Optimise images and avoid unnecessarily large assets.
- Lazy-load images where appropriate.
- Avoid unnecessary dependencies.
- Prevent layout shifts.
- Keep animations lightweight.
- Aim for strong Lighthouse scores in performance, accessibility, best practices and SEO.

### 7.4 Accessibility

- Semantic HTML and descriptive alt text (from the brief).
- Respect reduced-motion preferences (from the brief).
- Proposed additions: sufficient colour contrast across the palette, visible focus states, keyboard-operable menu, modal and lightbox, and accessible form error messages.

### 7.5 Static-hosting compatibility

- No server-only functionality; all routes statically generated.
- Works on Cloudflare Pages subject to compatibility checks.

## 8. Content, Imagery and Data Model

Visual content is critical because this is a sales demonstration. All products and imagery are fictional samples, not any real business's inventory.

### 8.1 Image guidelines

- Source: suitable royalty-free stock photography or AI-generated generic sample imagery.
- AI-generated lifestyle images are illustrative concept imagery, not proof of how a real product looks.
- Store images locally under `public/images/` rather than relying on external URLs.
- Consistent treatment: warm natural lighting, premium interior styling, neutral and earthy tones, realistic proportions, editorial compositions.
- Avoid visibly inconsistent or low-quality images; optimise file sizes.
- Every image gets descriptive alt text.
- Do not use real New Mahajan Furniture product claims or imply these are their products.

### 8.2 Image asset folders

| Folder | Used for |
| --- | --- |
| `hero/` | Homepage and About hero imagery |
| `categories/` | Shop by Category cards |
| `products/` | Product photography on clear backgrounds or settings |
| `lifestyle/` | Furniture in living room, bedroom and dining scenes |
| `gallery/` | Gallery page images |

### 8.3 Copy guidelines

- Persuasive but honest sample copy; generic, believable value propositions.
- Realistic sample descriptions and neutral product naming.
- No invented prices, dimensions, materials, stock claims, testimonials, awards or milestones.

### 8.4 Product data model

Each product in `src/data/products.ts` supports the following fields.

| Field | Required | Notes |
| --- | --- | --- |
| id | Yes | Unique product ID |
| name | Yes | e.g. Contemporary Three-Seater Sofa |
| category | Yes | One of the collection categories |
| description | Yes | Clear, sample demo description |
| image | Yes | Product photograph |
| lifestyleImage | Optional | Furniture in a styled setting |
| specifications | Optional | Only if known; omit rather than invent |
| availabilityNote | Yes | Generic note, no stock claims (e.g. "Enquire for availability") |
| enquiry CTA | Yes | Prefilled WhatsApp message built from the name |

Field names are a proposal; the brief lists the capabilities, not exact property names.

### 8.5 Category mapping

The homepage uses five visual categories and the Collections page uses seven filters. The mapping below is a proposal to confirm.

| Homepage category | Collections filter(s) |
| --- | --- |
| Living Room | Sofas and Seating; TV Units and Entertainment Furniture; Coffee Tables |
| Bedroom | Beds and Bedroom Furniture |
| Dining Room | Dining Tables and Chairs |
| Storage | Wardrobes and Storage |
| Office Furniture | Office Furniture |

## 9. Acceptance, Risks and Delivery

The project is complete only when the full five-page site is delivered and every item below is verified. A homepage mockup alone does not count.

### 9.1 Final quality checklist

- [ ] Every page works.
- [ ] Every navigation link works.
- [ ] Product category filters work.
- [ ] Product details open correctly.
- [ ] WhatsApp message generation works when configured.
- [ ] Contact form validation works.
- [ ] Gallery lightbox works.
- [ ] Mobile menu works.
- [ ] Mobile layout is polished.
- [ ] No horizontal overflow.
- [ ] No broken images.
- [ ] No console errors.
- [ ] No dead buttons.
- [ ] Metadata is correctly configured.
- [ ] Production build succeeds.
- [ ] README includes setup and configuration instructions.

### 9.2 Deliverables

- Complete Next.js project with the five pages, components, data files and config.
- Locally stored, optimised imagery.
- README covering setup, where to change business details and products, and deployment steps.
- Tested production build; deployment claimed only after it is actually tested.

### 9.3 Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Inconsistent or low-quality imagery weakens the sales demo | Define one visual treatment up front; reject images that break it |
| AI-generated images mistaken for real products | Label as illustrative concept imagery; keep the concept attribution visible |
| Cloudflare Pages or static export incompatibility | Use static export, avoid server-only features, test the production build early |
| Mobile experience feels like a shrunken desktop site | Design mobile-first and test on real phone sizes |
| Placeholder contact details mistaken for real ones | Mark placeholders clearly; show a demo configuration message when WhatsApp is not set |
| Use of a real business name in the brief's copy | See open question 1 |

### 9.4 Open questions

1. The brief mentions "New Mahajan Furniture" in the image and content guidelines. Is that a real prospect? It should be kept out of all site content and the README.
2. Which Lighthouse score targets should count as passing?
3. Which serif and sans-serif fonts should be used?
4. Are Furniture Category and Message required in the contact form?
5. Will stock photos or AI-generated images be used, and who sources them?
6. Should product detail open as a modal or a drawer?
7. Which domain and Cloudflare account will host the demo, if any?

### 9.5 Suggested delivery phases

The brief gives no dates, so these phases are a proposed order of work.

1. Project setup: Next.js, Tailwind, static export config, design tokens, site config.
2. Shared layout: navbar, mobile menu, footer, WhatsApp helper.
3. Data and imagery: categories, products, local image assets.
4. Home page sections and product modal.
5. Collections with filters.
6. About, Gallery with lightbox, and Contact with form validation.
7. SEO, accessibility, performance and responsive polish.
8. QA against the checklist, production build test, README, deployment preparation.
