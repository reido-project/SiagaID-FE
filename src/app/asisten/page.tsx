"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Flame, Info, MapPin, Send, Sparkles } from "lucide-react";
import { searchFacilities } from "../lib/api";

type Pesan = { dari: "user" | "asisten"; teks: string; hasil?: boolean };

const saran = [
  "Cari nomor Damkar terdekat",
  "Nomor ambulance Kota Bandung",
  "Nomor polisi Kabupaten Bogor",
];

export default function AsistenPage() {
  const [pesan, setPesan] = useState<Pesan[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function kirim(teks: string) {
    if (!teks.trim() || loading) return;

    setPesan((lama) => [...lama, { dari: "user", teks }]);
    setInput("");
    setLoading(true);

    try {
      const data = await searchFacilities(teks);
      console.log("HASIL API searchFacilities:", data);

      setPesan((lama) => [
        ...lama,
        {
          dari: "asisten",
          teks: "Berhasil terhubung ke API. Cek Console (F12) untuk melihat struktur datanya.",
          hasil: true,
        },
      ]);
    } catch (error) {
      console.error("API ERROR:", error);
      setPesan((lama) => [
        ...lama,
        {
          dari: "asisten",
          teks: "Gagal mengambil data dari API. Cek Console (F12) untuk detail error.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    kirim(input);
  }

  return (
    <main className="flex w-full flex-col gap-4 px-5 py-6 text-[#10261f] md:h-[calc(100dvh-67px)] md:flex-row md:gap-6 md:px-10">
      {/* Panel kiri di website; "contents" membuat isinya menyatu di HP */}
      <aside className="contents md:flex md:w-96 md:shrink-0 md:flex-col md:gap-4 md:overflow-y-auto">
        <div className="order-1 flex items-center gap-3 rounded-2xl bg-[#12302b] p-4 text-white">
          <span className="rounded-xl bg-white/10 p-3"><Sparkles size={22} /></span>
          <span className="flex-1">
            <span className="block text-lg font-bold">Asisten Siaga</span>
            <span className="block text-xs text-gray-300">Siap membantu untuk kontak non-darurat</span>
          </span>
          <span className="rounded-lg bg-[#cdeadd] px-2 py-1 text-xs font-bold text-[#12302b]">AI</span>
        </div>

        <div className="order-3 flex flex-col items-start gap-2 md:items-stretch">
          <h2 className="mb-1 text-sm font-bold">Coba tanyakan</h2>
          {saran.map((s) => (
            <button key={s} type="button" onClick={() => kirim(s)} disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-[#cfe3da] bg-[#e6f2ed] px-3 py-2 text-left text-xs font-semibold text-[#14553f] disabled:opacity-50 md:justify-between md:py-3">
              {s} <ArrowRight size={14} />
            </button>
          ))}
        </div>

        <Link href="/cari" className="order-5 flex items-center gap-3 rounded-xl border border-[#cfe3da] bg-[#e6f2ed] p-3 md:mt-auto">
          <Info size={18} />
          <span className="flex-1 text-xs">
            <span className="block font-bold">Tidak menemukan yang Anda cari?</span>
            Buka pencarian manual
          </span>
          <ChevronRight size={16} />
        </Link>
      </aside>

      {/* Area chat */}
      <section className="contents md:flex md:min-w-0 md:flex-1 md:flex-col md:gap-3 md:rounded-2xl md:border md:border-gray-200 md:bg-white md:p-5">
        <p className="order-2 rounded-xl border border-gray-200 bg-white p-3 text-sm md:max-w-2xl">
          Halo! Saya bisa membantu menemukan nomor kontak ambulance, damkar, atau polisi di daerah Anda.
        </p>

        <div className="order-4 flex flex-col gap-3 md:min-h-0 md:flex-1 md:overflow-y-auto">
          {pesan.map((p, i) => (
            <div key={i} className={`flex flex-col gap-2 ${p.dari === "user" ? "items-end" : "items-start"}`}>
              <p className={`max-w-md rounded-xl p-3 text-sm md:max-w-2xl ${p.dari === "user" ? "bg-[#12302b] text-white" : "border border-gray-200 bg-white"}`}>
                {p.teks}
              </p>

              {p.hasil && (
                <div className="w-full max-w-md space-y-3 rounded-xl border border-gray-200 bg-white p-4 md:max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-[#fbece6] p-2.5 text-[#a8381f]"><Flame size={20} /></span>
                    <span>
                      <span className="block font-bold">Damkar Kota Bandung</span>
                      <span className="block text-xs text-gray-500">Kota Bandung, Jawa Barat</span>
                    </span>
                  </div>
                  <p className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin size={14} /> Jl. Sukabumi No. 17, Kacapiring
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span>Telepon · WhatsApp</span>
                    <Link href="/cari?layanan=damkar" className="rounded-lg bg-[#e6f2ed] px-4 py-2 font-bold text-[#14553f]">
                      Lihat Detail
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}

          {loading && (
            <p className="max-w-md self-start rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-500">
              Mencari data...
            </p>
          )}
        </div>

        <div className="order-6 space-y-2">
          <form onSubmit={submit} className="flex gap-2 rounded-xl border border-gray-200 bg-white p-2">
            <input value={input} onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaan Anda..." aria-label="Pertanyaan"
              disabled={loading}
              className="min-w-0 flex-1 px-2 text-sm outline-none" />
            <button type="submit" aria-label="Kirim" disabled={loading}
              className="rounded-lg bg-[#14553f] p-2.5 text-white disabled:opacity-50">
              <Send size={18} />
            </button>
          </form>
          <p className="text-xs text-gray-500">
            Hasil diambil dari API direktori. Asisten tidak memberikan nomor baru.
          </p>
        </div>
      </section>
    </main>
  );
}