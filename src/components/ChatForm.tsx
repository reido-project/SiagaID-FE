import { FormEvent, useState } from "react";
import { Send } from "lucide-react";

export default function ChatForm({ onSend, loading }: { onSend: (teks: string) => void; loading: boolean }) {
  const [input, setInput] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  }

  return (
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
  );
}
