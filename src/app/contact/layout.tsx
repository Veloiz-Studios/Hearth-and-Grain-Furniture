import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us & Showroom Location | Pune",
  description:
    "Visit our furniture showroom on Senapati Bapat Road, Pune. Connect for custom furniture inquiries, dimensions, and WhatsApp consultations.",
  openGraph: {
    title: "Contact & Showroom | Hearth & Grain Furniture",
    description:
      "Get in touch with our furniture design consultants or visit our Pune showroom.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
