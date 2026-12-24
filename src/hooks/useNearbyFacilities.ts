import { useEffect, useState } from "react";
import { getNearbyFacility } from "../app/api/facilities/nearby/client";
import { ApiError } from "../app/api/request";
import type { Facility } from "../app/api/types";
import { useLocation } from "./useLocation";

type Status =
  | { tahap: "memuat" }
  | { tahap: "tanpa-lokasi" }
  | { tahap: "gagal" }
  | { tahap: "ada"; facilities: Facility[] };

export function useNearbyFacilities() {
  const { locate } = useLocation();
  const [status, setStatus] = useState<Status>({ tahap: "memuat" });

  useEffect(() => {
    let batal = false;
    (async () => {
      const lokasi = await locate().catch(() => null);
      if (!lokasi) {
        if (!batal) setStatus({ tahap: "tanpa-lokasi" });
        return;
      }
      const hasil = await Promise.allSettled(
        (["damkar", "faskes", "polisi"] as const).map((c) =>
          getNearbyFacility(c, lokasi.latitude, lokasi.longitude),
        ),
      );
      if (batal) return;
      const facilities = hasil.flatMap((h) => (h.status === "fulfilled" ? [h.value] : []));
      // 404 = kategori itu memang kosong; selain itu berarti request-nya gagal
      const rusak = hasil.some(
        (h) => h.status === "rejected" && !(h.reason instanceof ApiError && h.reason.status === 404),
      );
      setStatus(rusak && !facilities.length ? { tahap: "gagal" } : { tahap: "ada", facilities });
    })();
    return () => {
      batal = true;
    };
  }, [locate]);

  return status;
}
