"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, Sparkles, type LucideIcon } from "lucide-react";
import clsx from "clsx";
import type { ReactNode } from "react";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx("mx-auto w-full max-w-[1120px] px-5 sm:px-6", className)}>{children}</div>;
}

export function Reveal({
  children,
  className,
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      id={id}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border border-line bg-white px-2.5 py-1 text-[11px] font-medium text-muted shadow-[0_1px_2px_rgba(16,24,40,.04)]",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function IconTile({
  icon: Icon,
  size = "md",
  className,
  variant = "blue",
}: {
  icon: LucideIcon;
  size?: "sm" | "md" | "lg";
  className?: string;
  variant?: "blue" | "white" | "green";
}) {
  const dims = {
    sm: "h-[0.95em] w-[0.95em] rounded-[0.22em]",
    md: "h-[0.95em] w-[0.95em] rounded-[0.24em]",
    lg: "h-12 w-12 rounded-[12px]",
  }[size];
  const variants = {
    blue: "tile-gradient text-white",
    white: "bg-white text-blue shadow-[0_6px_14px_-4px_rgba(0,0,0,.25)]",
    green:
      "bg-gradient-to-b from-[#4ade80] to-[#16a34a] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_6px_14px_-4px_rgba(22,163,74,.5)]",
  }[variant];
  return (
    <span
      aria-hidden
      className={clsx(
        "inline-flex shrink-0 items-center justify-center align-[-0.12em]",
        dims,
        variants,
        className,
      )}
    >
      <Icon className="h-[58%] w-[58%]" strokeWidth={2.4} />
    </span>
  );
}

/** H2 avec icône-tuile inline juste avant le mot-clé en dégradé. */
export function HeadingWithTile({
  before,
  highlight,
  after,
  icon,
  as: Tag = "h2",
  className,
  invert = false,
  tight = false,
}: {
  before?: string;
  highlight: string;
  after?: string;
  icon: LucideIcon;
  as?: "h1" | "h2";
  className?: string;
  invert?: boolean;
  tight?: boolean;
}) {
  // Sur mobile, la phrase d'accroche (tout avant la dernière ponctuation forte) passe en petite ligne
  // au-dessus du titre, pour que le titre lui-même tienne en 3 lignes. Sur desktop, rien ne change.
  const cut = before ? Math.max(before.lastIndexOf(". "), before.lastIndexOf("? "), before.lastIndexOf(": ")) : -1;
  const lead = cut > 0 ? before!.slice(0, cut + 1) : "";
  const rest = cut > 0 ? before!.slice(cut + 2) : before;
  return (
    <Tag
      className={clsx(
        "font-semibold text-balance",
        tight ? "tracking-[-0.03em]" : "tracking-[-0.035em]",
        invert ? "text-white" : "text-ink",
        className,
      )}
    >
      {lead ? (
        <span
          data-lead
          className={clsx(
            "mb-2 block text-[16px] font-medium leading-snug tracking-[-0.01em] sm:mb-0 sm:inline sm:text-[1em] sm:font-semibold sm:leading-[inherit] sm:tracking-[inherit]",
            invert ? "text-white/70 sm:text-white" : "text-muted sm:text-ink",
          )}
        >
          {lead}{" "}
        </span>
      ) : null}
      {rest ? <>{rest} </> : null}
      <span className="whitespace-nowrap">
        <IconTile icon={icon} variant={invert ? "white" : "blue"} className="mr-[0.18em]" />
        <span className={invert ? "text-white underline decoration-white/40 underline-offset-[0.12em]" : "text-gradient"}>
          {highlight}
        </span>
      </span>
      {after ? <> {after}</> : null}
    </Tag>
  );
}

export function PillButton({
  children,
  href,
  icon: Icon = Sparkles,
  size = "md",
  className,
  variant = "dark",
  onClick,
  target,
}: {
  children: ReactNode;
  href?: string;
  icon?: LucideIcon;
  size?: "sm" | "md" | "lg";
  className?: string;
  variant?: "dark" | "light" | "whatsapp";
  onClick?: () => void;
  target?: string;
}) {
  const sizes = {
    sm: "h-8 pl-3.5 pr-1.5 text-[12px] gap-2",
    md: "h-11 pl-5 pr-2 text-[13px] gap-3",
    lg: "h-13 pl-6 pr-2 text-[14px] gap-3",
  }[size];
  const variants = {
    dark: "bg-ink text-white shadow-[var(--shadow-btn)] hover:bg-[#1b1b22]",
    light: "bg-white text-ink shadow-[var(--shadow-soft)] border border-line",
    whatsapp: "bg-[#25D366] text-white shadow-[0_8px_20px_-8px_rgba(37,211,102,.7)] hover:bg-[#1fbe5b]",
  }[variant];
  const Tag = href ? "a" : "button";
  return (
    <Tag
      {...(href
        ? { href, target, rel: target === "_blank" ? "noopener noreferrer" : undefined }
        : { type: "button" as const })}
      onClick={onClick}
      className={clsx(
        "cursor-pointer",
        "group inline-flex shrink-0 items-center whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5",
        sizes,
        variants,
        className,
      )}
    >
      <span>{children}</span>
      <span
        className={clsx(
          "inline-flex items-center justify-center rounded-full transition-transform duration-200 group-hover:rotate-12",
          size === "sm" ? "h-5 w-5" : "h-7 w-7",
          variant === "light" ? "bg-ink text-white" : variant === "whatsapp" ? "bg-white/20" : "bg-white/12",
        )}
      >
        <Icon className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} strokeWidth={2.2} />
      </span>
    </Tag>
  );
}

export function CheckDot({ tone = "blue", className }: { tone?: "blue" | "green" | "dark"; className?: string }) {
  const tones = {
    blue: "bg-blue/10 text-blue",
    green: "bg-success/12 text-success",
    dark: "bg-ink text-white",
  }[tone];
  return (
    <span className={clsx("inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full", tones, className)}>
      <Check className="h-3 w-3" strokeWidth={3} />
    </span>
  );
}

export function SectionHead({
  label,
  children,
  subtitle,
  className,
}: {
  label: string;
  children: ReactNode;
  subtitle?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={clsx("mx-auto flex max-w-[760px] flex-col items-center text-center", className)}>
      <SectionLabel>{label}</SectionLabel>
      <div className="mt-4">{children}</div>
      {subtitle ? <div className="mt-4 max-w-[560px] text-[14px] leading-relaxed text-muted">{subtitle}</div> : null}
    </Reveal>
  );
}

export function Wordmark({ className, invert }: { className?: string; invert?: boolean }) {
  return (
    <span
      className={clsx(
        "text-[19px] font-semibold tracking-[-0.06em]",
        invert ? "text-white" : "text-ink",
        className,
      )}
    >
      clarity<sup className="ml-[1px] text-[0.55em] font-medium">°</sup>
    </span>
  );
}

export function Avatar({ emoji, bg, size = 40, ring = true }: { emoji: string; bg: string; size?: number; ring?: boolean }) {
  return (
    <span
      aria-hidden
      className={clsx(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        ring && "ring-[3px] ring-white shadow-[0_6px_16px_-6px_rgba(16,24,40,.35)]",
      )}
      style={{ width: size, height: size, background: bg, fontSize: size * 0.56 }}
    >
      {emoji}
    </span>
  );
}
