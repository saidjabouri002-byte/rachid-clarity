"use client";

import { ShieldCheck, Check, X, MapPin, SearchCheck, Compass, Gem, Users, LineChart, ArrowUpRight } from "lucide-react";
import { whyDifferent } from "@/content/fr";
import { Container, HeadingWithTile, PillButton, Reveal, SectionLabel, Wordmark } from "@/components/shared";

const rowIcons = [MapPin, SearchCheck, Compass, Gem, Users, LineChart];

export function WhyDifferent() {
  return (
    <section id="difference" className="py-20 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <SectionLabel>{whyDifferent.label}</SectionLabel>
            <HeadingWithTile
              before={whyDifferent.titleBefore}
              highlight={whyDifferent.titleHighlight}
              icon={ShieldCheck}
              className="mt-4 text-[30px] leading-[1.1] sm:text-[36px]"
            />
            <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-subtle">
              {whyDifferent.traditionalTitle}
            </p>
            {whyDifferent.traditional.map((t) => (
              <p key={t} className="mt-2 text-[14px] leading-relaxed text-muted">
                {t}
              </p>
            ))}
            <p className="mt-3 border-l-2 border-blue pl-3 text-[15px] font-medium italic text-ink">{whyDifferent.quote}</p>
            <PillButton href="#offre" icon={ArrowUpRight} className="mt-7">
              {whyDifferent.cta}
            </PillButton>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative rounded-[20px] border border-line bg-white shadow-[var(--shadow-card)]">
              <table className="w-full border-separate border-spacing-0 text-left">
                <caption className="sr-only">{whyDifferent.ourTitle}</caption>
                <thead>
                  <tr>
                    <th scope="col" className="px-4 py-4 text-[11px] font-medium text-subtle sm:px-5">
                      <span className="hidden sm:inline">{whyDifferent.ourTitle}</span>
                    </th>
                    <th scope="col" className="w-[92px] px-2 py-4 text-center text-[11px] font-semibold text-muted sm:w-[120px]">
                      {whyDifferent.colOthers}
                    </th>
                    <th scope="col" className="relative w-[92px] px-2 py-4 text-center sm:w-[120px]">
                      <span className="absolute inset-x-1.5 -top-3 bottom-0 rounded-t-[16px] bg-gradient-to-b from-[#3d7bff] to-blue" aria-hidden />
                      <span className="relative">
                        <Wordmark invert className="!text-[16px]" />
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {whyDifferent.rows.map((r, i) => {
                    const Icon = rowIcons[i];
                    const last = i === whyDifferent.rows.length - 1;
                    return (
                      <tr key={r.label}>
                        <th scope="row" className="border-t border-line px-4 py-3.5 text-[12.5px] font-medium sm:px-5">
                          <span className="flex items-center gap-2.5">
                            <Icon className="h-3.5 w-3.5 shrink-0 text-ink/70" />
                            {r.label}
                          </span>
                        </th>
                        <td className="border-t border-l border-line px-2 py-3.5 text-center">
                          <span
                            className="inline-flex h-5.5 w-5.5 items-center justify-center rounded-full bg-ink text-white"
                            aria-label={r.others ? "Oui" : "Non"}
                          >
                            {r.others ? <Check className="h-3 w-3" strokeWidth={3.5} /> : <X className="h-3 w-3" strokeWidth={3.5} />}
                          </span>
                        </td>
                        <td className="relative px-2 py-3.5 text-center">
                          <span
                            aria-hidden
                            className={`absolute inset-x-1.5 top-0 bg-blue ${last ? "-bottom-3 rounded-b-[16px]" : "bottom-0"}`}
                          />
                          <span className="absolute inset-x-5 top-0 h-px bg-white/15" aria-hidden />
                          <span className="relative inline-flex h-5.5 w-5.5 items-center justify-center rounded-full bg-white text-blue" aria-label="Oui">
                            <Check className="h-3 w-3" strokeWidth={3.5} />
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-14 max-w-[760px] text-center">
          <p className="text-[15px] leading-relaxed text-muted">
            <strong className="font-semibold text-ink">{whyDifferent.differenceLabel}</strong> {whyDifferent.difference}
          </p>
          <p className="mt-3 text-[16px] font-semibold tracking-[-0.01em]">{whyDifferent.strong}</p>
        </Reveal>
      </Container>
    </section>
  );
}
