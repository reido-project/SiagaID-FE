import { notFound } from "next/navigation";
import { Ambulance, Flame, MapPin, ShieldCheck } from "lucide-react";
import { getFacilityDetail } from "../app/api/facilities/[id]/client";
import { ApiError } from "../app/api/request";
import ContactList from "./ContactList";
import DistanceInfo from "./DistanceInfo";
import MapIllustration from "./MapIllustration";

const kategori = {
  Faskes: { label: "Fasilitas Kesehatan", icon: Ambulance },
  Polisi: { label: "Kepolisian", icon: ShieldCheck },
  Damkar: { label: "Pemadam Kebakaran", icon: Flame },
};

export default async function FacilityDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const data = await getFacilityDetail(Number(id)).catch((error) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    console.error("API ERROR:", error);
    return null;
  });
  if (!data) {
    return (
      <p className="rounded-xl border border-gray-200 bg-white p-4 text-sm">
        Gagal mengambil data. Coba lagi sebentar, atau hubungi <a href="tel:112" className="font-bold underline">112</a> jika darurat.
      </p>
    );
  }

  const { facility: f, contacts } = data;
  const { label, icon: Icon } = kategori[f.category];
  return (
    <div className="grid gap-4 md:grid-cols-2 md:items-start md:gap-6">
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-2xl bg-[#12302b] p-4 text-white shadow-sm md:p-6">
          {/* ikon besar samar sebagai hiasan */}
          <Icon aria-hidden size={140} className="absolute -bottom-6 -right-6 text-white/5" />
          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-white/10 p-2 md:p-3"><Icon size={22} /></span>
              <span className="rounded-md bg-[#ffd97d] px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-[#12302b]">
                {label}
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold md:mt-4 md:text-3xl">{f.name}</h1>
            <p className="mt-2 flex items-start gap-2 text-sm text-gray-300">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              {f.address}, {f.district.name}, {f.city.name}
            </p>
            <DistanceInfo latitude={f.latitude} longitude={f.longitude} />
          </div>
        </div>
        <MapIllustration latitude={f.latitude} longitude={f.longitude} nama={f.name} />
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:p-6">
        <ContactList contacts={contacts} />
      </div>
    </div>
  );
}
