import React from "react";
import Image from "next/image";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";

export const Expertise: React.FC = () => {
  const { expertise } = landingPageData;

  return (
    <section id="expertise" className="bg-white py-28 sm:py-36">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div>
            <Reveal direction="up" delay={0}>
              <span className="text-[11px] uppercase tracking-[0.22em] text-black/40 font-medium">
                {expertise.sectionLabel}
              </span>
            </Reveal>
            <Reveal direction="up" delay={80}>
              <h2 className="mt-4 text-[clamp(32px,4.5vw,54px)] font-semibold leading-[1.1] tracking-[-0.03em] text-black">
                {expertise.title}
              </h2>
            </Reveal>
          </div>
          <Reveal direction="up" delay={120}>
            <p className="text-[16px] text-black/50 max-w-xs leading-snug">
              {expertise.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Category tags */}
        <Reveal direction="up" delay={100}>
          <div className="flex flex-wrap gap-2 mb-10">
            {expertise.categories.map((cat) => (
              <span
                key={cat}
                className="text-[13px] text-black/60 border border-black/15 px-4 py-2 rounded-full hover:border-black/40 hover:text-black transition-colors cursor-default"
              >
                {cat}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Image grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {expertise.images.map((item, i) => (
            <Reveal key={item.label} direction="up" delay={i * 80}>
              <div className="relative overflow-hidden rounded-lg aspect-[3/4] group">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {/* Overlay label */}
                <div className="absolute bottom-0 left-0 right-0 bg-black/68 backdrop-blur-[0px] px-4 py-4">
                  <p className="text-[15px] text-white font-normal">{item.label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
