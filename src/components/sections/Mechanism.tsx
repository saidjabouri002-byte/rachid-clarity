"use client";

import { motion } from "motion/react";
import { Route, Check, FileCheck2, Lock, Target, Users, Compass, Loader2, TrendingUp, ArrowUpRight } from "lucide-react";
import { mechanism } from "@/content/fr";
import { Container, HeadingWithTile, PillButton, Reveal, SectionHead, Wordmark } from "@/components/shared";

function BrowserMockup() {
  const tiles = [
    { I: Target, c: "#DCE6FF", t: "#2563ff" },
    { I: Users, c: "#DFF7E6", t: "#16a34a" },
    { I: Compass, c: "#FFF1C2", t: "#ca8a04" },
  ];
  return (
    <div className="w-[82%] max-w-[300px] rounded-[14px] border border-line bg-white p-3 shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 text-[9.5px] text-subtle">
        <Lock className="h-2.5 w-2.5" /> https://votre-business.com
      </div>
      <div className="relative mt-4 flex justify-center gap-4">
        {tiles.map(({ I, c, t }, i) => (
          <span key={i} className="inline-flex h-9 w-9 items-center justify-center rounded-[10px]" style={{ background: c, color: t }}>
            <I className="h-4 w-4" />
          </span>
        ))}
      </div>
      <svg viewBox="0 0 200 30" className="h-7 w-full" aria-hidden>
        <path d="M60,0 C60,18 100,12 100,30 M100,0 L100,30 M140,0 C140,18 100,12 100,30" fill="none" stroke="#c7d4ff" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
      <div className="mx-auto flex h-9 w-[70%] items-center justify-center rounded-full bg-gradient-to-b from-[#4f8bff] to-[#1e54f5] text-[12px] font-semibold text-white shadow-[0_8px_18px_-6px_rgba(37,99,255,.7)]">
        Votre direction
      </div>
    </div>
  );
}

