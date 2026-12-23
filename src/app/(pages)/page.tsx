import Link from "next/link";
import {
  Ambulance, ArrowRight, Flame, MapPin, Phone, Search, ShieldCheck, Sparkles,
} from "lucide-react";

const darurat = [
  { nomor: "112", label: "Darurat umum" },
  { nomor: "110", label: "Polisi" },
  { nomor: "113", label: "Pemadam kebakaran" },
  { nomor: "119", label: "Ambulance" },
];

const fitur = [
  { judul: "Ambulance", isi: "Temukan layanan medis di daerah Anda.", href: "/cari?layanan=ambulance", icon: Ambulance },
  { judul: "Pemadam Kebakaran", isi: "Kontak damkar untuk pemadaman dan evakuasi.", href: "/cari?layanan=damkar", icon: Flame },
  { judul: "Polisi", isi: "Kontak untuk keamanan dan pelaporan.", href: "/cari?layanan=polisi", icon: ShieldCheck },
  { judul: "Pencarian Wilayah", isi: "Cari layanan di kota atau kabupaten lain.", href: "/cari", icon: Search },
  { judul: "Asisten AI", isi: "Tanyakan kontak non-darurat lewat percakapan.", href: "/asisten", icon: Sparkles },
  { judul: "Lokasi Anda", isi: "Bandung, Jawa Barat", href: "/cari?q=bandung", icon: MapPin },
];

export default function Home() {
  return (
    <main className="w-full text-[#10261f]">
      {/* Hero */}
      <section className="bg-[#12302b] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="text-3xl font-bold leading-tight md:text-5xl">Bantuan dalam jangkauan.</h1>
            <p className="mt-4 max-w-md text-sm text-gray-300 md:text-base">
              Temukan kontak layanan publik di kota atau kabupaten Anda.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="tel:112" className="flex items-center justify-center gap-2 rounded-lg bg-[#b4232c] px-6 py-3 text-sm font-bold">
                <Phone size={16} /> Hubungi Darurat 112
              </a>
              <Link href="/cari" className="flex items-center justify-center gap-2 text-sm font-semibold">
                Cari kontak terdekat <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Ilustrasi */}
          <div aria-hidden className="relative hidden rounded-2xl border border-white/10 bg-white/5 p-5 md:block">
            <div className="h-8 rounded-full bg-white/10" />
            {[Ambulance, Flame, ShieldCheck].map((Icon, n) => (
              <div key={n} className="mt-4 flex items-center gap-4 rounded-xl bg-white/10 p-4">
                <Icon size={28} />
                <div className="flex-1 space-y-2">
                  <div className="h-2 w-2/3 rounded bg-white/40" />
                  <div className="h-2 w-1/3 rounded bg-white/20" />
                </div>
              </div>
            ))}
            <span className="absolute -bottom-5 -right-5 rounded-2xl bg-[#ffd97d] p-5 text-[#12302b]">
              <Phone size={32} />
            </span>
          </div>
        </div>
      </section>

      {/* Nomor penting */}
      <section className="bg-[#e6f2ed]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4">
          {darurat.map((d) => (
            <a key={d.nomor} href={`tel:${d.nomor}`}>
              <span className="block text-3xl font-bold">{d.nomor}</span>
              <span className="text-xs text-gray-600">{d.label}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Kartu layanan */}
      <section className="mx-auto max-w-6xl px-5 py-10 md:py-16">
        <h2 className="mx-auto max-w-sm text-center text-2xl font-bold">
          Cari Bantuan Lebih Mudah Dengan Siaga ID
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {fitur.map(({ judul, isi, href, icon: Icon }) => (
            <Link key={judul} href={href} className="rounded-lg border border-transparent bg-white p-6 hover:border-[#14553f]">
              <span className="inline-block rounded-md bg-[#14553f] p-2 text-white"><Icon size={18} /></span>
              <h3 className="mt-4 font-semibold">{judul}</h3>
              <p className="mt-2 text-sm text-gray-500">{isi}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}