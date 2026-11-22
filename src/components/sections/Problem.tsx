"use client";

import { motion } from "motion/react";
import {
  BarChart3,
  Lightbulb,
  Rocket,
  Megaphone,
  PenLine,
  Package,
  Video,
  HelpCircle,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Clock,
  Wallet,
  Users,
  CalendarDays,
} from "lucide-react";
import clsx from "clsx";
import type { ReactNode } from "react";
import { problem } from "@/content/fr";
import { Avatar, Container, HeadingWithTile, PillButton, Reveal, SectionHead } from "@/components/shared";

function ProblemCard({
  item,
  mockup,
  className,
  mockupClass,
}: {
  item: (typeof problem.items)[number];
  mockup: ReactNode;
  className?: string;
  mockupClass?: string;
}) {
  return (
    <Reveal className={clsx("card flex flex-col overflow-hidden", className)}>
      <div aria-hidden className={clsx("relative flex-1 overflow-hidden", mockupClass ?? "min-h-[190px]")}>
        {mockup}
      </div>
      <div className="p-5 pt-3">
        <span className="text-[11px] font-semibold tracking-wide text-subtle">{item.n}</span>
        <h3 className="mt-1 text-[14.5px] font-semibold tracking-[-0.01em]">{item.title}</h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{item.text}</p>
      </div>
    </Reveal>
  );
}

/* 01 — idées éparpillées qui convergent */
function IdeasMockup() {
  const icons = [
    { I: Lightbulb, x: "14%", y: "12%", c: "#FFE3C2" },
    { I: Rocket, x: "38%", y: "4%", c: "#DCEBFF" },
    { I: Megaphone, x: "62%", y: "9%", c: "#FFD6E2" },
    { I: PenLine, x: "82%", y: "16%", c: "#E4F7E9" },
    { I: Video, x: "24%", y: "34%", c: "#EEE4FF" },
    { I: Package, x: "72%", y: "36%", c: "#FFF1C2" },
  ];
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-x-[8%] top-[8%] h-[85%] bg-[linear-gradient(180deg,transparent,rgba(37,99,255,.06))] [clip-path:polygon(0_0,100%_0,62%_78%,38%_78%)]" />
      {icons.map(({ I, x, y, c }, i) => (
        <span
          key={i}
          className="animate-float absolute inline-flex h-9 w-9 items-center justify-center rounded-full ring-[3px] ring-white shadow-[0_6px_14px_-6px_rgba(16,24,40,.35)]"
          style={{ left: x, top: y, background: c, animationDelay: `${i * 0.6}s` }}
        >
          <I className="h-4 w-4 text-ink/70" />
        </span>
      ))}
      <span className="absolute left-1/2 top-[58%] inline-flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full tile-gradient text-white ring-4 ring-white">
        <HelpCircle className="h-6 w-6" />
      </span>
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
        <span className="rounded-full border border-line bg-white px-2 py-1 text-[10px] text-subtle opacity-60">Projet A</span>
        <span className="rounded-full border border-line bg-white px-2 py-1 text-[10px] font-medium text-ink shadow-[var(--shadow-soft)]">
          Quelle priorité ?
        </span>
        <span className="rounded-full border border-line bg-white px-2 py-1 text-[10px] text-subtle opacity-60">Projet B</span>
      </div>
    </div>
  );
}

/* 02 — waveform irrégulière */
function WaveMockup() {
  const bars = [18, 26, 40, 22, 12, 52, 64, 30, 10, 8, 14, 44, 70, 36, 16, 9, 22, 58, 28, 12, 34, 48, 20, 10];
  return (
    <div className="absolute inset-0 p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-ink">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" /> Ce mois-ci
        </span>
        <span className="text-[10px] text-subtle">Opportunités</span>
      </div>
      <div className="mt-4 flex h-[90px] items-center gap-[4px]">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            className={clsx("w-full rounded-full", h > 30 ? "bg-success" : "bg-success/35")}
            initial={{ height: 4 }}
            whileInView={{ height: h * 1.2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.025, ease: "easeOut" }}
          />
        ))}
      </div>
    </div>
  );
}

