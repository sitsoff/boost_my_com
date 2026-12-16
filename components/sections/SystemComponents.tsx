import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionTitle } from "@/components/ui/Eyebrow";

export const SystemComponents: React.FC = () => {
  const { systemComponents } = landingPageData;

  return (
    <section id="components" className="bg-surface py-20 lg:pt-[157px] lg:pb-[156px]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* En-tête */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-6 lg:gap-12">
          <div>
            <Reveal direction="up" delay={0}>
              <Eyebrow>{systemComponents.sectionLabel}</Eyebrow>
            </Reveal>
            <Reveal direction="up" delay={80}>
              <SectionTitle className="mt-4">{systemComponents.title}</SectionTitle>
            </Reveal>
          </div>
          <Reveal direction="up" delay={160} className="lg:mr-[14%]">
            <p className="max-w-[520px] text-[19px] leading-[29.45px] tracking-[-0.005em] text-black">
              {systemComponents.description}
            </p>
          </Reveal>
        </div>

        {/* Liste numérotée */}
        <div className="mt-14 lg:mt-16 max-w-[1072px] mx-auto border-t border-line">
          {systemComponents.items.map((item, i) => (
            <Reveal key={item.label} direction="up" delay={i * 60}>
              <div className="grid grid-cols-[48px_1fr] lg:grid-cols-12 gap-x-4 lg:gap-x-8 gap-y-2 py-8 lg:pt-10 lg:pb-[41px] border-b border-line">
                <span className="lg:col-span-1 pt-1 text-[12px] leading-4 tracking-[0.22em] text-black">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="lg:col-span-4 text-[clamp(24px,2.5vw,30px)] font-medium leading-9 tracking-[-0.025em] text-brand">
                  {item.label}
                </span>
                <span className="col-start-2 lg:col-start-7 lg:col-span-6 text-[16px] leading-6 text-black">
                  {item.description}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
