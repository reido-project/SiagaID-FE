import { request } from "../../request";
import type { Facility } from "../../types";

export async function askAssistant(
  message: string,
  latitude: number,
  longitude: number,
) {
  return request<{ success: true; message: string; facilities: Facility[] }>(
    "/assistant/chat",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, latitude, longitude }),
    },
  );
}