function PapersMockup() {
  return (
    <div className="relative h-[170px] w-[220px]">
      <div className="absolute inset-0 rotate-[10deg] rounded-[14px] border border-line bg-white shadow-[var(--shadow-soft)]" />
      <div className="absolute inset-0 rotate-[5deg] rounded-[14px] border border-line bg-white shadow-[var(--shadow-soft)]" />
      <div className="absolute inset-0 rounded-[14px] border border-line bg-white p-4 shadow-[var(--shadow-card)]">
        <div className="flex flex-col items-center">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-success/12 text-success">
            <Loader2 className="h-4.5 w-4.5 animate-spin" />
          </span>
          <p className="mt-2 text-[11px] font-semibold">Construction de l&apos;offre</p>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-[#eef0f4]" />
          <div className="h-1.5 w-4/5 rounded-full bg-[#eef0f4]" />
          <div className="h-1.5 w-3/5 rounded-full bg-[#eef0f4]" />
        </div>
      </div>
    </div>
  );
}

function CheckoutMockup() {
  const rows = [
    { l: "Prospects", v: "48" },
    { l: "Rendez-vous", v: "12", accent: true },
    { l: "Clients", v: "4" },
  ];
  return (
    <div className="w-[82%] max-w-[290px] rounded-[14px] border border-line bg-white p-3.5 shadow-[var(--shadow-card)]">
      {rows.map((r) => (
        <div key={r.l} className="flex items-center justify-between py-1 text-[11px]">
          <span className="text-muted">{r.l}</span>
          {r.accent ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="rounded-full bg-success/12 px-1.5 py-0.5 text-[9px] font-semibold text-success">+25 %</span>
              <span className="font-semibold">{r.v}</span>
            </span>
          ) : (
            <span className="font-semibold">{r.v}</span>
          )}
        </div>
      ))}
      <div className="my-2 h-px bg-line" />
      <div className="flex flex-wrap gap-1.5">
        {["LinkedIn", "Email", "Recommandations"].map((c) => (
          <span key={c} className="rounded-[6px] border border-line bg-surface-2 px-2 py-1 text-[9.5px] font-medium">
            {c}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-[10px] border border-line p-2">
        <span className="text-[14px]">🤝</span>
        <div className="flex-1">
          <p className="text-[10px] font-semibold leading-tight">Rendez-vous confirmé</p>
          <p className="text-[9px] font-medium text-success">Suivi programmé</p>
        </div>
        <span className="rounded-[6px] bg-ink px-2 py-1 text-[9px] font-medium text-white">Voir</span>
      </div>
    </div>
  );
}

function CalendarMockup() {
  return (
    <div className="relative h-[180px] w-[250px]">
      <div className="absolute left-4 top-4 h-[140px] w-[190px] rotate-[-8deg] rounded-[14px] border border-line bg-white shadow-[var(--shadow-card)]">
        <div className="-mt-2.5 flex justify-around px-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="h-5 w-2.5 rounded-full border-2 border-ink bg-white" />
          ))}
        </div>
        <p className="mt-2 text-center text-[11px] font-semibold tracking-[-0.01em]">Plan de croissance 90 j</p>
        <div className="mx-4 mt-2 grid grid-cols-7 gap-1">
          {Array.from({ length: 21 }).map((_, i) => (
            <span key={i} className={i === 9 || i === 16 ? "h-3 rounded-[3px] bg-blue" : "h-3 rounded-[3px] bg-surface-2"} />
          ))}
        </div>
      </div>
      <motion.div
        className="absolute bottom-3 right-0 w-[120px] rounded-[10px] border border-line bg-white p-2 shadow-[var(--shadow-card)]"
        initial={{ y: 12, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <p className="text-[9px] text-subtle">Conversion</p>
        <p className="flex items-center gap-1 text-[13px] font-semibold text-blue">
          <TrendingUp className="h-3 w-3" /> +18 %
        </p>
      </motion.div>
      <motion.div
        className="absolute right-10 top-0 w-[110px] rounded-[10px] border border-line bg-white p-2 shadow-[var(--shadow-card)]"
        initial={{ y: 12, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        <p className="text-[9px] text-subtle">Actions efficaces</p>
        <p className="text-[13px] font-semibold">7 / 10</p>
      </motion.div>
    </div>
  );
}

const mockups = [BrowserMockup, PapersMockup, CheckoutMockup, CalendarMockup];

export function Mechanism() {
  return (
    <section id="mecanisme" className="py-20 sm:py-24">
      <Container>
        <SectionHead label={mechanism.label} subtitle={mechanism.subtitle}>
          <HeadingWithTile
            before={mechanism.titleBefore}
            highlight={mechanism.titleHighlight}
            icon={Route}
            className="text-[30px] leading-[1.1] sm:text-[38px]"
          />
        </SectionHead>

        <div className="mx-auto mt-12 max-w-[1040px] rounded-[28px] bg-white p-3 shadow-[var(--shadow-card)] ring-1 ring-line sm:p-4">
          <div className="space-y-3 sm:space-y-4">
            {mechanism.phases.map((p, i) => {
              const Mock = mockups[i];
              return (
                <Reveal
                  key={p.n}
                  className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-line bg-surface-2 lg:grid-cols-[1.25fr_1fr]"
                >
                  <div className="relative bg-white p-6 sm:p-7">
                    <span aria-hidden className="block text-[56px] font-semibold leading-none tracking-[-0.05em] text-ghost">
                      {p.n}
                    </span>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex h-5 items-center rounded-full bg-blue px-2 text-[9.5px] font-semibold text-white">
                        PHASE {i + 1}
                      </span>
                      <span className="text-[10.5px] font-semibold tracking-[0.08em] text-subtle">{p.name}</span>
                    </div>
                    <h3 className="mt-3 text-[19px] font-semibold leading-snug tracking-[-0.025em] text-balance">{p.title}</h3>
                    {p.intro.map((t) => (
                      <p key={t} className="mt-2 text-[13px] leading-relaxed text-muted">
                        {t}
                      </p>
                    ))}
                    <p className="mt-4 text-[12px] font-semibold">{p.listIntro}</p>
                    <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
                      {p.items.map((it) => (
                        <li key={it} className="flex items-start gap-2 text-[12.5px] leading-snug text-muted">
                          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue/10 text-blue">
                            <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                          </span>
                          {it}
                        </li>
                      ))}
                    </ul>
                    <div className="subcard mt-5 flex items-start gap-3 p-3.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] tile-gradient text-white">
                        <FileCheck2 className="h-4 w-4" />
                      </span>
                      <p className="text-[12.5px] leading-relaxed text-muted">
                        <strong className="font-semibold text-ink">Votre livrable :</strong> {p.deliverable}
                      </p>
                    </div>
                  </div>
                  <div aria-hidden className="relative flex min-h-[260px] items-center justify-center border-t border-line lg:border-l lg:border-t-0">
                    <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(37,99,255,.08),transparent)]" />
                    <div className="relative flex w-full justify-center px-6 py-8">
                      <Mock />
                    </div>
                    {i === 0 ? (
                      <span className="absolute bottom-4 right-4 opacity-40">
                        <Wordmark className="!text-[13px]" />
                      </span>
                    ) : null}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="mt-10 flex justify-center">
          <PillButton href="#offre" icon={ArrowUpRight}>
            {mechanism.cta}
          </PillButton>
        </Reveal>
      </Container>
    </section>
  );
}
