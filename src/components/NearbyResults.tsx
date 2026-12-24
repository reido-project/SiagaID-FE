"use client";

import { useNearbyFacilities } from "../hooks/useNearbyFacilities";
import FacilityCard from "./FacilityCard";

const kotak = "rounded-xl border border-gray-200 bg-white p-4 text-sm";

export default function NearbyResults() {
  const status = useNearbyFacilities();

  if (status.tahap === "tanpa-lokasi") return null;
  if (status.tahap === "memuat") return <p className={`${kotak} text-gray-500`}>Mencari layanan terdekat...</p>;
  if (status.tahap === "gagal") return <p className={kotak}>Gagal mengambil data. Coba lagi sebentar.</p>;
  if (!status.facilities.length) return null;

  return (
    <>
      <h2 className="text-xl font-bold">Layanan di dekat Anda</h2>
      {status.facilities.map((f) => (
        <FacilityCard key={f.id} facility={f} />
      ))}
    </>
  );
}
