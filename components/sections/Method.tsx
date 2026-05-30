import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";

export const Method: React.FC = () => {
  const { method } = landingPageData;

  return (
    <section id="method" className="bg-white py-28 sm:py-36">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <div>
            <Reveal direction="up" delay={0}>
              <span className="text-[11px] uppercase tracking-[0.22em] text-black/40 font-medium">
                {method.sectionLabel}
              </span>
            </Reveal>
            <Reveal direction="up" delay={80}>
              <h2 className="mt-4 text-[clamp(32px,4.5vw,54px)] font-semibold leading-[1.1] tracking-[-0.03em] text-black">
                {method.title}
              </h2>
            </Reveal>
          </div>
          <Reveal direction="up" delay={120}>
            <span className="text-[13px] text-black/40 tracking-wide mb-1">
              {method.subtitle}
            </span>
          </Reveal>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-0 border border-black/10 rounded-xl overflow-hidden">
          {method.steps.map((step, i) => (
            <Reveal key={step.number} direction="up" delay={i * 60}>
              <div
                className={`flex flex-col gap-3 p-6 lg:p-8 h-full ${
                  i < method.steps.length - 1
                    ? "border-r border-black/10"
                    : ""
                } hover:bg-black/[0.02] transition-colors group`}
              >
                <span className="text-[11px] font-bold text-[#d01d21] tracking-widest">
                  {step.number}
                </span>
                <p className="text-[16px] font-semibold text-black leading-tight">
                  {step.name}
                </p>
                <p className="text-[13px] text-black/45 leading-snug">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
