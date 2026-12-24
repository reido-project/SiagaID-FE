import Link from "next/link";
import { ArrowRight, Flame, MapPin } from "lucide-react";
import type { Facility } from "../app/api/types";

export default function FacilityCard({ facility: f, className = "" }: { facility: Facility; className?: string }) {
  return (
    <div className={`space-y-3 rounded-xl border border-gray-200 bg-white p-3 md:p-5 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="rounded-lg bg-[#fbece6] p-2.5 text-[#a8381f]"><Flame size={20} /></span>
        <span>
          <span className="block text-sm font-bold">{f.name}</span>
          <span className="block text-xs text-gray-500">{f.district.name}, {f.city.name}</span>
        </span>
      </div>
      <p className="flex items-center gap-2 text-xs text-gray-500">
        <MapPin size={14} /> {f.address}
      </p>
      <div className="flex items-center justify-between text-xs">
        <span>
          <span className="block font-bold text-[#a8381f]">{f.category}</span>
          <span className="text-gray-500">{f.contactTypes.join(" · ")}</span>
        </span>
        <Link href={`/facility/${f.id}`}
          className="flex items-center gap-2 rounded-lg bg-[#e6f2ed] px-4 py-2 font-bold text-[#14553f] hover:bg-[#cdeadd]">
          <ArrowRight size={14} /> Lihat Detail
        </Link>
      </div>
    </div>
  );
}
