"use client";

import Link from "next/link";
import { ChevronRight, Info, Sparkles } from "lucide-react";
import ChatForm from "../../../components/ChatForm";
import ChatMessages from "../../../components/ChatMessages";
import ChatSuggestions from "../../../components/ChatSuggestions";
import { useChat } from "@/src/hooks/useChat";

export default function AsistenPage() {
  const { pesan, loading, kirim } = useChat();

  return (
    <main className="flex w-full flex-col gap-4 px-5 py-6 text-[#10261f] md:h-[calc(100dvh-73px)] md:flex-row md:gap-6 md:px-10">
      <aside className="contents md:flex md:w-96 md:shrink-0 md:flex-col md:gap-4 md:overflow-y-auto">
        <div className="order-1 flex items-center gap-3 rounded-2xl bg-[#12302b] p-4 text-white">
          <span className="rounded-xl bg-white/10 p-3"><Sparkles size={22} /></span>
          <span className="flex-1">
            <span className="block text-lg font-bold">Asisten Siaga</span>
            <span className="block text-xs text-gray-300">Siap membantu untuk kontak non-darurat</span>
          </span>
          <span className="rounded-lg bg-[#cdeadd] px-2 py-1 text-xs font-bold text-[#12302b]">AI</span>
        </div>

        <ChatSuggestions onPick={kirim} disabled={loading} />

        <Link href="/search" className="order-5 flex items-center gap-3 rounded-xl border border-[#cfe3da] bg-[#e6f2ed] p-3 md:mt-auto">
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
        <ChatMessages pesan={pesan} loading={loading} />
        <ChatForm onSend={kirim} loading={loading} />
      </section>
    </main>
  );
}
