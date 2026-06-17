import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import CourtHeader from "@/components/CourtHeader";
import PrestigeFooter from "@/components/PrestigeFooter";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const SITE_URL = "https://courtwell.com";
const SITE_NAME = "Courtwell";
const DEFAULT_TITLE = "Courtwell — Backyard Court Design & Matchmaking · Phoenix";
const DEFAULT_DESCRIPTION =
  "Courtwell designs your dream backyard court, gives you an honest budget, and matches you with vetted, independently licensed builders who make it real — across the Phoenix metro.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "backyard renovation Phoenix AZ",
    "pickleball court installation Phoenix",
    "concrete patio contractor Phoenix",
    "pergola installation Scottsdale",
    "outdoor kitchen contractor Phoenix",
    "artificial turf installation Arizona",
    "pool deck contractor Mesa",
    "backyard contractor Chandler Gilbert",
    "sports court installer Phoenix metro",
    "backyard build Phoenix AZ",
    "courtwell", "backyard court designer phoenix", "pickleball court design phoenix",
  ],
  authors: [{ name: "Courtwell" }],
  creator: "Courtwell",
  publisher: "Courtwell",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description:
      "Full backyard renovation in Phoenix — courts, patios, pergolas, outdoor kitchens, turf & pool decks. Done right, on time.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: DEFAULT_DESCRIPTION,
      areaServed: [
        "Phoenix, AZ",
        "Scottsdale, AZ",
        "Mesa, AZ",
        "Chandler, AZ",
        "Gilbert, AZ",
        "Tempe, AZ",
        "Glendale, AZ",
        "Peoria, AZ",
        "Surprise, AZ",
        "Queen Creek, AZ",
      ],
      serviceType: [
        "Sports Court Installation",
        "Concrete Patio Installation",
        "Pergola & Shade Structure Installation",
        "Outdoor Kitchen Construction",
        "Artificial Turf Installation",
        "Pool Deck Installation",
        "Backyard Renovation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="absolute top-[-100px] left-4 z-[9999] inline-flex items-center gap-2 rounded-full text-sm font-semibold px-5 py-2.5 bg-[#B8622C] text-white transition-[top] duration-200 focus:top-4"
        >
          Skip to main content
        </a>
        <CourtHeader />
        <main id="main-content">{children}</main>
        <PrestigeFooter />
      </body>
    </html>
  );
}
