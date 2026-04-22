import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import MobileStickyCTA from "@/components/MobileStickyCTA";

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
    "Autonomous Vision AI agents that run on your existing cameras. Live in 5 days. Air-gapped on-premises. Deployed at Dalmia Bharat, IMFA, Godrej & Boyce, and India's leading steel, cement, and aluminum manufacturers.",
  keywords:
    "Vision AI, Industrial AI, Computer Vision, Process Manufacturing, Steel, Cement, AI Agents, BeltMind, JamGuard, SizeSense, ThermoSense, air-gapped, on-premises",
  metadataBase: new URL("https://www.ripik.ai"),
  openGraph: {
    title: "Ripik.AI — Vision AI. Existing cameras. Live in 5 days.",
    description:
      "Autonomous Vision AI agents deployed on your existing cameras. Air-gapped, on-premises. 95%+ accuracy. Trusted by India's leading steel, cement, and aluminum manufacturers.",
    type: "website",
    url: "https://www.ripik.ai",
    siteName: "Ripik.AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ripik.AI — Vision AI Platform for Process Manufacturing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ripik.AI — Vision AI. Existing cameras. Live in 5 days.",
    description:
      "Autonomous Vision AI for steel, cement, aluminum. Air-gapped. 95%+ accuracy. Live in 5 days.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ripik.AI",
  url: "https://www.ripik.ai",
  logo: "https://www.ripik.ai/favicon.svg",
  description:
    "Ripik.AI is a leading Applied AI enterprise providing autonomous Vision AI agents for process manufacturing — steel, cement, aluminum, power, pharma, and chemicals.",
  foundingDate: "2021",
  founder: { "@type": "Person", name: "Pinak Dattaray" },
  address: { "@type": "PostalAddress", addressLocality: "Noida", addressCountry: "IN" },
  sameAs: ["https://www.linkedin.com/company/ripik-ai"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    url: "https://www.ripik.ai/contact-us/",
    availableLanguage: ["English", "Hindi"],
  },
  knowsAbout: [
    "Computer Vision",
    "Industrial AI",
    "Process Manufacturing",
    "Conveyor Belt Monitoring",
    "Crusher Jam Prevention",
    "Thermal Profiling",
    "Particle Size Analysis",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* Skip navigation for keyboard/screen-reader users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:font-semibold focus:text-sm focus:shadow-lg"
        >
          Skip to main content
        </a>
        <main id="main-content">
          {children}
        </main>
        <MobileStickyCTA />
      </body>
    </html>
  );
}
