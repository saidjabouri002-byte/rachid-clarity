"use client";

import { motion } from "motion/react";
import { Flag, Target } from "lucide-react";
import { roadmap } from "@/content/fr";
import { Container, HeadingWithTile, Reveal, SectionHead } from "@/components/shared";

export function Roadmap() {
  return (
    <section id="roadmap" className="py-20 sm:py-24">
      <Container>
        <SectionHead label={roadmap.label}>
          <HeadingWithTile
            before={roadmap.titleBefore}
            highlight={roadmap.titleHighlight}
            icon={Flag}
            className="text-[30px] leading-[1.1] sm:text-[38px]"
          />
        </SectionHead>

        {/* barre de progression */}
        <Reveal className="relative mx-auto mt-14 hidden max-w-[1000px] md:block">
          <div className="h-2 rounded-full bg-white ring-1 ring-line">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue via-[#3d7bff] to-blue-2 shadow-[0_0_16px_rgba(37,99,255,.45)]"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          {roadmap.steps.map((s, i) => (
            <span
              key={s.milestone}
              className="absolute top-1/2 inline-flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[10.5px] font-semibold text-blue shadow-[var(--shadow-card)] ring-1 ring-line"
              style={{ left: `${(100 / 6) * (i * 2 + 1)}%` }}
            >
              {s.milestone}
            </span>
          ))}
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-[1000px] grid-cols-1 gap-4 md:grid-cols-3">
          {roadmap.steps.map((s, i) => (
            <Reveal key={s.days} delay={i * 0.08} className="card flex flex-col p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-5 items-center rounded-full bg-blue px-2 text-[9.5px] font-semibold text-white">
                  {s.days}
                </span>
                <span className="text-[34px] font-semibold leading-none tracking-[-0.05em] text-ghost">{s.milestone}</span>
              </div>
              <p className="mt-4 text-[10.5px] font-semibold tracking-[0.08em] text-subtle">{s.name}</p>
              <h3 className="mt-1 text-[17px] font-semibold leading-snug tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{s.text}</p>
              <div className="subcard mt-5 flex items-start gap-2.5 p-3.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] tile-gradient text-white">
                  <Target className="h-3.5 w-3.5" />
                </span>
                <p className="text-[12px] leading-relaxed text-muted">
                  <strong className="font-semibold text-ink">{s.goalLabel}</strong> {s.goal}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center text-[16px] font-semibold tracking-[-0.01em]">{roadmap.footer}</Reveal>
      </Container>
    </section>
  );
}
