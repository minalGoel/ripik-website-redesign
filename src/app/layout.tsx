import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ripik.AI — Vision AI Platform for Process Manufacturing",
  description:
    "Autonomous Vision AI agents that monitor materials, equipment, and processes 24/7 — reducing variability, preventing failures, and maximizing yield across steel, cement, aluminum, and beyond.",
  keywords:
    "Vision AI, Industrial AI, Computer Vision, Process Manufacturing, Steel, Cement, AI Agents, BeltMind, JamGuard, SizeSense, ThermoSense",
  openGraph: {
    title: "Ripik.AI — Vision AI Platform for Process Manufacturing",
    description:
      "95%+ accuracy. 24/7 autonomous monitoring. Deployed across steel, cement, aluminum, power, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
