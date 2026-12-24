import { useState } from "react";
import { askAssistant } from "../app/api/assistant/chat/client";
import type { Facility } from "../app/api/types";
import { useLocation } from "./useLocation";

export type Pesan = { dari: "user" | "asisten"; teks: string; hasil?: Facility[] };

export function useChat() {
  const [pesan, setPesan] = useState<Pesan[]>([]);
  const [loading, setLoading] = useState(false);
  const { locate } = useLocation();

  async function kirim(teks: string) {
    if (!teks.trim() || loading) return;

    setPesan((lama) => [...lama, { dari: "user", teks }]);
    setLoading(true);

    try {
      const lokasi = await locate().catch(() => {
        throw new Error("Lokasi tidak bisa didapat. Aktifkan GPS atau cek koneksi.");
      });
      const data = await askAssistant(teks, lokasi.latitude, lokasi.longitude);
      const catatan =
        lokasi.source === "ip"
          ? "\n\nCatatan: lokasi Anda hanya perkiraan dari internet dan bisa meleset jauh. Aktifkan GPS atau sebutkan nama daerahnya."
          : "";
      setPesan((lama) => [
        ...lama,
        { dari: "asisten", teks: data.message + catatan, hasil: data.facilities },
      ]);
    } catch (error) {
      console.error("API ERROR:", error);
      const alasan = error instanceof Error ? error.message : "Terjadi kesalahan.";
      setPesan((lama) => [...lama, { dari: "asisten", teks: alasan }]);
    } finally {
      setLoading(false);
    }
  }

  return { pesan, loading, kirim };
}
