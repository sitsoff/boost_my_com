import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionTitle } from "@/components/ui/Eyebrow";

export const Results: React.FC = () => {
  const { results } = landingPageData;
  const { featured } = results;

  return (
    <section id="results" className="bg-black py-20 lg:pt-24 lg:pb-[96px]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* En-tête */}
        <Reveal direction="up" delay={0}>
          <Eyebrow color="text-white">{results.sectionLabel}</Eyebrow>
        </Reveal>
        <Reveal direction="up" delay={80}>
          <SectionTitle color="text-white" className="mt-4">
            {results.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </SectionTitle>
        </Reveal>

        <div className="mt-12 lg:mt-[48px] max-w-[1072px] mx-auto">
          {/* Cas vedette */}
          <Reveal direction="up" delay={160}>
            <div className="bg-ink border border-line p-8 sm:p-12 lg:p-16 grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7">
                <Eyebrow color="text-muted">{featured.category}</Eyebrow>
                <h3 className="mt-6 text-[clamp(34px,4vw,48px)] font-semibold leading-[1.25] tracking-[-0.02em]">
                  <span className="block text-white">{featured.titleMain}</span>
                  <span className="block text-muted">{featured.titleSecondary}</span>
                </h3>
                <p className="mt-6 max-w-[448px] text-[19px] leading-[29.45px] tracking-[-0.005em] text-muted">
                  {featured.description}
                </p>
              </div>

              {/* Chiffres clés : grille 2×2 séparée par des lignes de 1px */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-px bg-line self-start">
                {featured.stats.map((stat) => (
                  <div key={stat.label} className="bg-ink p-6 min-h-[136px]">
                    <p className="text-[30px] font-semibold leading-9 tracking-[-0.025em] text-white">
                      {stat.value}
                    </p>
                    <Eyebrow color="text-muted" className="mt-2">
                      {stat.label}
                    </Eyebrow>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Autres cas */}
          <div className="grid sm:grid-cols-3 border-l border-line">
            {results.cases.map((c, i) => (
              <Reveal key={c.category} direction="up" delay={200 + i * 80} className="h-full">
                <div className="h-full border-r border-b border-line p-8 lg:p-10 flex flex-col">
                  <Eyebrow color="text-muted">{c.category}</Eyebrow>
                  <p className="mt-8 text-[24px] font-medium leading-8 text-white">{c.client}</p>
                  <div className="mt-12 flex items-end justify-between gap-4">
                    <span className="text-[30px] font-semibold leading-9 tracking-[-0.025em] text-brand">
                      {c.metric}
                    </span>
                    <span className="max-w-[96px] text-right text-[12px] leading-4 text-muted">
                      {c.label}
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
