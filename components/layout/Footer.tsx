import React from "react";
import Image from "next/image";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";

export const Footer: React.FC = () => {
  const { footer, cta } = landingPageData;

  return (
    <>
      {/* CTA — "The Bottom Line" */}
      <section id="contact" className="bg-black py-28 sm:py-36 border-t border-white/8">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col items-center text-center gap-8">
          <Reveal direction="up" delay={0}>
            <span className="text-[11px] uppercase tracking-[0.22em] text-white/30 font-medium">
              {cta.sectionLabel}
            </span>
          </Reveal>
          <Reveal direction="up" delay={80}>
            <h2 className="text-[clamp(32px,5vw,60px)] font-semibold leading-[1.08] tracking-[-0.03em] text-white max-w-2xl">
              {cta.title}
            </h2>
          </Reveal>
          <Reveal direction="up" delay={160}>
            <a
              href={cta.href}
              className="inline-flex items-center justify-center h-12 px-8 rounded bg-[#d01d21] hover:bg-[#b81a1d] transition-colors text-white text-[15px] font-medium"
            >
              {cta.ctaLabel}
            </a>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/8">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="flex flex-col gap-5">
              <div className="relative w-28 h-10">
                <Image
                  src={footer.logo}
                  alt="Boostmycom"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <p className="text-[13px] text-white/40 leading-relaxed max-w-[220px]">
                {footer.tagline}
              </p>
              {/* Socials */}
              <div className="flex gap-4 mt-1">
                {footer.socials.map(({ icon: Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="text-white/35 hover:text-white transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Link sections */}
            {footer.sections.map((section) => (
              <div key={section.title} className="flex flex-col gap-4">
                <h4 className="text-[12px] font-semibold uppercase tracking-[0.15em] text-white/40">
                  {section.title}
                </h4>
                <nav className="flex flex-col gap-3">
                  {section.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-[14px] text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>
            ))}
          </div>

          {/* Copyright */}
          <div className="mt-16 pt-6 border-t border-white/8">
            <p className="text-[12px] text-white/25">{footer.copyright}</p>
          </div>
        </div>
      </footer>
    </>
  );
};
