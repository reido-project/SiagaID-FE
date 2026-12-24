import { request } from "../request";
import type { Facility } from "../types";

export async function searchFacilities(query = "", signal?: AbortSignal) {
  const params = new URLSearchParams({ query });
  const res = await request<{ success: true; data: Facility[]; total: number }>(
    `/facilities?${params}`,
    { signal },
  );
  return { facilities: res.data, total: res.total };
}
