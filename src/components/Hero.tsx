import { Ambulance, ArrowRight, Flame, Phone, ShieldCheck } from "lucide-react";
import NearbyLink from "./NearbyLink";

export default function Hero() {
  return (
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
            <NearbyLink target="kota" className="flex items-center justify-center gap-2 text-sm font-semibold">
              Cari kontak terdekat <ArrowRight size={16} />
            </NearbyLink>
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
  );
}
