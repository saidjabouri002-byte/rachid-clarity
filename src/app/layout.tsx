import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "En 90 jours, passez d'une activité désorganisée à un business structuré, avec une offre qui se démarque, un système pour attirer des clients et une stratégie claire pour développer votre croissance.";

export const metadata: Metadata = {
  title: "The Business Clarity & Growth System — Structurez votre business en 90 jours",
  description,
  openGraph: {
    title: "The Business Clarity & Growth System",
    description,
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${interTight.variable} antialiased`}>
      <body className="min-h-screen bg-page">{children}</body>
    </html>
  );
}
