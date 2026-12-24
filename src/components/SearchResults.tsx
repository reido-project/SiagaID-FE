import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { searchFacilities } from "../app/api/facilities/client";
import FacilityCard from "./FacilityCard";
import NearbyResults from "./NearbyResults";
import SearchBar from "./SearchBar";

export default async function SearchResults({ searchParams }: { searchParams: Promise<{ query?: string }> }) {
  const { query = "" } = await searchParams;
  const cari = query.trim();
  const hasil = cari
    ? await searchFacilities(cari).catch((error) => {
        console.error("API ERROR:", error);
        return null;
      })
    : null;
  const facilities = hasil?.facilities ?? [];

  return (
    <>
      <SearchBar query={query} />

      <section className="space-y-3">
        {!cari ? (
          <NearbyResults />
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Hasil pencarian</h2>
              <span className="rounded-lg bg-[#e6f2ed] px-2 py-1 text-xs font-bold text-[#14553f]">
                {facilities.length} instansi
              </span>
            </div>

            {!hasil && (
              <p className="rounded-xl border border-gray-200 bg-white p-4 text-sm">
                Gagal mengambil data. Coba lagi sebentar.
              </p>
            )}

            {hasil && facilities.length === 0 && (
              <p className="rounded-xl border border-gray-200 bg-white p-4 text-sm">
                Belum ada instansi yang cocok. Coba nama kota atau jenis layanan lain.
              </p>
            )}

            {facilities.map((f) => (
              <FacilityCard key={f.id} facility={f} />
            ))}
          </>
        )}

        <Link href="/chat" className="flex items-center gap-3 rounded-xl border border-[#cfe3da] bg-[#e6f2ed] p-3 md:p-5">
          <Sparkles size={18} />
          <span className="flex-1">
            <span className="block text-sm font-bold">Bingung memilih layanan?</span>
            <span className="block text-xs text-gray-600">Tanya Asisten AI untuk mencari kontak non-darurat.</span>
          </span>
          <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}
