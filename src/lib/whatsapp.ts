import { siteConfig } from "@/config/site";

export function isWhatsAppConfigured(): boolean {
  const num = siteConfig.contact.whatsappNumber?.trim();
  // Valid if it contains at least 10 digits and is not all zeroes
  return Boolean(num && num.length >= 10 && !/^0+$/.test(num));
}

export function getWhatsAppUrl(message: string): string {
  const number = siteConfig.contact.whatsappNumber?.replace(/[^0-9]/g, "") || "";
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encodedText}`;
}

export function getProductInquiryMessage(productName: string): string {
  return `Hello, I'm interested in the ${productName}. Could you please share more details and pricing?`;
}

export function getGeneralInquiryMessage(): string {
  return `Hello, I would like to enquire about your furniture collections and showroom visit.`;
}

export function handleWhatsAppClick(
  message: string,
  onUnconfigured?: () => void
): void {
  if (isWhatsAppConfigured()) {
    const url = getWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  } else {
    if (onUnconfigured) {
      onUnconfigured();
    } else {
      alert(
        "Demo Mode: Business WhatsApp number has not been configured in `src/config/site.ts`. Please add your showroom WhatsApp digits to enable live messaging."
      );
    }
  }
}
