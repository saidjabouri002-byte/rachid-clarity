"use client";

import { motion } from "motion/react";
import { Sun, X, Check, ArrowRight } from "lucide-react";
import { beforeAfter } from "@/content/fr";
import { Container, HeadingWithTile, Reveal, SectionHead } from "@/components/shared";

function Gauge() {
  return (
    <div className="relative mx-auto w-full max-w-[220px]">
      <svg viewBox="0 0 200 110" className="w-full">
        <defs>
          <linearGradient id="gauge" x1="0" x2="1">
            <stop offset="0%" stopColor="#7b5cff" />
            <stop offset="60%" stopColor="#2563ff" />
            <stop offset="100%" stopColor="#4fa8ff" />
          </linearGradient>
        </defs>
        <path d="M15,100 A85,85 0 0 1 185,100" fill="none" stroke="#eef0f6" strokeWidth="18" strokeLinecap="round" />
        <motion.path
          d="M15,100 A85,85 0 0 1 185,100"
          fill="none"
          stroke="url(#gauge)"
          strokeWidth="18"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 0.9 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <p className="text-[10px] text-subtle">Clarté</p>
        <p className="text-[20px] font-semibold tracking-[-0.03em] tabular-nums">90 jours</p>
      </div>
    </div>
  );
}

export function BeforeAfter() {
  return (
    <section id="transformation" className="py-20 sm:py-24">
      <Container>
        <SectionHead label={beforeAfter.label}>
          <HeadingWithTile
            before={beforeAfter.titleBefore}
            highlight={beforeAfter.titleHighlight}
            icon={Sun}
            className="text-[30px] leading-[1.1] sm:text-[38px]"
          />
        </SectionHead>

        <Reveal className="card mx-auto mt-12 grid max-w-[1000px] grid-cols-1 gap-3 p-3 lg:grid-cols-[0.85fr_1.6fr]">
          {/* gauche : aujourd'hui */}
          <div className="subcard p-4">
            <p className="text-[10px] font-semibold tracking-wider text-danger">{beforeAfter.todayTag}</p>
            <p className="text-[13px] font-semibold">{beforeAfter.todayTitle}</p>
            <ul className="mt-4 space-y-3">
              {beforeAfter.today.map((t, i) => (
                <li key={t} className="rounded-[10px] border border-line bg-white p-2.5">
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-danger/12 text-danger">
                      <X className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    <span className="text-[11.5px] leading-snug text-muted">{t}</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-surface-2">
                    <div className="h-full rounded-full bg-[#d4d4d8]" style={{ width: `${18 + ((i * 13) % 30)}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* droite */}
          <div className="flex flex-col gap-3">
            <div className="rounded-[14px] border border-line bg-white p-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-[10px] font-semibold tracking-wider text-blue">{beforeAfter.goalTag}</p>
                  <p className="text-[13px] font-semibold">{beforeAfter.goalTitle}</p>
                </div>
                <span className="rounded-full bg-blue/10 px-2 py-0.5 text-[10px] font-medium text-blue">Jour 90</span>
              </div>
              <div className="mt-4 grid grid-cols-1 items-center gap-4 md:grid-cols-[200px_1fr]">
                <Gauge />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {beforeAfter.goal.map((g) => (
                    <div key={g} className="subcard flex items-start gap-2 p-2.5">
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue text-white">
                        <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                      </span>
                      <span className="text-[11.5px] font-medium leading-snug">{g}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="subcard grid grid-cols-1 gap-2 p-3 sm:grid-cols-3">
              {["Direction", "Offre", "Acquisition"].map((k) => (
                <div key={k} className="rounded-[10px] border border-line bg-white p-3">
                  <p className="text-[10px] text-subtle">{k}</p>
                  <div className="mt-1 flex items-center gap-1.5 text-[11.5px]">
                    <span className="text-subtle line-through">À définir</span>
                    <ArrowRight className="h-3 w-3 text-subtle" />
                    <span className="font-semibold text-blue">Structurée</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-surface-2">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-blue to-blue-2"
                      initial={{ width: "10%" }}
                      whileInView={{ width: "88%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-[640px] text-center text-[14.5px] leading-relaxed text-muted">
          {beforeAfter.footer} <strong className="font-semibold text-ink">{beforeAfter.footerStrong}</strong>
        </Reveal>
      </Container>
    </section>
  );
}
