import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionTitle } from "@/components/ui/Eyebrow";

export const Architecture: React.FC = () => {
  const { architecture } = landingPageData;

  return (
    <section id="architecture" className="bg-surface py-20 lg:pt-[91px] lg:pb-[68px] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* En-tête */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-6 lg:gap-12">
          <div>
            <Reveal direction="up" delay={0}>
              <Eyebrow>{architecture.sectionLabel}</Eyebrow>
            </Reveal>
            <Reveal direction="up" delay={80}>
              <SectionTitle className="mt-4 lg:leading-[1.5]">
                {architecture.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </SectionTitle>
            </Reveal>
          </div>
          <Reveal direction="up" delay={160} className="lg:mt-[66px] lg:mr-[14%]">
            <p className="max-w-[506px] text-[19px] leading-[29.45px] tracking-[-0.005em] text-black">
              {architecture.description}
            </p>
          </Reveal>
        </div>

        {/* Tableau des couches */}
        <Reveal direction="up" delay={120}>
          <div className="mt-14 lg:mt-[64px] max-w-[768px] mx-auto">
            <p className="text-right text-[12px] leading-4 text-muted">{architecture.flowLabel}</p>

            <div className="mt-3 border border-line">
              {architecture.layers.map((layer, i) => {
                const isTop = i === 0;
                return (
                  <div
                    key={layer.name}
                    className={`flex items-center justify-between gap-4 min-h-[104px] px-6 sm:px-8 lg:pl-[149px] py-7 ${
                      i < architecture.layers.length - 1 ? "border-b border-line" : ""
                    } ${isTop ? "bg-ink" : ""}`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`text-[18px] font-medium leading-7 ${
                          isTop ? "text-white" : "text-brand"
                        }`}
                      >
                        {layer.name}
                      </p>
                      <p
                        className={`mt-1 text-[12px] leading-4 ${
                          isTop ? "text-muted" : "text-black"
                        }`}
                      >
                        {layer.description}
                      </p>
                    </div>
                    <span
                      className={`text-right text-[14px] leading-5 flex-shrink-0 ${
                        isTop ? "text-white" : "text-brand"
                      }`}
                    >
                      {layer.product}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
