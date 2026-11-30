import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";

const serifFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hearthandgrain.veloizstudios.in"),
  title: {
    default: "Hearth & Grain | Premium Furniture Showroom",
    template: "%s | Hearth & Grain",
  },
  description:
    "Thoughtfully selected furniture for beautiful, comfortable and inspiring living spaces. Explore contemporary living, bedroom, dining, and custom home furnishing in Pune.",
  keywords: [
    "premium furniture",
    "furniture showroom",
    "living room furniture",
    "bedroom furniture",
    "dining tables",
    "sofas",
    "interior styling",
    "Pune furniture showroom",
  ],
  authors: [{ name: "Veloiz Studios", url: "https://veloizstudios.in" }],
  creator: "Veloiz Studios",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://hearthandgrain.veloizstudios.in",
    siteName: "Hearth & Grain Furniture",
    title: "Hearth & Grain | Premium Furniture Showroom",
    description:
      "Thoughtfully selected furniture for beautiful, comfortable and inspiring living spaces.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hearth & Grain | Premium Furniture Showroom",
    description:
      "Thoughtfully selected furniture for beautiful, comfortable and inspiring living spaces.",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F5F0",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serifFont.variable} ${sansFont.variable}`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link
          rel="preload"
          as="image"
          href="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format,compress&fit=crop&w=960&q=70&fm=webp"
          fetchPriority="high"
        />
        <meta
          name="description"
          content="Thoughtfully selected furniture for beautiful, comfortable and inspiring living spaces. Explore contemporary living, bedroom, dining, and custom home furnishing in Pune."
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-ivory text-espresso selection:bg-walnut selection:text-white">
        <Navbar />
        <div className="flex-1 pt-[72px] sm:pt-[82px]">{children}</div>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
