import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const Conclusion: React.FC = () => {
  const { conclusion } = landingPageData;

  return (
    <section id="contact" className="bg-white py-20 lg:pt-[107px] lg:pb-[107px]">
      <div className="max-w-[1440px] mx-auto px-6 flex flex-col items-center text-center gap-8">
        <Reveal direction="up" delay={0}>
          <Eyebrow>{conclusion.sectionLabel}</Eyebrow>
        </Reveal>

        <Reveal direction="up" delay={80}>
          <h2 className="max-w-[640px] text-[clamp(40px,5vw,64px)] font-semibold leading-[1.02] tracking-[-0.04em] text-black">
            {conclusion.titleStart}{" "}
            <span className="text-brand">{conclusion.titleHighlight}</span>
          </h2>
        </Reveal>

        <Reveal direction="up" delay={160} className="pt-6">
          <a
            href={conclusion.cta.href}
            className="inline-flex items-center justify-center h-14 px-10 rounded bg-brand hover:bg-brand-hover transition-colors text-white text-[14px] font-medium leading-5"
          >
            {conclusion.cta.label}
          </a>
        </Reveal>
      </div>
    </section>
  );
};
