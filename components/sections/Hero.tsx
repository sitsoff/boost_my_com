import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";

export const Hero: React.FC = () => {
  const { hero } = landingPageData;

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-black overflow-hidden flex items-center pt-[72px]"
    >
      {/* BOOSTMYCOM watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 left-1/2 -translate-x-1/2 text-[clamp(60px,12vw,160px)] font-bold text-white/[0.04] uppercase tracking-widest whitespace-nowrap leading-none pb-6"
      >
        {hero.watermark}
      </span>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-16 py-20 flex flex-col lg:flex-row items-start lg:items-center gap-16 lg:gap-0">
        {/* Left: text content */}
        <div className="flex-1 flex flex-col gap-8 max-w-2xl">
          <Reveal direction="up" delay={0}>
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-medium">
              {hero.sectionLabel}
            </span>
          </Reveal>

          <Reveal direction="up" delay={80}>
            <h1 className="text-[clamp(48px,7vw,88px)] font-bold leading-[1.0] tracking-[-0.03em] text-white">
              {hero.titleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </Reveal>

          <Reveal direction="up" delay={160}>
            <p className="text-[18px] text-white/50 leading-relaxed max-w-lg">
              {hero.subtitle}
            </p>
          </Reveal>

          <Reveal direction="up" delay={220}>
            <p className="text-[16px] text-white/70 leading-relaxed max-w-xl">
              {hero.description}
            </p>
          </Reveal>

          <Reveal direction="up" delay={300}>
            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <a
                href={hero.ctaPrimary.href}
                className="inline-flex items-center justify-center h-11 px-7 rounded bg-[#d01d21] hover:bg-[#b81a1d] transition-colors text-white text-[14px] font-medium"
              >
                {hero.ctaPrimary.label}
              </a>
              <a
                href={hero.ctaSecondary.href}
                className="inline-flex items-center justify-center h-11 px-7 rounded border border-white/20 hover:border-white/50 hover:bg-white/5 transition-colors text-white text-[14px] font-medium"
              >
                {hero.ctaSecondary.label}
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right: flow diagram */}
        <div className="hidden lg:flex flex-1 items-center justify-center">
          <Reveal direction="left" delay={400}>
            <FlowDiagram nodes={hero.flowNodes} />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

function FlowDiagram({ nodes }: { nodes: string[] }) {
  return (
    <div className="flex flex-col items-center gap-0">
      {nodes.map((node, i) => (
        <div key={node} className="flex flex-col items-center">
          {/* Node bubble */}
          <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-[#fcfdfd] border border-white/20">
            <span className="text-[11px] font-bold text-[#020307] tracking-[0.025em] uppercase">
              {node}
            </span>
            {/* Outer ring */}
            <div className="absolute inset-[-6px] rounded-full border border-white/10" />
          </div>

          {/* Connector (not after last) */}
          {i < nodes.length - 1 && (
            <div className="flex flex-col items-center">
              <div className="w-px h-10 bg-gradient-to-b from-white/30 to-white/10" />
              <svg width="6" height="5" viewBox="0 0 6 5" fill="none" className="opacity-50">
                <path d="M3 5L0 0H6L3 5Z" fill="white" />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
