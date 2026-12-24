import Link from "next/link";
import { Ambulance, Flame, Search, ShieldCheck, Sparkles } from "lucide-react";
import LocationCard from "./LocationCard";
import NearbyLink from "./NearbyLink";

const fitur = [
  { judul: "Ambulance", isi: "Temukan layanan medis di daerah Anda.", target: "faskes" as const, icon: Ambulance },
  { judul: "Pemadam Kebakaran", isi: "Kontak damkar untuk pemadaman dan evakuasi.", target: "damkar" as const, icon: Flame },
  { judul: "Polisi", isi: "Kontak untuk keamanan dan pelaporan.", target: "polisi" as const, icon: ShieldCheck },
  { judul: "Pencarian Wilayah", isi: "Cari layanan di kota atau kabupaten lain.", href: "/search", icon: Search },
  { judul: "Asisten AI", isi: "Tanyakan kontak non-darurat lewat percakapan.", href: "/chat", icon: Sparkles },
];

export default function ServiceGrid() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-10 md:py-16">
      <h2 className="mx-auto max-w-sm text-center text-2xl font-bold">
        Cari Bantuan Lebih Mudah Dengan Siaga ID
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {fitur.map(({ judul, isi, href, target, icon: Icon }) => {
          const kelas = "rounded-lg border border-transparent bg-white p-6 hover:border-[#14553f]";
          const konten = (
            <>
              <span className="inline-block rounded-md bg-[#14553f] p-2 text-white"><Icon size={18} /></span>
              <h3 className="mt-4 font-semibold">{judul}</h3>
              <p className="mt-2 text-sm text-gray-500">{isi}</p>
            </>
          );
          return target ? (
            <NearbyLink key={judul} target={target} className={kelas}>{konten}</NearbyLink>
          ) : (
            <Link key={judul} href={href!} className={kelas}>{konten}</Link>
          );
        })}
        <LocationCard />
      </div>
    </section>
  );
}
