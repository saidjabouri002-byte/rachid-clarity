"use client";

import { motion } from "motion/react";
import { Layers, ArrowUpRight, Search, Target, Users, ChevronRight, CircleCheck, FileText } from "lucide-react";
import type { ReactNode } from "react";
import { solution } from "@/content/fr";
import { Container, HeadingWithTile, PillButton, Reveal, SectionHead } from "@/components/shared";

function ClarifyMockup() {
  const rows = [
    { I: Search, t: "Blocage identifié", s: "Prospection irrégulière" },
    { I: Target, t: "Objectif défini", s: "3 clients / mois" },
    { I: Users, t: "Cible clarifiée", s: "Client idéal validé" },
  ];
  return (
    <div className="space-y-2">
      {rows.map(({ I, t, s }, i) => (
        <div key={t} className="flex items-center gap-2.5 rounded-[10px] border border-line bg-white px-2.5 py-2 shadow-[var(--shadow-soft)]">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] bg-blue/10 text-blue">
            <I className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold leading-tight">{t}</p>
            <p className="truncate text-[10px] text-subtle">{s}</p>
          </div>
          <span className="self-start text-[9px] text-subtle">il y a {i + 1} min</span>
        </div>
      ))}
    </div>
  );
}

function OfferMockup() {
  return (
    <div className="rounded-[12px] border border-line bg-white p-2.5 shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between border-b border-line pb-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
          <FileText className="h-3.5 w-3.5" /> Votre offre
        </span>
        <span className="text-[9.5px] text-subtle">v2</span>
      </div>
      <div className="mt-2.5 flex gap-2.5">
        <div className="h-14 w-14 shrink-0 rounded-[8px] bg-[linear-gradient(135deg,#dcebff,#eee4ff)]" />
        <div className="flex-1">
          <p className="text-[10.5px] font-semibold leading-tight">Proposition de valeur</p>
          <p className="mt-0.5 text-[9.5px] font-medium text-blue">Différenciée ✓</p>
          <div className="mt-2 rounded-[6px] bg-ink py-1 text-center text-[9.5px] font-medium text-white">Présenter</div>
        </div>
      </div>
      <div className="mt-2.5 h-1.5 w-3/4 rounded-full bg-[#ececf1]" />
      <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#f1f1f4]" />
    </div>
  );
}

function PipelineMockup() {
  const steps = [
    { l: "Prospects", v: "48", w: "100%" },
    { l: "Rendez-vous", v: "12", w: "62%" },
    { l: "Clients", v: "4", w: "34%" },
  ];
  return (
    <div className="space-y-2.5 rounded-[12px] border border-line bg-white p-3 shadow-[var(--shadow-soft)]">
      {steps.map((s, i) => (
        <div key={s.l}>
          <div className="mb-1 flex items-center justify-between text-[10.5px]">
            <span className="inline-flex items-center gap-1 text-muted">
              {i > 0 ? <ChevronRight className="h-3 w-3" /> : null}
              {s.l}
            </span>
            <span className="font-semibold">{s.v}</span>
          </div>
          <div className="h-2 rounded-full bg-surface-2">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue to-blue-2"
              initial={{ width: 0 }}
              whileInView={{ width: s.w }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.15 }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ChartMockup() {
  return (
    <div className="rounded-[12px] border border-line bg-white p-3 shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold">Croissance</span>
        <span className="flex gap-2 text-[8.5px] text-subtle">
          <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-blue" />Actions</span>
          <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-[#8b5cf6]" />Leads</span>
          <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />Ventes</span>
        </span>
      </div>
      <svg viewBox="0 0 200 90" className="mt-2 h-[88px] w-full">
        {[18, 38, 58, 78].map((y) => (
          <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#eef0f4" strokeWidth="1" />
        ))}
        <motion.path
          d="M0,70 C20,60 30,72 50,58 S80,40 100,52 S140,30 160,34 S190,18 200,14"
          fill="none" stroke="#2563ff" strokeWidth="2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }}
        />
        <motion.path
          d="M0,80 C25,74 35,66 55,70 S90,54 110,60 S150,44 170,46 S190,36 200,30"
          fill="none" stroke="#8b5cf6" strokeWidth="2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.15 }}
        />
        <motion.path
          d="M0,84 C30,82 45,78 70,76 S110,70 130,64 S170,56 200,48"
          fill="none" stroke="#38bdf8" strokeWidth="2"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.3 }}
        />
      </svg>
      <div className="flex justify-between text-[8px] text-subtle">
        <span>S1</span><span>S3</span><span>S5</span><span>S7</span><span>S9</span><span>S12</span>
      </div>
    </div>
  );
}

const mockups: ReactNode[] = [<ClarifyMockup key="a" />, <OfferMockup key="b" />, <PipelineMockup key="c" />, <ChartMockup key="d" />];

export function Solution() {
  return (
    <section id="methode" className="py-20 sm:py-24">
      <Container>
        <SectionHead
          label={solution.label}
          subtitle={
            <>
              <span className="block font-medium text-ink">{solution.tagline}</span>
              <span className="mt-2 block">{solution.subtitle}</span>
            </>
          }
        >
          <HeadingWithTile
            before={solution.titleBefore}
            highlight={solution.titleHighlight}
            icon={Layers}
            className="text-[30px] leading-[1.1] sm:text-[38px]"
          />
        </SectionHead>

        <Reveal className="mt-10 text-center text-[12.5px] text-muted">{solution.intro}</Reveal>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solution.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className="card flex flex-col p-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 items-center rounded-full bg-blue px-2 text-[9.5px] font-semibold text-white">
                  ÉTAPE {i + 1}
                </span>
                <CircleCheck className="h-3.5 w-3.5 text-subtle" />
              </div>
              <h3 className="mt-3 text-[14px] font-semibold tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-1 text-[12px] leading-relaxed text-muted">{s.text}</p>
              <div aria-hidden className="subcard mt-4 flex-1 p-3">
                {mockups[i]}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-10 max-w-[620px] text-center">
          {solution.lines.map((l) => (
            <p key={l} className="text-[14px] text-muted">
              {l}
            </p>
          ))}
          <p className="mt-2 text-[15px] font-semibold text-ink">{solution.lineStrong}</p>
          <PillButton href="#mecanisme" icon={ArrowUpRight} className="mt-6">
            {solution.cta}
          </PillButton>
        </Reveal>
      </Container>
    </section>
  );
}
