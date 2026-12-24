"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { CategoryParam } from "../app/api/types";
import { useNearbyRedirect } from "../hooks/useNearbyRedirect";

export default function NearbyLink({ target, className = "", children }: {
  target: CategoryParam | "kota";
  className?: string;
  children: ReactNode;
}) {
  const { mencari, buka } = useNearbyRedirect(target);

  return (
    <Link href="/search" aria-busy={mencari}
      onClick={(e) => {
        e.preventDefault();
        buka();
      }}
      className={`${className} ${mencari ? "animate-pulse cursor-wait" : ""}`}>
      {children}
    </Link>
  );
}
