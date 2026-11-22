"use client";

import {
  Package,
  ScanSearch,
  CalendarRange,
  Gem,
  Users,
  LayoutTemplate,
  LineChart,
  Gift,
  Check,
  Lightbulb,
} from "lucide-react";
import { whatYouGet } from "@/content/fr";
import { Container, HeadingWithTile, Reveal, SectionHead } from "@/components/shared";

const icons = [ScanSearch, CalendarRange, Gem, Users, LayoutTemplate, LineChart];

function DocMockup({ i }: { i: number }) {
  const Icon = icons[i];
  return (
    <div className="relative mx-auto h-[150px] w-full max-w-[230px]">
      <div className="absolute inset-x-6 top-3 h-full rotate-[4deg] rounded-[12px] border border-line bg-white/70" />
      <div className="absolute inset-x-3 top-0 h-full rounded-[12px] border border-line bg-white p-3 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] tile-gradient text-white">
            <Icon className="h-3.5 w-3.5" />
          </span>
          <div className="flex-1 space-y-1">
            <div className="h-1.5 w-3/4 rounded-full bg-ink/80" />
            <div className="h-1.5 w-1/2 rounded-full bg-[#e4e4ea]" />
          </div>
        </div>
        {i % 3 === 0 ? (
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {[0, 1, 2, 3].map((k) => (
              <div key={k} className={k === 0 ? "h-8 rounded-[6px] bg-blue/15" : "h-8 rounded-[6px] bg-surface-2"} />
            ))}
          </div>
        ) : i % 3 === 1 ? (
          <div className="mt-3 space-y-1.5">
            {[90, 70, 80, 50].map((w, k) => (
              <div key={k} className="flex items-center gap-1.5">
                <span className={k < 2 ? "h-2.5 w-2.5 rounded-[3px] bg-blue" : "h-2.5 w-2.5 rounded-[3px] border border-line"} />
                <span className="h-1.5 rounded-full bg-[#ececf1]" style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-3 flex h-[62px] items-end gap-1.5">
            {[30, 45, 38, 60, 52, 75, 90].map((h, k) => (
              <span key={k} className={k > 4 ? "w-full rounded-[3px] bg-blue" : "w-full rounded-[3px] bg-blue/20"} style={{ height: `${h}%` }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function WhatYouGet() {
  return (
    <section id="programme" className="py-20 sm:py-24">
      <Container>
        <SectionHead label={whatYouGet.label} subtitle={whatYouGet.subtitle}>
          <HeadingWithTile
            before={whatYouGet.titleBefore}
            highlight={whatYouGet.titleHighlight}
            after={whatYouGet.titleAfter}
            icon={Package}
            className="text-[30px] leading-[1.1] sm:text-[38px]"
          />
        </SectionHead>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whatYouGet.items.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 0.06} className="card flex flex-col p-4">
              <div aria-hidden className="subcard flex items-center justify-center px-3 pb-6 pt-5">
                <DocMockup i={i} />
              </div>
              <div className="px-1 pb-1 pt-4">
                <span className="text-[11px] font-semibold text-subtle">{it.n}</span>
                <h3 className="mt-0.5 text-[14.5px] font-semibold tracking-[-0.01em]">{it.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* bonus */}
        <Reveal className="card mt-4 grid grid-cols-1 overflow-hidden md:grid-cols-[1.2fr_1fr]">
          <div className="mesh-gradient relative flex flex-col justify-end p-6 text-white sm:p-8">
            <div className="absolute inset-0 bg-gradient-to-t from-[#1e3fd8]/60 to-transparent" />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold text-blue">
                <Gift className="h-3 w-3" /> {whatYouGet.bonusTag}
              </span>
              <h3 className="mt-3 text-[24px] font-semibold tracking-[-0.03em]">{whatYouGet.bonusTitle}</h3>
              {whatYouGet.bonusText.map((t) => (
                <p key={t} className="mt-2 max-w-[420px] text-[13px] leading-relaxed text-white/85">
                  {t}
                </p>
              ))}
            </div>
          </div>
          <div aria-hidden className="flex items-center justify-center bg-surface-2 p-6">
            <div className="w-full max-w-[280px] rounded-[14px] border border-line bg-white p-4 shadow-[var(--shadow-card)]">
              <p className="text-[12px] font-semibold">Quick Start</p>
              <p className="text-[10px] text-subtle">Semaine 1</p>
              <ul className="mt-3 space-y-2">
                {["Faire le point sur l'activité", "Choisir 1 objectif prioritaire", "Définir le client idéal", "Planifier la semaine"].map((t, k) => (
                  <li key={t} className="flex items-center gap-2 text-[11.5px]">
                    <span className={k < 3 ? "inline-flex h-4 w-4 items-center justify-center rounded-[5px] bg-blue text-white" : "h-4 w-4 rounded-[5px] border border-line"}>
                      {k < 3 ? <Check className="h-2.5 w-2.5" strokeWidth={3.5} /> : null}
                    </span>
                    <span className={k < 3 ? "text-muted line-through decoration-subtle/60" : "font-medium"}>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 h-1.5 rounded-full bg-surface-2">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-blue to-blue-2" />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mx-auto mt-10 flex max-w-[680px] flex-col items-center text-center">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-blue shadow-[var(--shadow-soft)] ring-1 ring-line">
            <Lightbulb className="h-4 w-4" />
          </span>
          <p className="mt-3 text-[16px] font-semibold">{whatYouGet.advantageTitle}</p>
          <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{whatYouGet.advantageText}</p>
        </Reveal>
      </Container>
    </section>
  );
}
