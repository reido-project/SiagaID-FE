import { useState } from "react";
import { useRouter } from "next/navigation";
import { getNearbyFacility } from "../app/api/facilities/nearby/client";
import type { CategoryParam } from "../app/api/types";
import { useLocation } from "./useLocation";

// "kota" = buka pencarian di kota user; selain itu = buka detail fasilitas terdekat.
export function useNearbyRedirect(target: CategoryParam | "kota") {
  const router = useRouter();
  const { locate } = useLocation();
  const [mencari, setMencari] = useState(false);

  async function buka() {
    if (mencari) return;
    setMencari(true);
    try {
      const { latitude, longitude } = await locate();
      // GPS tidak memberi nama kota, jadi diambil dari faskes terdekat (datanya pasti cocok dengan search).
      const f = await getNearbyFacility(target === "kota" ? "faskes" : target, latitude, longitude);
      router.push(
        target === "kota"
          ? `/search?${new URLSearchParams({ query: f.city.name })}`
          : `/facility/${f.id}`,
      );
    } catch (error) {
      console.error("NEARBY ERROR:", error);
      router.push("/search");
    } finally {
      setMencari(false);
    }
  }

  return { mencari, buka };
}
