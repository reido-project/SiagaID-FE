import { Search } from "lucide-react";

export default function SearchBar({ query }: { query: string }) {
  return (
    <div className="sticky top-17.25 z-10 -mx-5 bg-[#F6F8F7] px-5 py-2 md:top-43.25 md:-mx-10 md:px-10">
      <form action="/search" className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-sm">
        <label className="flex min-w-0 flex-1 px-2 py-2">
          <input key={query} name="query" defaultValue={query} aria-label="Cari instansi atau wilayah"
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
  );
}
