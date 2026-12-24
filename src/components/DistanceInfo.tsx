"use client";

import { Navigation } from "lucide-react";
import { useDistance } from "../hooks/useDistance";

export default function DistanceInfo({ latitude, longitude }: { latitude: number; longitude: number }) {
  const jarak = useDistance(latitude, longitude);
  if (!jarak) return null;
  return (
    <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-[#cdeadd]">
      <Navigation size={14} />
      Sekitar {jarak.km.toLocaleString("id-ID", { maximumFractionDigits: 1 })} km dari lokasi Anda
      {jarak.perkiraan && " (perkiraan kasar)"}
    </p>
  );
}