/* 03 — heures vs revenus */
function EffortMockup() {
  const rows = [
    { label: "Heures travaillées", val: "+38 %", tone: "up" },
    { label: "Revenus", val: "+2 %", tone: "flat" },
    { label: "Heures travaillées", val: "+41 %", tone: "up" },
    { label: "Nouveaux clients", val: "0", tone: "flat" },
  ];
  return (
    <div className="absolute inset-0 flex flex-col gap-2 px-5 pt-5">
      {rows.slice(0, 2).map((r, i) => (
        <Row key={i} {...r} faded={i === 0} />
      ))}
      <div className="relative -mx-5 my-1 flex h-[64px] items-center justify-center bg-[linear-gradient(90deg,#6f7dff,#2563ff_45%,#4fa8ff)] shadow-[0_10px_30px_-10px_rgba(37,99,255,.7)] [clip-path:polygon(0_12%,100%_0,100%_88%,0_100%)]">
        <span className="text-[22px] font-semibold tracking-[-0.06em] text-white">
          efforts ≠ résultats
        </span>
      </div>
      {rows.slice(2).map((r, i) => (
        <Row key={i} {...r} faded={i === 1} />
      ))}
    </div>
  );
}
function Row({ label, val, tone, faded }: { label: string; val: string; tone: string; faded?: boolean }) {
  return (
    <div className={clsx("flex items-center gap-2.5 rounded-[10px] border border-line bg-white px-3 py-2 shadow-[var(--shadow-soft)]", faded && "opacity-50")}>
      <span
        className={clsx(
          "inline-flex h-5 w-5 items-center justify-center rounded-full",
          tone === "up" ? "bg-success/15 text-success" : "bg-danger/12 text-danger",
        )}
      >
        {tone === "up" ? <Clock className="h-3 w-3" /> : <Wallet className="h-3 w-3" />}
      </span>
      <span className="text-[11px] font-medium text-ink">{label}</span>
      <span className={clsx("ml-auto text-[11px] font-semibold", tone === "up" ? "text-success" : "text-danger")}>{val}</span>
    </div>
  );
}

