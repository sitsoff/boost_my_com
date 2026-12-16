import type { Metadata } from "next";
import { Instrument_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Utilisée ponctuellement (schéma du hero, libellés Expertise), comme dans le Figma.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Boostmycom | Communication Infrastructure for Growth",
  description:
    "We build the system behind revenue — the layered infrastructure that turns communication into compounding distribution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${instrumentSans.variable} ${inter.variable} antialiased font-[family-name:var(--font-instrument-sans)]`}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
