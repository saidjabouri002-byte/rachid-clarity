"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Quote, ShieldCheck, Wallet } from "lucide-react";
import clsx from "clsx";
import { brand, guarantee, offer } from "@/content/fr";
import { Container, HeadingWithTile, Reveal, IconTile } from "@/components/shared";
import { BookingButton, WhatsAppButton } from "@/components/Booking";

export function Offer() {
  const [tab, setTab] = useState(0);

  return (
    <section id="offre" className="py-20 sm:py-24">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[28px] bg-blue p-5 text-white shadow-[0_30px_60px_-30px_rgba(37,99,255,.7)] sm:p-10 lg:p-12">
          {/* cercles concentriques */}
          <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full border-[40px] border-white/[0.05]" />
          <div aria-hidden className="pointer-events-none absolute -left-16 -top-16 h-[320px] w-[320px] rounded-full border-[30px] border-white/[0.05]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-52 right-[30%] h-[420px] w-[420px] rounded-full border-[36px] border-white/[0.04]" />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1fr_440px] lg:gap-12">
            {/* gauche */}
            <div className="flex flex-col">
              <span className="inline-flex w-fit items-center rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium ring-1 ring-white/25">
                {offer.label}
              </span>
              <HeadingWithTile
                before={offer.titleBefore}
                highlight={offer.titleHighlight}
                icon={Wallet}
                invert
                className="mt-4 text-[28px] leading-[1.12] sm:text-[34px]"
              />
              <div className="mt-5 space-y-2 text-[14px] leading-relaxed text-white/80">
                {offer.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <figure className="mt-auto pt-10">
                <Quote className="h-5 w-5 text-white/70" fill="currentColor" aria-hidden />
                <blockquote className="mt-3 max-w-[460px] space-y-2 text-[13.5px] leading-relaxed text-white/90">
                  {offer.quote.map((q) => (
                    <p key={q}>{q}</p>
                  ))}
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[12px] font-semibold text-blue">
                    R
                  </span>
                  <span>
                    <span className="block text-[12px] font-semibold">Rachid</span>
                    <span className="block text-[11px] text-white/65">{brand.name}</span>
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* carte prix */}
            <div className="rounded-[20px] bg-white/10 p-2 ring-1 ring-white/20 backdrop-blur">
              <div role="tablist" aria-label="Option de paiement" className="grid grid-cols-2 gap-1 rounded-[14px] p-1">
                {offer.tabs.map((t, i) => (
                  <button
                    key={t}
                    role="tab"
                    type="button"
                    aria-selected={tab === i}
                    onClick={() => setTab(i)}
                    className={clsx(
                      "h-8 rounded-[10px] text-[11.5px] font-semibold transition-colors",
                      tab === i ? "bg-white text-ink shadow-[var(--shadow-soft)]" : "text-white/80 hover:bg-white/10",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="mt-1 rounded-[16px] bg-white p-5 text-ink shadow-[var(--shadow-card)]">
                <p className="text-[13px] font-semibold tracking-[-0.01em]">{offer.productTitle}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{offer.productText}</p>

                <p className="mt-5 text-[11.5px] font-semibold">{offer.includesTitle}</p>
                <ul className="mt-2.5 space-y-2">
                  {offer.includes.map((it) => (
                    <li key={it} className="flex items-start gap-2 text-[12px] leading-snug text-muted">
                      <span className="mt-[1px] inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue/10 text-blue">
                        <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[11px] leading-relaxed text-subtle">{offer.includesFooter}</p>

                <div className="subcard mt-5 p-4">
                  <p className="text-[10.5px] font-medium text-subtle">{offer.investLabel}</p>
                  <div className="mt-1 flex items-end justify-between gap-3">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={tab}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="text-[30px] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                          {tab === 0 ? offer.priceFull : offer.priceSplit}
                        </p>
                        <p className="mt-1 text-[11px] text-muted">{tab === 0 ? "Paiement unique" : offer.splitNote}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <BookingButton className="mt-4 w-full justify-between">{offer.cta}</BookingButton>
                  <WhatsAppButton className="mt-2 w-full justify-between" />
                </div>
                <p className="mt-3 text-center text-[11px] text-subtle">{offer.micro}</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* garantie */}
        <Reveal id="garantie" className="card relative mx-auto mt-5 max-w-[760px] p-6 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="relative shrink-0">
              <IconTile icon={ShieldCheck} variant="green" size="lg" />
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-1.5 py-0.5 text-[8.5px] font-bold text-white">
                {guarantee.badge}
              </span>
            </div>
            <div>
              <h3 className="text-[17px] font-semibold tracking-[-0.02em]">{guarantee.title}</h3>
              {guarantee.paragraphs.map((p) => (
                <p key={p} className="mt-1.5 text-[13px] leading-relaxed text-muted">
                  {p}
                </p>
              ))}
              <p className="mt-3 text-[14px] font-semibold">{guarantee.strong}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{guarantee.conditions}</p>
              <p className="mt-3 text-[12px] text-subtle">{guarantee.footer}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
