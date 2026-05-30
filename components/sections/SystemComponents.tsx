import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";

export const SystemComponents: React.FC = () => {
  const { systemComponents } = landingPageData;

  return (
    <section id="components" className="bg-[#f1f1f1] py-28 sm:py-36">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: heading */}
          <div className="lg:sticky lg:top-28">
            <Reveal direction="up" delay={0}>
              <span className="text-[11px] uppercase tracking-[0.22em] text-black/40 font-medium">
                {systemComponents.sectionLabel}
              </span>
            </Reveal>
            <Reveal direction="up" delay={80}>
              <h2 className="mt-6 text-[clamp(32px,4.5vw,54px)] font-semibold leading-[1.1] tracking-[-0.03em] text-black">
                {systemComponents.title}
              </h2>
            </Reveal>
            <Reveal direction="up" delay={160}>
              <p className="mt-6 text-[15px] text-black/55 leading-relaxed max-w-sm">
                {systemComponents.description}
              </p>
            </Reveal>
          </div>

          {/* Right: numbered list */}
          <div className="border-t border-black/10">
            {systemComponents.items.map((item, i) => (
              <Reveal key={item.label} direction="up" delay={i * 60}>
                <div className="flex items-start gap-6 py-6 border-b border-black/10">
                  <span className="text-[12px] font-medium text-black/30 min-w-[28px] pt-0.5 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span className="text-[17px] font-semibold text-black leading-snug">
                      {item.label}
                    </span>
                    <span className="text-[14px] text-black/50 leading-snug sm:text-right sm:max-w-[240px]">
                      {item.description}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
