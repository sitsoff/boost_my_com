import React from "react";
import { landingPageData } from "@/data/landing-page";
import { Logo } from "@/components/ui/Logo";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const Footer: React.FC = () => {
  const { footer } = landingPageData;

  return (
    <footer className="relative bg-black overflow-hidden">
      <div className="relative z-10 max-w-[1120px] mx-auto px-6 pt-[76px] pb-40 lg:pb-[155px]">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-12">
          {/* Marque */}
          <div>
            <Logo width={151} />
            <p className="mt-8 max-w-[300px] text-[19px] leading-[29.45px] tracking-[-0.005em] text-muted">
              {footer.tagline}
            </p>
          </div>

          {/* Colonnes */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:w-[520px]">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <Eyebrow>{col.title}</Eyebrow>
                <ul className="mt-5 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label} className="text-[14px] leading-5 text-white">
                      {link.href ? (
                        <a href={link.href} className="hover:text-white/70 transition-colors">
                          {link.label}
                        </a>
                      ) : (
                        link.label
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <Eyebrow>{footer.contact.title}</Eyebrow>
              <ul className="mt-5 flex flex-col gap-3 text-[14px] leading-5">
                <li>
                  <a
                    href={`mailto:${footer.contact.email}`}
                    className="text-white hover:text-white/70 transition-colors"
                  >
                    {/* Retour à la ligne autorisé uniquement après le « . » du domaine */}
                    {footer.contact.email.replace(/\.(?=[^.]+$)/, ".​")}
                  </a>
                </li>
                <li className="text-muted">{footer.contact.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-12 lg:mt-[72px] text-[12px] leading-4 text-muted">{footer.copyright}</p>
      </div>

      {/* Filigrane */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 left-1/2 -translate-x-1/2 text-[clamp(48px,6.3vw,91px)] font-semibold leading-[1.98] text-white/[0.03] whitespace-nowrap"
      >
        {footer.watermark}
      </span>
    </footer>
  );
};
