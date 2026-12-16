import React from "react";
import Image from "next/image";

interface LogoProps {
  /** Largeur affichée en px ; la hauteur suit le ratio du Figma (103.74 × 66). */
  width?: number;
  className?: string;
}

// Le fichier logo.png est un carré avec beaucoup de marge noire.
// On reproduit le recadrage du Figma (image à 176 % × 277 %, décalée de -37.9 % / -89.1 %).
export const Logo: React.FC<LogoProps> = ({ width = 104, className = "" }) => {
  const height = Math.round((width * 66) / 103.74);

  return (
    <span
      className={`relative block overflow-hidden ${className}`}
      style={{ width, height }}
    >
      <Image
        src="/assets/logo.png"
        alt="BoostMyCom"
        width={1041}
        height={1041}
        priority
        className="absolute max-w-none"
        style={{
          width: "176.14%",
          height: "276.86%",
          left: "-37.9%",
          top: "-89.1%",
        }}
      />
    </span>
  );
};
