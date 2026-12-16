import React from "react";
import Image from "next/image";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionTitle } from "@/components/ui/Eyebrow";

type OutputItem = (typeof landingPageData.systemOutput.items)[number];

export const SystemOutput: React.FC = () => {
  const { systemOutput } = landingPageData;

  return (
    <section id="output" className="bg-black py-20 lg:pt-[181px] lg:pb-[154px]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* En-tête */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <Reveal direction="up" delay={0}>
              <Eyebrow color="text-white">{systemOutput.sectionLabel}</Eyebrow>
            </Reveal>
            <Reveal direction="up" delay={80}>
              <SectionTitle color="text-white" className="mt-4">
                {systemOutput.title}
              </SectionTitle>
            </Reveal>
          </div>
          <Reveal direction="up" delay={100} className="lg:mr-[113px]">
            <p className="text-[19px] leading-5 text-white">{systemOutput.subtitle}</p>
          </Reveal>
        </div>

        {/* Vignettes */}
        <div className="mt-14 lg:mt-[90px] max-w-[984px] mx-auto grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-x-[91px] md:gap-y-[90px]">
          {systemOutput.items.map((item, i) => (
            <Reveal key={item.id} direction="up" delay={(i % 3) * 80}>
              <OutputTile item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

function OutputTile({ item }: { item: OutputItem }) {
  const content = (
    <>
      <Image
        src={item.image}
        alt={item.label}
        fill
        sizes="(max-width: 768px) 50vw, 268px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/30" />

      {/* Libellé */}
      <span className="absolute left-4 top-4 text-[12px] font-bold uppercase leading-[16.5px] tracking-[0.2em] text-white">
        {item.label}
      </span>

      {/* Bouton play */}
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center size-16 sm:size-[86px] rounded-full border border-white bg-black/60 backdrop-blur-[5.5px] transition-transform duration-300 group-hover:scale-110">
        <Image src="/assets/play.svg" alt="" width={31} height={31} />
      </span>

      {/* Méta */}
      <span className="absolute inset-x-3 bottom-1.5 flex items-center justify-between text-[12px] leading-4 text-white">
        <span>{item.id}</span>
        <span>{item.duration}</span>
      </span>
    </>
  );

  const className =
    "group relative block aspect-[267/334] overflow-hidden rounded-md bg-zinc-900";

  return item.video ? (
    <a
      href={item.video}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Voir la vidéo ${item.id} — ${item.label}`}
      className={className}
    >
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}
