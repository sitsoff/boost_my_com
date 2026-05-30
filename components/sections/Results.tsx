import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Reveal } from "@/components/ui/Reveal";

export const Results: React.FC = () => {
  const { results } = landingPageData;

  return (
    <section id="results" className="bg-[#0a0a0a] py-28 sm:py-36">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Section header */}
        <Reveal direction="up" delay={0}>
          <span className="text-[11px] uppercase tracking-[0.22em] text-white/30 font-medium">
            {results.sectionLabel}
          </span>
        </Reveal>
        <Reveal direction="up" delay={80}>
          <h2 className="mt-4 text-[clamp(32px,4.5vw,54px)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
            {results.titleLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>

        {/* Featured case */}
        <Reveal direction="up" delay={160}>
          <div className="mt-14 rounded-xl overflow-hidden bg-zinc-900 grid lg:grid-cols-2">
            {/* Image placeholder */}
            <div className="relative min-h-[280px] lg:min-h-[360px] bg-zinc-800">
              <div className="absolute inset-0 flex items-center justify-center text-zinc-600 text-sm">
                <span className="opacity-40">Featured image</span>
              </div>
              {/* Category badge */}
              <div className="absolute top-5 left-5">
                <span className="text-[11px] uppercase tracking-[0.2em] text-white/60 font-medium bg-white/10 px-3 py-1.5 rounded-full">
                  {results.featured.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center gap-6 p-8 lg:p-12">
              <h3 className="text-[clamp(22px,3vw,32px)] font-semibold text-white leading-tight tracking-[-0.02em]">
                {results.featured.title}
              </h3>
              <p className="text-[15px] text-white/55 leading-relaxed">
                {results.featured.description}
              </p>

              {/* Stats grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-white/10">
                {results.featured.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <span className="text-[26px] font-bold text-white leading-none tracking-tight">
                      {stat.value}
                    </span>
                    <span className="text-[12px] text-white/45 uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Secondary cases */}
        <div className="mt-4 grid sm:grid-cols-3 gap-4">
          {results.cases.map((c, i) => (
            <Reveal key={c.category} direction="up" delay={200 + i * 80}>
              <div className="rounded-xl bg-white/[0.04] p-7 flex flex-col gap-3 h-full hover:bg-white/[0.07] transition-colors">
                <span className="text-[11px] uppercase tracking-[0.2em] text-white/35 font-medium">
                  {c.category}
                </span>
                {"client" in c && (
                  <p className="text-[14px] font-medium text-white/60">{c.client}</p>
                )}
                <p className="text-[clamp(28px,3.5vw,40px)] font-bold text-white leading-none tracking-tight">
                  {c.metric}
                </p>
                <p className="text-[14px] text-white/40 leading-snug">{c.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
