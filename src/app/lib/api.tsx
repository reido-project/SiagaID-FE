// Ganti sesuai alamat backend Anda
export const BASE_URL = "/api-backend";

// ---------- Tipe (mengikuti tag json di Go) ----------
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

// ---------- Fetch wrapper ----------
export class ApiError extends Error {
  status: number;
  errors?: unknown; // detail validasi dari nvtval

  constructor(status: number, message: string, errors?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, init);
  const body = await res.json().catch(() => null);

  if (!res.ok || !body?.success) {
    const message =
      typeof body?.message === "string"
        ? body.message
        : `Request gagal (${res.status})`;
    throw new ApiError(res.status, message, body?.errors);
  }

  return body as T;
}

// ---------- Endpoint ----------
export async function searchFacilities(query = "", signal?: AbortSignal) {
  const params = new URLSearchParams({ query });
  const res = await request<{ success: true; data: Facility[]; total: number }>(
    `/facilities?${params}`,
    { signal },
  );
  return { facilities: res.data, total: res.total };
}

export async function getNearbyFacility(
  category: CategoryParam,
  latitude: number,
  longitude: number,
): Promise<Facility> {
  const params = new URLSearchParams({
    category,
    latitude: String(latitude),
    longitude: String(longitude),
  });
  const res = await request<{ success: true; data: Facility }>(
    `/facilities/nearby?${params}`,
  );
  return res.data;
}

export async function getFacilityDetail(id: number) {
  const res = await request<{
    success: true;
    facility: Facility;
    contact: Contact[];
  }>(`/facilities/${id}`);
  return { facility: res.facility, contacts: res.contact };
}