import { useEffect, useRef } from "react";

// Scroll container ke paling bawah tiap ada isi baru (tidak di render awal).
export function useAutoScroll<T extends HTMLElement>(aktif: boolean, ...isi: unknown[]) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (aktif) ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: "smooth" });
  }, [aktif, ...isi]);

  return ref;
}
