import React from "react";
import Image from "next/image";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";

export const SystemOutput: React.FC = () => {
  const { systemOutput } = landingPageData;

  return (
    <section id="output" className="bg-[#0a0a0a] py-28 sm:py-36">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
          <div>
            <Reveal direction="up" delay={0}>
              <span className="text-[11px] uppercase tracking-[0.22em] text-white/30 font-medium">
                {systemOutput.sectionLabel}
              </span>
            </Reveal>
            <Reveal direction="up" delay={80}>
              <h2 className="mt-4 text-[clamp(32px,4.5vw,54px)] font-semibold leading-[1.1] tracking-[-0.03em] text-white">
                {systemOutput.title}
              </h2>
            </Reveal>
          </div>
          <Reveal direction="up" delay={100}>
            <span className="text-[13px] text-white/30 tracking-wide pb-1">
              {systemOutput.subtitle}
            </span>
          </Reveal>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {systemOutput.items.map((item, i) => (
            <Reveal key={item.id} direction="up" delay={i * 80}>
              <div className="group relative aspect-video rounded-lg overflow-hidden bg-zinc-900 cursor-pointer">
                {/* Thumbnail image */}
                <div className="absolute inset-0">
                  <Image
                    src={item.image}
                    alt={item.label}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-300"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>

                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <Image
                      src="/assets/play-icon.svg"
                      alt="Play"
                      width={20}
                      height={20}
                      className="ml-0.5"
                    />
                  </div>
                </div>

                {/* Bottom meta */}
                <div className="absolute bottom-0 left-0 right-0 p-3 flex items-center justify-between">
                  <span className="text-[11px] text-white/60 font-mono">
                    {item.id}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-white/50">{item.duration}</span>
                    <span className="text-[10px] uppercase tracking-wider text-white/40 bg-white/10 px-2 py-0.5 rounded">
                      {item.label}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
