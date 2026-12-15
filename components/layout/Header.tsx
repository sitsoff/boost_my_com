"use client";

import { useState } from "react";
import { landingPageData } from "@/data/landing-page";
import Image from "next/image";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi";

export const Header: React.FC = () => {
  const { header } = landingPageData;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-[#1b1b1b]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 h-[72px] flex items-center justify-between gap-8">
        {/* Logo */}
        <Link href="/" className="relative flex-shrink-0 h-10 w-28">
          <Image
            src={header.logo}
            alt="Boostmycom"
            fill
            className="object-contain object-left"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {header.nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3 py-2 text-[14px] text-white/80 hover:text-white transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href={header.cta.href}
          className="hidden lg:inline-flex items-center justify-center h-9 px-4 rounded bg-[#d01d21] hover:bg-[#b81a1d] transition-colors text-white text-[14px] font-medium flex-shrink-0"
        >
          {header.cta.label}
        </a>

        {/* Mobile burger */}
        <button
          className="lg:hidden text-white p-1"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-black border-t border-[#1b1b1b] px-6 py-6 flex flex-col gap-4">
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
            className="mt-2 inline-flex items-center justify-center h-9 px-4 rounded bg-[#d01d21] hover:bg-[#b81a1d] transition-colors text-white text-[14px] font-medium self-start"
          >
            {header.cta.label}
          </a>
        </div>
      )}
    </header>
  );
};
