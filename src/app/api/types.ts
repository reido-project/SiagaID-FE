// Mengikuti tag json di Go
export type FacilityCategory = "Faskes" | "Polisi" | "Damkar"; // di response
export type CategoryParam = "faskes" | "polisi" | "damkar"; // di query

export interface Facility {
  id: number;
  category: FacilityCategory;
  name: string;
  address: string;
  district: { id: number; name: string };
  city: { id: number; name: string };
  contactTypes: string[];
  latitude: number;
  longitude: number;
  distanceKm?: number; // hanya dari /nearby
}

export interface Contact {
  id: number;
  type: string; // "Telepon" | "Whatsapp"
  price: string; // "Berbayar" | "Gratis"
  contact: string;
  lastVerified: string | null; // ISO 8601
}