/* 04 — offres identiques */
function SameOffersMockup() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-2.5 px-5">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={clsx(
            "w-[30%] rounded-[12px] border bg-white p-2.5 shadow-[var(--shadow-soft)]",
            i === 1 ? "z-10 scale-110 border-blue/40 ring-4 ring-blue/10" : "border-line opacity-70",
          )}
        >
          <div className="h-10 rounded-[8px] bg-surface-2" />
          <div className="mt-2 h-1.5 w-3/4 rounded-full bg-[#e4e4ea]" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-[#ececf1]" />
          <div className="mt-2.5 flex items-center justify-between">
            <span className="text-[9.5px] font-semibold text-ink">Offre</span>
            {i === 1 ? (
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-blue text-[9px] font-bold text-white">?</span>
            ) : (
              <span className="h-3 w-6 rounded-full bg-[#ececf1]" />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/* 05 — orbite de doutes */
function OrbitMockup() {
  const chips = [
    { I: Megaphone, label: "Publicité ?", x: "4%", y: "16%" },
    { I: Package, label: "Offre ?", x: "64%", y: "8%" },
    { I: PenLine, label: "Contenu ?", x: "62%", y: "70%" },
    { I: CalendarDays, label: "Planning ?", x: "6%", y: "72%" },
  ];
  return (
    <div className="absolute inset-0">
      <div className="absolute left-1/2 top-1/2 h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-[radial-gradient(closest-side,rgba(37,99,255,.10),transparent)]" />
      <div className="absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line" />
      <span className="absolute left-1/2 top-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full tile-gradient text-white ring-4 ring-white">
        <HelpCircle className="h-6 w-6" />
      </span>
      {chips.map(({ I, label, x, y }, i) => (
        <span
          key={label}
          className="animate-float absolute inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2 py-1 text-[10.5px] font-medium shadow-[var(--shadow-soft)]"
          style={{ left: x, top: y, animationDelay: `${i * 0.8}s` }}
        >
          <I className="h-3 w-3 text-blue" />
          {label}
        </span>
      ))}
    </div>
  );
}

/* 06 — tout repose sur vous */
function SoloMockup() {
  const tasks = ["Marketing", "Vente", "Stratégie", "Organisation"];
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="absolute top-[22%] h-[60%] w-[62%] rotate-[-4deg] rounded-[14px] border border-line bg-white/60" />
      <div className="relative w-[70%] rounded-[14px] border border-line bg-white p-3 shadow-[var(--shadow-card)]">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10.5px] font-semibold">Tâches de la semaine</span>
          <Users className="h-3.5 w-3.5 text-subtle" />
        </div>
        {tasks.map((t) => (
          <div key={t} className="flex items-center justify-between border-t border-line py-1.5 first:border-t-0">
            <span className="text-[10.5px] text-muted">{t}</span>
            <Avatar emoji="🙋" bg="#FFE3C2" size={18} ring={false} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Problem() {
  const [i1, i2, i3, i4, i5, i6] = problem.items;
  return (
    <section id="probleme" className="py-20 sm:py-24">
      <Container>
        <SectionHead
          label={problem.label}
          subtitle={
            <>
              {problem.subtitle.map((s) => (
                <span key={s} className="block">
                  {s}
                </span>
              ))}
            </>
          }
        >
          <HeadingWithTile
            before={problem.titleBefore}
            highlight={problem.titleHighlight}
            after={problem.titleAfter}
            icon={BarChart3}
            className="text-[30px] leading-[1.1] sm:text-[38px]"
          />
        </SectionHead>

        <Reveal className="mt-8 text-center">
          <span className="inline-flex items-center gap-2 text-[13px] font-medium text-ink">
            <ArrowRight className="h-3.5 w-3.5 rotate-90 text-blue" />
            {problem.question}
          </span>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[repeat(6,minmax(0,auto))]">
          <ProblemCard item={i1} mockup={<IdeasMockup />} className="lg:col-start-1 lg:row-span-3 lg:row-start-1" mockupClass="min-h-[230px]" />
          <ProblemCard item={i2} mockup={<WaveMockup />} className="lg:col-start-2 lg:row-span-2 lg:row-start-1" mockupClass="min-h-[150px]" />
          <ProblemCard item={i3} mockup={<EffortMockup />} className="lg:col-start-3 lg:row-span-3 lg:row-start-1" mockupClass="min-h-[250px]" />
          <ProblemCard item={i4} mockup={<SameOffersMockup />} className="lg:col-start-1 lg:row-span-3 lg:row-start-4" mockupClass="min-h-[210px]" />
          <ProblemCard item={i5} mockup={<OrbitMockup />} className="lg:col-start-2 lg:row-span-2 lg:row-start-3" mockupClass="min-h-[190px]" />
          <ProblemCard item={i6} mockup={<SoloMockup />} className="lg:col-start-2 lg:row-span-2 lg:row-start-5" mockupClass="min-h-[180px]" />

          {/* carte dégradée de conclusion */}
          <Reveal className="card flex flex-col overflow-hidden md:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-3 lg:row-start-4">
            <div aria-hidden className="mesh-gradient relative min-h-[150px] flex-1">
              <span className="absolute left-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/25 text-white ring-1 ring-white/40 backdrop-blur">
                <Sparkles className="h-5 w-5" />
              </span>
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
            </div>
            <div className="p-5 pt-2">
              <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.02em]">{problem.conclusionTitle}</h3>
              {problem.conclusionText.map((t) => (
                <p key={t} className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  {t}
                </p>
              ))}
              <PillButton href="#methode" size="sm" icon={ArrowUpRight} className="mt-4">
                {problem.conclusionCta}
              </PillButton>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
