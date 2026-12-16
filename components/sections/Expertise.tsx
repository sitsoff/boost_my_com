import React from "react";
import Image from "next/image";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionTitle } from "@/components/ui/Eyebrow";

export const Expertise: React.FC = () => {
  const { expertise } = landingPageData;

  return (
    <section id="expertise" className="bg-white py-20 lg:pt-[112px] lg:pb-[84px]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* En-tête */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <Reveal direction="up" delay={0}>
              <Eyebrow>{expertise.sectionLabel}</Eyebrow>
            </Reveal>
            <Reveal direction="up" delay={80}>
              <SectionTitle className="mt-4">{expertise.title}</SectionTitle>
            </Reveal>
          </div>
          <Reveal direction="up" delay={120} className="lg:mr-[47px] md:-mb-[30px]">
            <p className="text-[19px] leading-[26.25px] text-black">{expertise.subtitle}</p>
          </Reveal>
        </div>

        {/* Cartes */}
        <div className="mt-14 lg:mt-[77px] max-w-[1275px] mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-x-[33px] gap-y-10">
          {expertise.items.map((item, i) => (
            <Reveal key={item.label} direction="up" delay={i * 80}>
              <div className="group relative aspect-[403/239] overflow-hidden rounded-md">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 403px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: item.position }}
                />
                <div className="absolute inset-x-0 bottom-0 h-[57px] bg-black/68 flex items-center px-3.5">
                  <p className="font-[family-name:var(--font-inter)] text-[15px] leading-[26.25px] text-white">
                    {item.label}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
