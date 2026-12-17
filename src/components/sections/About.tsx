"use client";

import Image from "next/image";
import { Quote, BadgeCheck } from "lucide-react";
import { about } from "@/content/fr";
import { Container, HeadingWithTile, Reveal, SectionLabel } from "@/components/shared";
import { WhatsAppButton } from "@/components/Booking";
import { Sparkle } from "lucide-react";

function Portrait() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[linear-gradient(160deg,#dfe6ff_0%,#eee4ff_55%,#f7f7f9_100%)]">
      <div className="absolute inset-x-[10%] top-[18%] h-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(122,168,255,.35),transparent)] blur-2xl" aria-hidden />
      <Image
        src="/images/rachid-portrait.jpg"
        alt={about.signName}
        width={751}
        height={939}
        sizes="(min-width: 1024px) 380px, 100vw"
        className="absolute inset-0 h-full w-full object-cover object-[62%_30%]"
      />
      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10.5px] font-medium shadow-[var(--shadow-soft)] backdrop-blur">
        <BadgeCheck className="h-3.5 w-3.5 text-blue" /> {about.badge}
      </span>
    </div>
  );
}

export function About() {
  return (
    <section id="rachid" className="py-20 sm:py-24">
      <Container>
        <Reveal className="card grid grid-cols-1 gap-8 p-4 sm:p-6 lg:grid-cols-[380px_1fr] lg:gap-12">
          <Portrait />
          <div className="py-2 lg:py-4 lg:pr-6">
            <SectionLabel>{about.label}</SectionLabel>
            <HeadingWithTile
              before={about.titleBefore}
              highlight={about.titleHighlight}
              icon={Sparkle}
              className="mt-4 text-[28px] leading-[1.12] sm:text-[34px]"
            />
            <div className="mt-5 space-y-2.5 text-[14px] leading-relaxed text-muted">
              {about.paragraphs.map((p, i) => (
                <p key={p} className={i === 0 ? "text-[16px] font-semibold text-ink" : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <blockquote className="subcard relative my-6 p-5 pl-12">
              <Quote className="absolute left-4 top-5 h-5 w-5 text-blue" fill="currentColor" aria-hidden />
              <p className="text-[15px] font-medium italic leading-relaxed text-ink">{about.quote}</p>
            </blockquote>
            <div className="space-y-2.5 text-[14px] leading-relaxed text-muted">
              {about.paragraphs2.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(160deg,#dfe6ff,#eee4ff)] text-[14px] font-semibold text-blue">
                R
              </span>
              <div>
                <p className="text-[13px] font-semibold">{about.signName}</p>
                <p className="text-[11.5px] text-subtle">{about.signRole}</p>
              </div>
              <WhatsAppButton size="sm" label="Parler à Rachid" className="ml-auto" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
