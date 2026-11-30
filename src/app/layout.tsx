import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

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
  metadataBase: new URL("https://hearthandgrain.veloiz.com"),
  title: {
    default: "Hearth & Grain | Premium Furniture Showroom",
    template: "%s | Hearth & Grain",
  },
  description:
    "Thoughtfully selected furniture for beautiful, comfortable and inspiring living spaces. Explore contemporary living, bedroom, dining, and custom home furnishing.",
  keywords: [
    "premium furniture",
    "furniture showroom",
    "living room furniture",
    "bedroom furniture",
    "dining tables",
    "sofas",
    "interior styling",
    "Pune furniture",
  ],
  authors: [{ name: "Veloiz Studios", url: "https://veloiz.com" }],
  creator: "Veloiz Studios",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://hearthandgrain.veloiz.com",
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
      <body className="min-h-screen flex flex-col antialiased selection:bg-walnut selection:text-white">
        {children}
      </body>
    </html>
  );
}
