export interface PGListing {
  id: string;
  name: string;
  description: string;
  location: string;
  price: number;
  gender: 'male' | 'female' | 'unisex';
  rating: number;
  amenities: string[];
  images: string[];
  isVerified: boolean;
  isFavorite: boolean;
  isNew: boolean;
  featured: boolean;
  depositMonths: number;
  rules: {
    name: string;
    allowed: boolean;
  }[];
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}