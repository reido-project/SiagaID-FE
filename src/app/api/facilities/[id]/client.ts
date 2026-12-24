import { request } from "../../request";
import type { Contact, Facility } from "../../types";

export async function getFacilityDetail(id: number) {
  const res = await request<{
    success: true;
    facility: Facility;
    contact: Contact[];
  }>(`/facilities/${id}`);
  return { facility: res.facility, contacts: res.contact };
}
