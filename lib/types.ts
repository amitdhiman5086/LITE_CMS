export interface Service {
  _id?: string;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryItem {
  _id?: string;
  imageUrl: string;
  publicId?: string;
  caption: string;
}

export interface Stat {
  _id?: string;
  number: string;
  label: string;
}

export interface SiteContent {
  brand: {
    name: string;
    logo: string;
    logoPublicId?: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    backgroundImage: string;
    backgroundPublicId?: string;
  };
  about: {
    title: string;
    text: string;
    image: string;
    imagePublicId?: string;
    stats: Stat[];
  };
  services: Service[];
  gallery: GalleryItem[];
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  map: {
    lat: number;
    lng: number;
  };
}

export type Section = "brand" | "hero" | "about" | "services" | "gallery" | "contact" | "map";
