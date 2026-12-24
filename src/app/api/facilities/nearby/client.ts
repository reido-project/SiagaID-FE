import { request } from "../../request";
import type { CategoryParam, Facility } from "../../types";

// Request yang sama dan masih berjalan dipakai bersama (Strict Mode menjalankan effect 2x).
const berjalan = new Map<string, Promise<Facility>>();

export function getNearbyFacility(
  category: CategoryParam,
  latitude: number,
  longitude: number,
): Promise<Facility> {
  const params = new URLSearchParams({
    category,
    latitude: String(latitude),
    longitude: String(longitude),
  });
  const path = `/facilities/nearby?${params}`;
  let hasil = berjalan.get(path);
  if (!hasil) {
    hasil = request<{ success: true; data: Facility }>(path)
      .then((res) => res.data)
      .finally(() => berjalan.delete(path));
    berjalan.set(path, hasil);
  }
  return hasil;
}
