import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const Principle: React.FC = () => {
  const { principle } = landingPageData;

  return (
    <section id="principle" className="bg-white py-20 lg:pt-[89px] lg:pb-[89px]">
      <div className="max-w-[1440px] mx-auto px-6 flex flex-col items-center text-center">
        <Reveal direction="up" delay={0}>
          <Eyebrow>{principle.sectionLabel}</Eyebrow>
        </Reveal>

        <Reveal direction="up" delay={80}>
          <h2 className="mt-8 lg:mt-[39px] text-[clamp(36px,4.5vw,64px)] font-semibold leading-[1.02] tracking-[-0.04em] text-black">
            {principle.headingStart}{" "}
            <span className="text-brand">{principle.headingHighlight}</span>
          </h2>
        </Reveal>

        <Reveal direction="up" delay={160}>
          <p className="mt-8 max-w-[576px] text-[19px] leading-[29.45px] tracking-[-0.005em] text-black">
            {principle.subtitle}
          </p>
        </Reveal>
      </div>
    </section>
  );
};
