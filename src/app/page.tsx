import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { BigIdea } from "@/components/sections/BigIdea";
import { Solution } from "@/components/sections/Solution";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Mechanism } from "@/components/sections/Mechanism";
import { WhatYouGet } from "@/components/sections/WhatYouGet";
import { ForWho } from "@/components/sections/ForWho";
import { WhyDifferent } from "@/components/sections/WhyDifferent";
import { About } from "@/components/sections/About";
import { Offer } from "@/components/sections/Offer";
import { Faq } from "@/components/sections/Faq";
import { FinalCta, Footer } from "@/components/sections/FinalCta";
import { brand, faq } from "@/content/fr";
import { BookingProvider, WhatsAppFloat } from "@/components/Booking";
import { FitHeadings } from "@/components/FitHeadings";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: brand.name,
    description:
      "Une méthode pratique en 4 phases pour clarifier votre business, construire une offre convaincante, développer votre acquisition de clients et organiser votre croissance.",
    inLanguage: "fr",
    offers: { "@type": "Offer", price: "200", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  },
];

export default function Home() {
  return (
    <BookingProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <BigIdea />
        <Solution />
        <BeforeAfter />
        <Mechanism />
        <WhatYouGet />
        <ForWho />
        <WhyDifferent />
        <About />
        <Offer />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
      <FitHeadings />
    </BookingProvider>
  );
}
