import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";

export const Principle: React.FC = () => {
  const { principle } = landingPageData;

  return (
    <section id="principle" className="bg-white py-28 sm:py-36">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <Reveal direction="up" delay={0}>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#d01d21] font-semibold">
            {principle.sectionLabel}
          </span>
        </Reveal>

        <Reveal direction="up" delay={80}>
          <h2 className="mt-8 text-[clamp(36px,5.5vw,64px)] font-semibold leading-[1.05] tracking-[-0.04em] text-black">
            {principle.headingStart}{" "}
            <span className="text-[#d01d21]">{principle.headingHighlight}</span>
          </h2>
        </Reveal>

        <Reveal direction="up" delay={160}>
          <p className="mt-8 text-[19px] text-black/60 leading-[1.55] max-w-2xl tracking-[-0.005em]">
            {principle.subtitle}
          </p>
        </Reveal>
      </div>
    </section>
  );
};
