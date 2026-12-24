import { ExternalLink, MapPin } from "lucide-react";

export default function MapIllustration({ latitude, longitude, nama }: {
  latitude: number;
  longitude: number;
  nama: string;
}) {
  return (
    // Format resmi "Maps URLs": buka aplikasi Maps di HP dan memasang pin (bentuk /@lat,lng tidak).
    <a href={`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`}
      target="_blank" rel="noopener noreferrer" aria-label={`Buka lokasi ${nama} di Google Maps`}
      className="group relative block h-28 overflow-hidden rounded-2xl border border-gray-200 bg-[#e3ede8] shadow-sm transition hover:border-[#14553f] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14553f] md:h-64">
      <svg aria-hidden viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" fill="none"
        className="h-full w-full transition-transform duration-500 group-hover:scale-110">
        <path d="M14 14h62v36H14zM232 98h60v44h-60zM138 112h44v40h-44z" fill="#d3e4da" />
        <path d="M24 104h66v40H24z" fill="#cdeadd" />
        <path d="M300 -10 C262 40 312 90 262 170" stroke="#b9dde6" strokeWidth="16" />
        <path d="M-10 44 330 108M-10 132 330 26M80 -10 126 170M236 -10 196 170" stroke="#fff" strokeWidth="8" />
        <path d="M-10 84 330 66M180 -10 150 170" stroke="#fff" strokeWidth="3" />
      </svg>
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
        <span className="block rounded-full bg-[#b4232c] p-3 text-white shadow-lg ring-4 ring-white transition-transform group-hover:-translate-y-1">
          <MapPin size={22} />
        </span>
      </span>
      <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-bold text-[#14553f]">
        PETA ILUSTRASI
      </span>
      <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-[#14553f] px-3 py-2 text-xs font-bold text-white shadow">
        Buka di Google Maps <ExternalLink size={14} />
      </span>
    </a>
  );
}
