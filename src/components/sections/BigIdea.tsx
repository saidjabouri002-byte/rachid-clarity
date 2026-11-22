"use client";

import { Workflow, Crosshair, Gem, Filter, CalendarCheck, Gauge, RefreshCw } from "lucide-react";
import { bigIdea } from "@/content/fr";
import { Container, HeadingWithTile, Reveal, SectionHead } from "@/components/shared";

const icons = [Crosshair, Gem, Filter, CalendarCheck, Gauge, RefreshCw];

export function BigIdea() {
  return (
    <section id="idee" className="py-20 sm:py-24">
      <Container>
        <SectionHead
          label={bigIdea.label}
          subtitle={
            <>
              {bigIdea.paragraphs.map((p) => (
                <span key={p} className="mb-2 block">
                  {p}
                </span>
              ))}
              <strong className="mt-3 block text-[15px] font-semibold text-ink">{bigIdea.strong}</strong>
            </>
          }
        >
          <HeadingWithTile
            before={bigIdea.titleBefore}
            highlight={bigIdea.titleHighlight}
            icon={Workflow}
            className="text-[30px] leading-[1.1] sm:text-[38px]"
          />
        </SectionHead>

        <Reveal className="card mx-auto mt-12 max-w-[960px] p-3 sm:p-4">
          <div className="flex items-center justify-between px-2 pb-3 pt-1">
            <span className="text-[13px] font-semibold">{bigIdea.imagineTitle}</span>
            <span className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-[#e4e4ea]" />
              <span className="h-2 w-2 rounded-full bg-[#e4e4ea]" />
              <span className="h-2 w-2 rounded-full bg-blue" />
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {bigIdea.imagine.map((t, i) => {
              const Icon = icons[i];
              return (
                <div key={t} className="subcard flex items-start gap-3 p-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white text-blue shadow-[var(--shadow-soft)] ring-1 ring-line">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <div className="mb-1 h-1 w-8 rounded-full bg-gradient-to-r from-blue to-blue-2" />
                    <p className="text-[13px] font-medium leading-snug text-ink">{t}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-3 rounded-[14px] bg-[linear-gradient(90deg,rgba(37,99,255,.06),rgba(79,168,255,.10))] px-5 py-4 text-center text-[13.5px] text-muted">
            {bigIdea.footer} <strong className="font-semibold text-ink">{bigIdea.footerStrong}</strong>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
