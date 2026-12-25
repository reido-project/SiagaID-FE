"use client";

import { useEffect, useState } from "react";

type Bahasa = "id" | "en";

// supaya <T /> yang sudah terpasang tidak error; terjemahannya diurus widget
export function T({ id }: { id: string; en?: string }) {
  return id;
}

const bendera = {
  id: (
    <svg viewBox="0 0 60 40" className="h-3.5 w-5 rounded-sm ring-1 ring-gray-200" aria-hidden>
      <path fill="#fff" d="M0 0h60v40H0z" />
      <path fill="#ce1126" d="M0 0h60v20H0z" />
    </svg>
  ),
  en: (
    <svg viewBox="0 0 60 40" className="h-3.5 w-5 rounded-sm" aria-hidden>
      <path fill="#012169" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#c8102e" strokeWidth="3" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#fff" strokeWidth="14" d="M30 0v40M0 20h60" />
      <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
    </svg>
  ),
};

export default function GTranslate() {
  const [bahasa, setBahasa] = useState<Bahasa>("id");

  useEffect(() => {
    const timer = setTimeout(() => {
      setBahasa(document.cookie.includes("googtrans=/id/en") ? "en" : "id");
      if (document.getElementById("gt-wadah")) return;

      // dibuat di luar React supaya tidak hydration error
      const wadah = document.createElement("div");
      wadah.id = "gt-wadah";
      wadah.hidden = true;
      document.body.appendChild(wadah);

      Object.assign(window, {
        gtranslateSettings: {
          default_language: "id",
          languages: ["id", "en"],
          wrapper_selector: "#gt-wadah",
        },
      });
      const script = document.createElement("script");
      script.src = "https://cdn.gtranslate.net/widgets/latest/flags.js";
      document.body.appendChild(script);
    });
    return () => clearTimeout(timer);
  }, []);

  function ganti(b: Bahasa) {
    const link = document.querySelector<HTMLElement>(`#gt-wadah [data-gt-lang="${b}"]`);
    if (!link) return; // widget belum selesai dimuat
    link.click();
    setBahasa(b);
  }

  return (
    <div role="group" aria-label="Bahasa / Language" className="notranslate flex gap-1 rounded-lg border border-gray-200 p-1">
      {(["id", "en"] as const).map((b) => (
        <button key={b} type="button" onClick={() => ganti(b)} aria-pressed={bahasa === b}
          className={`flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold ${bahasa === b ? "bg-[#e6f2ed]" : "text-gray-500"}`}>
          {bendera[b]} {b.toUpperCase()}
        </button>
      ))}
    </div>
  );
}