"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, Compass, Target, TrendingUp, User, Sparkles, CircleCheck, Flag, Rocket } from "lucide-react";
import clsx from "clsx";
import { hero } from "@/content/fr";
import { CheckDot, Container, IconTile, PillButton, Reveal } from "@/components/shared";
import { VslVideo } from "@/components/VslVideo";

const grayAvatars = [
  { x: "12%", y: "30%", s: 34 },
  { x: "17%", y: "56%", s: 30 },
  { x: "10%", y: "78%", s: 44 },
  { x: "25%", y: "77%", s: 28 },
  { x: "30%", y: "44%", s: 30 },
];

const leftChips = [
  { x: "21%", y: "38%", r: 8 },
  { x: "6%", y: "48%", r: 6 },
  { x: "20%", y: "68%", r: -8 },
  { x: "27%", y: "58%", r: 3 },
];

const colorAvatars = [
  { x: "56%", y: "36%", s: 46, emoji: "👩‍🦰", bg: "#FFE3C2" },
  { x: "78%", y: "43%", s: 54, emoji: "👩‍💼", bg: "#FFD6E2" },
  { x: "65%", y: "64%", s: 38, emoji: "🧔", bg: "#DCEBFF" },
  { x: "73%", y: "86%", s: 38, emoji: "👨‍💻", bg: "#E4F7E9" },
];

const rightChips = [
  { x: "62%", y: "46%", r: -12, icon: Target },
  { x: "52%", y: "76%", r: 10, icon: CircleCheck },
  { x: "80%", y: "62%", r: -6, icon: Flag },
  { x: "66%", y: "92%", r: 6, icon: Rocket },
];

