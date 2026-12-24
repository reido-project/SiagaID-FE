import { ArrowRight } from "lucide-react";

const saran = [
  "Cari nomor Damkar terdekat",
  "Nomor ambulance Kota Bandung",
  "Nomor polisi Kabupaten Bogor",
];

export default function ChatSuggestions({ onPick, disabled }: { onPick: (teks: string) => void; disabled: boolean }) {
  return (
    <div className="order-3 flex flex-col items-start gap-2 md:items-stretch">
      <h2 className="mb-1 text-sm font-bold">Coba tanyakan</h2>
      {saran.map((s) => (
        <button key={s} type="button" onClick={() => onPick(s)} disabled={disabled}
          className="flex items-center gap-2 rounded-xl border border-[#cfe3da] bg-[#e6f2ed] px-3 py-2 text-left text-xs font-semibold text-[#14553f] transition-colors enabled:hover:border-[#14553f] enabled:hover:bg-[#cdeadd] disabled:opacity-50 md:justify-between md:py-3">
          {s} <ArrowRight size={14} />
        </button>
      ))}
    </div>
  );
}
