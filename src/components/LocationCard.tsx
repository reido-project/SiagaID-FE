"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { useLocation } from "../hooks/useLocation";

export default function LocationCard() {
  const { lokasi, loading, locate } = useLocation();

  let isi = "Lokasi tidak tersedia.";
  if (loading) isi = "Mencari lokasi...";
  else if (lokasi?.source === "gps") {
    isi = `GPS aktif (${lokasi.latitude.toFixed(4)}, ${lokasi.longitude.toFixed(4)})`;
  } else if (lokasi) {
    isi = `Perkiraan dari internet: ${lokasi.city ?? "tidak diketahui"}`;
  }

  return (
    <div className="rounded-lg bg-white p-6">
      <span className="inline-block rounded-md bg-[#14553f] p-2 text-white"><MapPin size={18} /></span>
      <h3 className="mt-4 font-semibold">Lokasi Anda</h3>
      <p className="mt-2 text-sm text-gray-500">{isi}</p>
      <div className="mt-3 flex gap-4 text-sm font-semibold text-[#14553f]">
        {!loading && lokasi?.source !== "gps" && (
          <button type="button" onClick={() => locate().catch(console.error)}>
            Coba lagi
          </button>
        )}
        {lokasi?.city && lokasi.source === "ip" && (
          <Link href={`/search?${new URLSearchParams({ query: lokasi.city })}`}>
            Cari di {lokasi.city}
          </Link>
        )}
      </div>
    </div>
  );
}
