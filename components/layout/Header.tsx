"use client";

import { useState } from "react";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi";
import { landingPageData } from "@/data/landing-page";
import { Logo } from "@/components/ui/Logo";

export const Header: React.FC = () => {
  const { header } = landingPageData;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-[6px] border-b border-line">
      <div className="max-w-[1440px] mx-auto px-6 xl:px-[61px] h-20 flex items-center justify-between gap-8">
        <Link href="/" aria-label="BoostMyCom — accueil" className="flex-shrink-0">
          <Logo width={104} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden xl:flex items-center gap-[29px]">
          {header.nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="p-2.5 text-[14px] leading-5 text-white hover:text-white/70 transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={header.cta.href}
          className="hidden xl:inline-flex items-center justify-center h-9 px-4 rounded bg-brand hover:bg-brand-hover transition-colors text-white text-[14px] leading-5 flex-shrink-0"
        >
          {header.cta.label}
        </a>

        {/* Mobile burger */}
        <button
          className="xl:hidden text-white p-1"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-black border-t border-line px-6 py-6 flex flex-col gap-4">
          {header.nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-[14px] text-white/80 hover:text-white transition-colors py-1"
            >
              {item.label}
            </a>
          ))}
          <a
            href={header.cta.href}
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center h-9 px-4 rounded bg-brand hover:bg-brand-hover transition-colors text-white text-[14px] self-start"
          >
            {header.cta.label}
          </a>
        </div>
      )}
    </header>
  );
};
