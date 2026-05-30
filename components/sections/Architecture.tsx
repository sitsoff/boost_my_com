import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";

export const Architecture: React.FC = () => {
  const { architecture } = landingPageData;

  return (
    <section id="architecture" className="bg-[#f1f1f1] py-28 sm:py-36 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: heading */}
          <div>
            <Reveal direction="up" delay={0}>
              <span className="text-[11px] uppercase tracking-[0.22em] text-black/40 font-medium">
                {architecture.sectionLabel}
              </span>
            </Reveal>
            <Reveal direction="up" delay={80}>
              <h2 className="mt-6 text-[clamp(32px,4.5vw,54px)] font-semibold leading-[1.1] tracking-[-0.03em] text-black">
                {architecture.title}
              </h2>
            </Reveal>
            <Reveal direction="up" delay={160}>
              <p className="mt-6 text-[16px] text-black/55 leading-relaxed max-w-md">
                {architecture.description}
              </p>
            </Reveal>
          </div>

          {/* Right: layer table */}
          <div>
            <Reveal direction="up" delay={120}>
              <div className="relative">
                {/* Flow label */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-black/35 font-medium">
                    {architecture.flowLabel}
                  </span>
                  <div className="flex-1 h-px bg-black/10" />
                </div>

                {/* Layers */}
                <div className="flex flex-col gap-0 border border-black/10 rounded-xl overflow-hidden bg-white shadow-sm">
                  {architecture.layers.map((layer, i) => (
                    <div
                      key={layer.name}
                      className={`flex items-center justify-between px-6 py-5 gap-4 ${
                        i < architecture.layers.length - 1
                          ? "border-b border-black/8"
                          : ""
                      } group hover:bg-black/[0.02] transition-colors`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-semibold text-black truncate">
                          {layer.name}
                        </p>
                        <p className="text-[13px] text-black/50 mt-0.5 truncate">
                          {layer.description}
                        </p>
                      </div>
                      <span className="text-[13px] font-medium text-[#d01d21] bg-[#d01d21]/8 px-3 py-1 rounded-full flex-shrink-0">
                        {layer.product}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
