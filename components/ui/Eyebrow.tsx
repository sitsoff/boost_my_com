import React from "react";

interface EyebrowProps {
  children: React.ReactNode;
  /** Classe de couleur Tailwind, ex. "text-brand", "text-white", "text-muted". */
  color?: string;
  className?: string;
}

/** Petit libellé de section en capitales (« 02 / ARCHITECTURE »). */
export const Eyebrow: React.FC<EyebrowProps> = ({
  children,
  color = "text-brand",
  className = "",
}) => (
  <span
    className={`block text-[11px] font-medium uppercase leading-[16.5px] tracking-[0.22em] ${color} ${className}`}
  >
    {children}
  </span>
);

/** Titre de section 44px du Figma. */
export const SectionTitle: React.FC<{
  children: React.ReactNode;
  color?: string;
  className?: string;
}> = ({ children, color = "text-brand", className = "" }) => (
  <h2
    className={`text-[clamp(32px,4vw,44px)] font-semibold leading-[1.05] tracking-[-0.02em] ${color} ${className}`}
  >
    {children}
  </h2>
);
