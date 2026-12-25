
import {
  Ambulance,
  ArrowRight,
  Flame,
  Phone,
  ShieldCheck,
} from "lucide-react";

import NearbyLink from "./NearbyLink";

export default function Hero() {
  const services = [
    {
      icon: Ambulance,
      title: "Ambulans",
      description: "Bantuan medis darurat.",
    },
    {
      icon: Flame,
      title: "Pemadam Kebakaran",
      description: "Penanganan kebakaran dan evakuasi.",
    },
    {
      icon: ShieldCheck,
      title: "Polisi",
      description: "Keamanan dan bantuan masyarakat.",
    },
  ];

  return (
    <section className="bg-[#12302b] text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:py-20">

        {/* Bagian Kiri */}
        <div className="w-full">
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            Bantuan dalam jangkauan.
          </h1>

          <p className="mt-4 max-w-md text-sm text-gray-300 md:text-base">
            Temukan kontak layanan publik di kota atau kabupaten Anda.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="tel:112"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#b4232c] px-6 py-3 text-sm font-bold"
            >
              <Phone size={16} />
              Hubungi Darurat 112
            </a>

            <NearbyLink
              target="kota"
              className="flex items-center justify-center gap-2 text-sm font-semibold"
            >
              Cari kontak terdekat
              <ArrowRight size={16} />
            </NearbyLink>
          </div>
        </div>

        {/* Bagian Kanan - Ilustrasi */}
        <div
          aria-hidden="true"
          className="relative hidden w-full rounded-2xl border border-white/10 bg-white/5 p-5 md:block"
        >
          {/* Header */}
          <div className="flex h-8 items-center rounded-full bg-white/10 px-4">
            <span className="text-xs font-semibold tracking-wider text-gray-300">
              LAYANAN PUBLIK SIAGA ID
            </span>
          </div>

          {/* Daftar Layanan */}
          {services.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="mt-4 flex items-center gap-4 rounded-xl bg-white/10 p-4"
            >
              <Icon size={28} className="shrink-0" />

              <div className="flex-1 space-y-1">
                <p className="text-sm font-semibold">
                  {title}
                </p>

                <p className="text-xs text-gray-400">
                  {description}
                </p>
              </div>
            </div>
          ))}

          {/* Ikon Telepon */}
          <span className="absolute -bottom-5 -right-5 rounded-2xl bg-[#ffd97d] p-5 text-[#12302b]">
            <Phone size={32} />
          </span>
        </div>

      </div>
    </section>
  );
}
