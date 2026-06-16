// app/page.tsx
import type { Metadata } from "next";
import HomePageClient from "./HomePageClient";

export const metadata: Metadata = {
  title: "Lapak Beef | Daging Frozen Premium - BBQ, Shabu, Yakiniku Halal",
  description:
    "Jual daging frozen premium halal untuk BBQ, shabu, yakiniku. Beef slice, saikoro beef, paket BBQ murah. Fresh frozen, pengiriman cepat. Reseller welcome!",
  keywords: [
    "beef slice premium",
    "daging shabu",
    "daging bbq",
    "saikoro beef",
    "frozen food premium",
    "paket bbq murah",
    "beef yakiniku",
    "daging frozen halal",
    "lapak beef",
    "daging iris tipis",
    "sukiyaki",
    "paket steak ekonomis"
  ],
  authors: [{ name: "Lapak Beef" }],
  creator: "Lapak Beef",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://lapakbeef.com",
    siteName: "Lapak Beef",
    title: "Lapak Beef | Daging Frozen Premium BBQ & Shabu Halal",
    description: "Daging premium untuk BBQ, shabu, dan keluarga. Fresh frozen, halal, dan siap kirim.",
    images: [
      {
        url: "https://lapakbeef.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lapak Beef - Daging Frozen Premium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lapak Beef | Daging Frozen Premium BBQ & Shabu Halal",
    description: "Daging premium untuk BBQ, shabu, dan keluarga. Fresh frozen, halal, dan siap kirim.",
    images: ["https://lapakbeef.com/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function Page() {
  return <HomePageClient />;
}