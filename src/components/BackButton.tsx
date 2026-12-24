"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackButton() {
  const router = useRouter();
  return (
    <button type="button"
      onClick={() => (window.history.length > 1 ? router.back() : router.push("/search"))}
      className="flex items-center gap-2 self-start text-sm font-bold text-[#14553f] hover:underline">
      <ArrowLeft size={18} /> Kembali
    </button>
  );
}
