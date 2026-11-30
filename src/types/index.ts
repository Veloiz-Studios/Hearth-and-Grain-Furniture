export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  priceNote: string;
  image: string;
  lifestyleImage?: string;
  specifications?: ProductSpecification[];
  availabilityNote: string;
  featured?: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  image: string;
  collectionFilters: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  space: string;
  category: string;
  image: string;
  caption: string;
  featured?: boolean;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  subtitle: string;
  description: string;
  url: string;
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsappNumber: string; // e.g. "919876543210" or empty for demo prompt
    email: string;
    address: {
      showroom: string;
      area: string;
      city: string;
      pincode: string;
      full: string;
    };
    hours: {
      weekdays: string;
      weekends: string;
      note: string;
    };
  };
  socials: {
    instagram: string;
    facebook: string;
    pinterest: string;
    youtube?: string;
  };
  agency: {
    name: string;
    tagline: string;
    url: string;
  };
}
