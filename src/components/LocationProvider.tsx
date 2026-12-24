"use client";

import {
  createContext, useCallback, useEffect, useRef, useState, type ReactNode,
} from "react";

export type Lokasi = {
  latitude: number;
  longitude: number;
  source: "gps" | "ip"; // "ip" = perkiraan kasar
  city?: string; // hanya dari IP
};

type LocationState = {
  lokasi: Lokasi | null;
  loading: boolean;
  locate: () => Promise<Lokasi>;
};

export const LocationContext = createContext<LocationState | null>(null);

function fromGps() {
  return new Promise<Lokasi>((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("Geolocation tidak didukung"));
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        resolve({ latitude: coords.latitude, longitude: coords.longitude, source: "gps" }),
      reject,
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  });
}

// Dipanggil langsung dari browser, supaya yang terbaca IP user, bukan IP server.
async function fromIp(): Promise<Lokasi> {
  const res = await fetch("https://get.geojs.io/v1/ip/geo.json", {
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`GeoJS ${res.status}`);
  const data = await res.json();
  const latitude = parseFloat(data.latitude); // GeoJS mengirim string
  const longitude = parseFloat(data.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error("Lokasi IP tidak tersedia");
  }
  return { latitude, longitude, source: "ip", city: data.city };
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const [lokasi, setLokasi] = useState<Lokasi | null>(null);
  const [loading, setLoading] = useState(true);
  const pending = useRef<Promise<Lokasi> | null>(null);
  const ipCache = useRef<Lokasi | null>(null);

  // GPS selalu dicoba dulu, jadi izin yang diberikan belakangan tetap terpakai.
  const locate = useCallback(() => {
    pending.current ??= (async () => {
      setLoading(true);
      try {
        const hasil = await fromGps().catch(
          async () => (ipCache.current ??= await fromIp()),
        );
        setLokasi(hasil);
        return hasil;
      } finally {
        setLoading(false);
        pending.current = null;
      }
    })();
    return pending.current;
  }, []);

  useEffect(() => {
    locate().catch((error) => console.error("LOKASI ERROR:", error));
  }, [locate]);

  return (
    <LocationContext.Provider value={{ lokasi, loading, locate }}>
      {children}
    </LocationContext.Provider>
  );
}
