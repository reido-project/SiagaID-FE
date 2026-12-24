import { Suspense } from "react";
import SearchResults from "../../../components/SearchResults";

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  return (
    <main className="flex w-full flex-col gap-4 px-5 py-5 text-[#10261f] md:px-10 md:pb-8 md:pt-5">
      <div className="md:sticky md:top-18.25 md:z-10 md:-mx-10 md:bg-[#F6F8F7] md:px-10 md:py-3">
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
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
