import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Flame, MapPin, Search, Sparkles } from "lucide-react";

// DATA DUMMY untuk tes tampilan, bukan kontak asli
const daftarLayanan = [
  { layanan: "damkar", jenis: "Damkar" },
  { layanan: "ambulance", jenis: "Ambulance" },
  { layanan: "polisi", jenis: "Polisi" },
];

const daftarWilayah = ["Kota Bandung", "Kabupaten Bandung", "Kota Cimahi", "Kabupaten Bogor"];

const instansi = daftarLayanan.flatMap(({ layanan, jenis }) =>
  daftarWilayah.map((daerah, n) => ({
    slug: `${layanan}-${daerah.toLowerCase().replace(" ", "-")}`,
    layanan,
    jenis,
    nama: `${jenis} ${daerah}`,
    wilayah: `${daerah}, Jawa Barat`,
    alamat: `Jl. Contoh No. ${n + 1}`,
  }))
);

type CariSearchParams = Promise<{ q?: string; layanan?: string }>;

async function CariContent({ searchParams }: { searchParams: CariSearchParams }) {
  const { q = "", layanan = "" } = await searchParams;
  const kata = q.toLowerCase().split(/\s+/).filter(Boolean);

  const hasil = instansi.filter((i) => {
    const teks = `${i.nama} ${i.wilayah}`.toLowerCase();
    return (!layanan || i.layanan === layanan) && kata.every((k) => teks.includes(k));
  });

  return (
    <>
      {/* Search bar: sticky */}
      <div className="sticky top-[69px] z-10 -mx-5 bg-[#F6F8F7] px-5 py-2 md:top-0 md:-mx-10 md:px-10">
        <form action="/cari" className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-sm">
          <label className="flex min-w-0 flex-1 px-2 py-2">
            <input name="q" defaultValue={q} aria-label="Cari instansi atau wilayah"
              placeholder="Cari instansi atau kota/kabupaten..."
              className="min-w-0 flex-1 text-sm outline-none" />
          </label>
          <button type="submit" aria-label="Cari layanan"
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#249b66] p-3 text-sm font-bold text-white hover:bg-[#1d8255] md:px-5">
                <Search size={16} />
                <span className="hidden md:inline">Cari</span>
          </button>
        </form>
      </div>

      {/* Hasil pencarian */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Hasil pencarian</h2>
          <span className="rounded-lg bg-[#e6f2ed] px-2 py-1 text-xs font-bold text-[#14553f]">
            {hasil.length} instansi
          </span>
        </div>

        {hasil.length === 0 && (
          <p className="rounded-xl border border-gray-200 bg-white p-4 text-sm">
            Belum ada instansi yang cocok. Coba nama kota atau jenis layanan lain.
          </p>
        )}

        {hasil.map((i) => (
          <div key={i.slug} className="space-y-3 rounded-xl border border-gray-200 bg-white p-3 md:p-5">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-[#fbece6] p-2.5 text-[#a8381f]"><Flame size={20} /></span>
              <span>
                <span className="block text-sm font-bold">{i.nama}</span>
                <span className="block text-xs text-gray-500">{i.wilayah}</span>
              </span>
            </div>
            <p className="flex items-center gap-2 text-xs text-gray-500">
              <MapPin size={14} /> {i.alamat}
            </p>
            <div className="flex items-center justify-between text-xs">
              <span>
                <span className="block font-bold text-[#a8381f]">{i.jenis}</span>
                <span className="text-gray-500">Telepon · WhatsApp</span>
              </span>
              <Link href={`/cari/${i.slug}`}
                className="flex items-center gap-2 rounded-lg bg-[#e6f2ed] px-4 py-2 font-bold text-[#14553f]">
                <ArrowRight size={14} /> Lihat Detail
              </Link>
            </div>
          </div>
        ))}

        <Link href="/asisten" className="flex items-center gap-3 rounded-xl border border-[#cfe3da] bg-[#e6f2ed] p-3 md:p-5">
          <Sparkles size={18} />
          <span className="flex-1">
            <span className="block text-sm font-bold">Bingung memilih layanan?</span>
            <span className="block text-xs text-gray-600">Tanya Asisten AI untuk mencari kontak non-darurat.</span>
          </span>
          <ArrowRight size={16} />
        </Link>

        <p className="text-xs text-gray-500">
          Data lokal pada demo ini hanya contoh, bukan daftar kontak terverifikasi.
        </p>
      </section>
    </>
  );
}

export default function CariPage({
  searchParams,
}: {
  searchParams: CariSearchParams;
}) {
  return (
    <main className="flex w-full flex-col gap-4 px-5 py-5 text-[#10261f] md:px-10 md:py-8">
      {/* Judul: ikut ter-scroll */}
      <div>
        <p className="text-xs font-bold tracking-widest text-[#14553f]">DIREKTORI LAYANAN</p>
        <h1 className="mt-1 text-2xl font-bold">Cari kontak layanan</h1>
        <p className="mt-1 text-sm text-gray-500">Pilih instansi dan wilayah untuk melihat kontak lokal.</p>
      </div>

      <Suspense
        fallback={
          <p className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-500">
            Memuat hasil pencarian...
          </p>
        }
      >
        <CariContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}