"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, MapPinPlus, Search, Sparkles } from "lucide-react";

const menu = [
  { label: "Beranda", href: "/", icon: House },
  { label: "Cari", href: "/search", icon: Search },
  { label: "Asisten AI", href: "/chat", icon: Sparkles },
];

export default function Navbar() {
  return (
    <Suspense fallback={<NavbarView path="" />}>
      <ActiveNavbar />
    </Suspense>
  );
}

function ActiveNavbar() {
  const pathname = usePathname();
  return <NavbarView path={pathname.startsWith("/facility/") ? "/search" : pathname} />;
}

function NavbarView({ path }: { path: string }) {
  return (
    <>
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-white text-[#10261f]">
        <div className="flex w-full items-center justify-between px-5 py-4 md:px-10">
          <Link href="/" className="flex items-center gap-3">
            <span className="rounded-xl bg-[#12302b] p-2.5 text-white">
              <MapPinPlus size={20} />
            </span>
            <span>
              <span className="block text-lg font-bold leading-tight">Siaga ID</span>
              <span className="block text-xs text-gray-500">Direktori layanan publik</span>
            </span>
          </Link>
          <nav className="ml-auto mr-4 hidden gap-1 md:flex">
            {menu.map(({ label, href }) => (
              <Link key={href} href={href}
                className={`rounded-lg px-4 py-2 text-sm font-semibold ${path === href ? "bg-[#e6f2ed]" : "text-gray-500"}`}>
                {label}
              </Link>
            ))}
          </nav>

          <span className="text-xs font-semibold">🇮🇩 ID</span>
        </div>
      </header>
      <nav className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-3 gap-2 border-t border-gray-200 bg-white p-2 text-[#10261f] md:hidden">
        {menu.map(({ label, href, icon: Icon }) => (
          <Link key={href} href={href}
            className={`flex flex-col items-center gap-1 rounded-lg py-2 text-xs font-semibold ${path === href ? "bg-[#e6f2ed]" : "text-gray-500"}`}>
            <Icon size={18} /> {label}
          </Link>
        ))}
      </nav>
    </>
  );
}