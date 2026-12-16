import React from "react";
import Image from "next/image";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";

export const Hero: React.FC = () => {
  const { hero } = landingPageData;

  return (
    <section id="hero" className="relative bg-black overflow-hidden pt-20">
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:pl-[97px] lg:pr-[240px] pt-16 pb-40 lg:pt-[113px] lg:pb-[197px] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-16">
        {/* Texte */}
        <div className="flex flex-col gap-[49px] max-w-[556px]">
          <div className="flex flex-col gap-[43px]">
            <Reveal direction="up" delay={0}>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-brand" />
                <span className="text-[11px] font-medium uppercase leading-[16.5px] tracking-[0.22em] text-muted">
                  {hero.sectionLabel}
                </span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={80}>
              <h1 className="text-[clamp(44px,5.5vw,64px)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
                {hero.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            </Reveal>

            <Reveal direction="up" delay={160}>
              <div className="flex flex-col gap-4">
                <p className="text-[20px] leading-[27.5px] text-white">{hero.subtitle}</p>
                <p className="text-[19px] leading-[29.45px] tracking-[-0.005em] text-muted">
                  {hero.description}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal direction="up" delay={240}>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={hero.ctaPrimary.href}
                className="inline-flex items-center justify-center h-12 px-[26px] rounded bg-brand hover:bg-brand-hover transition-colors text-white text-[14px] font-medium leading-5"
              >
                {hero.ctaPrimary.label}
              </a>
              <a
                href={hero.ctaSecondary.href}
                className="inline-flex items-center justify-center h-[50px] px-[18px] rounded border border-white hover:bg-white hover:text-black transition-colors text-white text-[16px] font-medium leading-6"
              >
                {hero.ctaSecondary.label}
              </a>
            </div>
          </Reveal>
        </div>

        {/* Schéma Visibility → Acquisition → Conversion */}
        <div className="hidden lg:block flex-shrink-0">
          <Reveal direction="left" delay={320}>
            <FlowDiagram nodes={hero.flowNodes} />
          </Reveal>
        </div>
      </div>

      {/* Filigrane */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 left-1/2 -translate-x-1/2 text-[clamp(56px,9.3vw,134px)] font-semibold leading-[1.34] text-white/[0.03] whitespace-nowrap"
      >
        {hero.watermark}
      </span>
    </section>
  );
};

function FlowDiagram({ nodes }: { nodes: string[] }) {
  return (
    <div className="flex flex-col items-center">
      {nodes.map((node, i) => (
        <div key={node} className="flex flex-col items-center">
          <div className="relative flex items-center justify-center size-24 rounded-full bg-[#fcfdfd] border border-[#e7e8ea]/80">
            <span className="font-[family-name:var(--font-inter)] text-[11px] font-bold leading-[16.5px] tracking-[0.025em] text-[#020307]">
              {node}
            </span>
            <span className="absolute -inset-1.5 rounded-full border border-[#e7e8ea]/30" />
          </div>

          {i < nodes.length - 1 && (
            <div className="flex flex-col items-center py-1">
              <span className="w-px h-10 bg-gradient-to-b from-[#e7e8ea]/80 to-[#e7e8ea]/30" />
              <Image src="/assets/flow-arrow.svg" alt="" width={6} height={5} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
