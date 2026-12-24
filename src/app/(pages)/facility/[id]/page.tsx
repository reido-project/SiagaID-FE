import { Suspense } from "react";
import BackButton from "../../../../components/BackButton";
import FacilityDetail from "../../../../components/FacilityDetail";

export default function FacilityPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-5 text-[#10261f] md:px-10 md:py-8">
      <BackButton />
      <Suspense
        fallback={
          <p className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-500">
            Memuat detail...
          </p>
        }
      >
        <FacilityDetail params={params} />
      </Suspense>
    </main>
  );
}