function FunnelVisual() {
  const reduce = useReducedMotion();
  return (
    <div
      aria-hidden
      className="relative mx-auto mt-4 aspect-[1200/460] w-full max-w-[1200px] select-none [mask-image:linear-gradient(90deg,transparent_0%,#000_5%,#000_95%,transparent_100%)]"
    >
      {/* halos */}
      <div className="absolute inset-x-[8%] top-[18%] h-[70%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(201,198,255,.75),transparent)] blur-2xl" />
      <div className="absolute left-[38%] top-[30%] h-[50%] w-[24%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(79,168,255,.35),transparent)] blur-2xl" />

      {/* surface courbe */}
      <svg viewBox="0 0 1200 460" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="band" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#f1f0ff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#e6e9ff" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d9d6ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#b8c4ff" stopOpacity="1" />
            <stop offset="100%" stopColor="#d9d6ff" stopOpacity="0" />
          </linearGradient>
          <filter id="soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
        </defs>
        <path
          d="M0,30 C320,30 420,150 600,150 C780,150 880,30 1200,30 L1200,440 C880,440 780,360 600,360 C420,360 320,440 0,440 Z"
          fill="url(#band)"
        />
        <path
          d="M0,30 C320,30 420,150 600,150 C780,150 880,30 1200,30"
          fill="none"
          stroke="url(#edge)"
          strokeWidth="1.5"
          filter="url(#soft)"
        />
        <path
          d="M0,440 C320,440 420,360 600,360 C780,360 880,440 1200,440"
          fill="none"
          stroke="url(#edge)"
          strokeWidth="1.2"
          opacity="0.6"
        />
      </svg>

      {/* barre centrale */}
      <div className="absolute left-1/2 top-[22%] h-[64%] w-[7px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#7aa8ff] via-blue to-[#7b5cff] shadow-[0_0_24px_6px_rgba(37,99,255,.35)]" />
      {!reduce ? (
        <motion.span
          className="absolute left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_4px_rgba(255,255,255,.9)]"
          initial={{ top: "24%" }}
          animate={{ top: ["24%", "82%", "24%"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}

      {/* pastilles bleues flottantes */}
      <span className="absolute left-[46.5%] top-[56%] inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue text-white shadow-[0_6px_16px_-4px_rgba(37,99,255,.7)] ring-2 ring-white">
        <TrendingUp className="h-3.5 w-3.5" strokeWidth={2.6} />
      </span>
      <span className="animate-float absolute left-[88%] top-[14%] inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue text-white shadow-[0_6px_16px_-4px_rgba(37,99,255,.7)] ring-2 ring-white">
        <TrendingUp className="h-4 w-4" strokeWidth={2.6} />
      </span>

      {/* gauche : gris */}
      {grayAvatars.map((a, i) => (
        <span
          key={i}
          className="animate-float absolute inline-flex items-center justify-center rounded-full bg-gradient-to-b from-white to-[#ececf1] text-[#c4c4cc] shadow-[0_6px_16px_-6px_rgba(16,24,40,.25)] ring-1 ring-line"
          style={{ left: a.x, top: a.y, width: `${a.s / 12}%`, aspectRatio: "1", animationDelay: `${i * 0.7}s` }}
        >
          <User className="h-1/2 w-1/2" fill="currentColor" strokeWidth={0} />
        </span>
      ))}
      {hero.leftChips.map((label, i) => {
        const c = leftChips[i];
        return (
          <span
            key={label}
            className={clsx(
              "absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-[7px] border border-line bg-white/90 px-2 py-1 text-[clamp(6px,0.9vw,10.5px)] font-medium text-subtle shadow-[0_4px_10px_-6px_rgba(16,24,40,.3)]",
              i > 1 && "max-sm:hidden",
            )}
            style={{ left: c.x, top: c.y, transform: `rotate(${c.r}deg)` }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#d4d4d8]" />
            {label}
          </span>
        );
      })}

      {/* droite : couleur */}
      {colorAvatars.map((a, i) => (
        <span
          key={i}
          className="animate-float absolute"
          style={{ left: a.x, top: a.y, width: `${a.s / 12}%`, aspectRatio: "1", animationDelay: `${i * 0.9}s` }}
        >
          <span
            className="flex h-full w-full items-center justify-center rounded-full ring-[3px] ring-white shadow-[0_8px_20px_-8px_rgba(16,24,40,.45)]"
            style={{ background: a.bg, fontSize: `clamp(12px, ${a.s / 26}vw, ${a.s * 0.58}px)` }}
          >
            {a.emoji}
          </span>
          <span className="absolute -right-0.5 -top-0.5 inline-flex h-[34%] w-[34%] items-center justify-center rounded-full bg-success text-white ring-2 ring-white">
            <Check className="h-[70%] w-[70%]" strokeWidth={3.5} />
          </span>
        </span>
      ))}
      {hero.rightChips.map((label, i) => {
        const c = rightChips[i];
        const Icon = c.icon;
        return (
          <span
            key={label}
            className={clsx(
              "absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-[7px] border border-line bg-white px-2 py-1 text-[clamp(6px,0.9vw,10.5px)] font-medium text-ink shadow-[0_6px_14px_-6px_rgba(16,24,40,.35)]",
              i > 1 && "max-sm:hidden",
            )}
            style={{ left: c.x, top: c.y, transform: `rotate(${c.r}deg)` }}
          >
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[4px] bg-blue text-white">
              <Icon className="h-2.5 w-2.5" strokeWidth={2.6} />
            </span>
            {label}
          </span>
        );
      })}
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-14 sm:pt-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,#ffffff_0%,transparent_70%)]" />
      <Container className="relative flex flex-col items-center text-center">
        <Reveal>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2 py-1 text-[11px] font-medium text-ink shadow-[0_1px_2px_rgba(16,24,40,.05)]">
            <IconTile icon={Compass} variant="green" className="!h-4 !w-4 !rounded-[5px]" />
            {hero.badge}
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-5 max-w-[1040px] text-[36px] font-semibold leading-[1.04] tracking-[-0.045em] text-balance sm:text-[48px] lg:text-[56px]">
            <span className="block">
              {hero.titleA}{" "}
              <span className="whitespace-nowrap">
                <IconTile icon={Target} className="mr-[0.14em]" />
                {hero.titleTileWord}
              </span>
            </span>
            <span className="block">
              {hero.titleB} <span className="text-gradient">{hero.titleGradient}</span>
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.08} className="mt-8 w-full max-w-[820px]">
          <VslVideo {...hero.vsl} />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-[560px] text-[15px] leading-relaxed text-muted">{hero.subtitle}</p>
        </Reveal>

        <Reveal delay={0.15} className="mt-7">
          <PillButton href="#offre" icon={Sparkles}>
            {hero.cta}
          </PillButton>
        </Reveal>

        <Reveal delay={0.2}>
          <ul className="mt-6 flex max-w-[820px] flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {hero.bullets.map((b) => (
              <li key={b} className="inline-flex items-center gap-1.5 text-[12.5px] text-muted">
                <CheckDot tone="green" />
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>

      <Reveal delay={0.25} className="px-2">
        <FunnelVisual />
      </Reveal>

      <Container>
        <Reveal className="mx-auto mt-6 max-w-[660px] space-y-3 text-center text-[15px] leading-relaxed text-muted">
          {hero.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            {hero.bodyStrongPrefix}
            <strong className="font-semibold text-ink">{hero.bodyStrong}</strong>
          </p>
          <p>{hero.bodyEnd}</p>
        </Reveal>
      </Container>
    </section>
  );
}
