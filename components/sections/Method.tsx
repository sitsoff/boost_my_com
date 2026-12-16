import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionTitle } from "@/components/ui/Eyebrow";

export const Method: React.FC = () => {
  const { method } = landingPageData;

  return (
    <section id="method" className="bg-white py-20 lg:pt-[77px] lg:pb-[77px]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* En-tête */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <Reveal direction="up" delay={0}>
              <Eyebrow color="text-black">{method.sectionLabel}</Eyebrow>
            </Reveal>
            <Reveal direction="up" delay={80}>
              <SectionTitle className="mt-4">{method.title}</SectionTitle>
            </Reveal>
          </div>
          <Reveal direction="up" delay={120} className="lg:mr-11">
            <p className="text-[19px] leading-5 text-black">{method.subtitle}</p>
          </Reveal>
        </div>

        {/* Étapes */}
        <div className="mt-14 lg:mt-16 max-w-[1072px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-l border-line">
          {method.steps.map((step, i) => (
            <Reveal key={step.number} direction="up" delay={i * 60} className="h-full">
              <div className="h-full min-h-[177px] border-r border-b border-line px-3 pt-10 pb-8 flex flex-col gap-5">
                <span className="text-[12px] font-bold leading-4 tracking-[0.22em] text-brand">
                  {step.number}
                </span>
                <p className="text-[16px] font-medium leading-6 text-black">{step.name}</p>
                <p className="text-[12px] leading-4 text-black">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
