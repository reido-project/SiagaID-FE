import { useAutoScroll } from "../hooks/useAutoScroll";
import type { Pesan } from "../hooks/useChat";
import FacilityCard from "./FacilityCard";

export default function ChatMessages({ pesan, loading }: { pesan: Pesan[]; loading: boolean }) {
  const ref = useAutoScroll<HTMLDivElement>(pesan.length > 0, pesan.length, loading);

  return (
    <div ref={ref} className="order-4 flex flex-col gap-3 md:min-h-0 md:flex-1 md:overflow-y-auto">
      <p className="rounded-xl border border-gray-200 bg-white p-3 text-sm md:max-w-2xl md:self-start">
        Halo! Saya bisa membantu menemukan nomor kontak ambulance, damkar, atau polisi di daerah Anda.
      </p>

      {pesan.map((p, i) => (
        <div key={i} className={`flex flex-col gap-2 ${p.dari === "user" ? "items-end" : "items-start"}`}>
          <p className={`max-w-md whitespace-pre-line rounded-xl p-3 text-sm md:max-w-2xl ${p.dari === "user" ? "bg-[#12302b] text-white" : "border border-gray-200 bg-white"}`}>
            {p.teks}
          </p>
          {p.hasil?.map((f) => (
            <FacilityCard key={f.id} facility={f} className="w-full max-w-md md:max-w-2xl" />
          ))}
        </div>
      ))}

      {loading && (
        <p className="max-w-md self-start rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-500">
          Sedang memproses...
        </p>
      )}
    </div>
  );
}
