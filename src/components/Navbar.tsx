"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Search, Sparkles } from "lucide-react";
import GTranslate from "./Gtranslate";
import LogoSiaga from "./LogoSiaga";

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

  const activePath = pathname.startsWith("/facility/")
    ? "/search"
    : pathname;

  return <NavbarView path={activePath} />;
}

function NavbarView({ path }: { path: string }) {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-gray-200 bg-white text-[#10261f]">
        <div className="flex w-full items-center justify-between px-5 py-4 md:px-10">

          {/* Logo SiagaID */}
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="SiagaID - Beranda"
          >
            <LogoSiaga />

            <span>
              <span className="notranslate block text-lg font-bold leading-tight">
                SiagaID
              </span>

              <span className="block text-xs text-gray-500">
                Direktori layanan publik
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="ml-auto mr-4 hidden gap-1 md:flex">
            {menu.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                aria-current={path === href ? "page" : undefined}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  path === href
                    ? "bg-[#e6f2ed] text-[#12302b]"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                <Icon size={16} aria-hidden />
                {label}
              </Link>
            ))}
          </nav>

          {/* Language Selector */}
          <GTranslate />
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-3 gap-2 border-t border-gray-200 bg-white p-2 text-[#10261f] md:hidden">
        {menu.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            className={`flex flex-col items-center gap-1 rounded-lg py-2 text-xs font-semibold transition-colors ${
              path === href
                ? "bg-[#e6f2ed] text-[#12302b]"
                : "text-gray-500"
            }`}
          >
            <Icon size={18} aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}