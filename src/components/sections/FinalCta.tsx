"use client";

import { Rocket, Check, Send, ArrowUpRight, Compass } from "lucide-react";
import { brand, finalCta, footer } from "@/content/fr";
import { Container, HeadingWithTile, IconTile, PillButton, Reveal, Wordmark } from "@/components/shared";
import { WhatsAppButton } from "@/components/Booking";

function SocialIcon({ label, path }: { label: string; path: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink/70 transition hover:bg-surface-2 hover:text-ink"
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
        <path d={path} />
      </svg>
    </a>
  );
}

const socials = [
  { label: "X", path: "M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-6.9L4.8 22H1.7l8.1-9.3L1 2h7l4.8 6.3L18.9 2Zm-1.2 18h1.9L7.4 3.9H5.4L17.7 20Z" },
  {
    label: "Instagram",
    path: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 2.8c-2.5 0-2.8 0-3.8.1-3.4.2-5.1 1.8-5.3 5.3-.1 1-.1 1.3-.1 3.8s0 2.8.1 3.8c.2 3.4 1.8 5.1 5.3 5.3 1 .1 1.3.1 3.8.1s2.8 0 3.8-.1c3.4-.2 5.1-1.8 5.3-5.3.1-1 .1-1.3.1-3.8s0-2.8-.1-3.8c-.2-3.4-1.8-5.1-5.3-5.3-1-.1-1.3-.1-3.8-.1Z",
  },
  {
    label: "LinkedIn",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75ZM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.95c0-1.18-.02-2.7-1.65-2.7-1.65 0-1.9 1.29-1.9 2.62V21h-4V9.75Z",
  },
];

export function FinalCta() {
  return (
    <section className="mt-8 rounded-t-[32px] bg-white">
      <Container className="flex flex-col items-center pb-20 pt-24 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2 py-1 text-[11px] font-medium shadow-[0_1px_2px_rgba(16,24,40,.05)]">
            <IconTile icon={Compass} variant="green" className="!h-4 !w-4 !rounded-[5px]" />
            {finalCta.badge}
          </span>
        </Reveal>
        <Reveal delay={0.05} className="mt-5 max-w-[880px]">
          <HeadingWithTile
            before={finalCta.titleBefore}
            highlight={finalCta.titleHighlight}
            icon={Rocket}
            className="text-[30px] leading-[1.08] sm:text-[44px]"
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-6 max-w-[620px] space-y-2 text-[14.5px] leading-relaxed text-muted">
          {finalCta.paragraphs.map((p, i) => (
            <p key={p} className={i === 0 ? "font-semibold text-ink" : undefined}>
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.12}>
          <ul className="mt-7 flex flex-wrap justify-center gap-2">
            {finalCta.chips.map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 py-1.5 text-[12.5px] font-medium"
              >
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-blue text-white">
                  <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                </span>
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13.5px] text-muted">{finalCta.after}</p>
        </Reveal>
        <Reveal delay={0.15} className="mt-6 max-w-[560px] space-y-1 text-[14px] text-muted">
          {finalCta.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
          <p className="pt-4 text-[17px] font-semibold tracking-[-0.02em] text-ink">{finalCta.question}</p>
        </Reveal>
        <Reveal delay={0.2} className="mt-6 flex flex-col items-center">
          <PillButton href={brand.checkoutUrl} size="lg" icon={ArrowUpRight}>
            {finalCta.cta}
          </PillButton>
          <WhatsAppButton size="lg" className="mt-3" />
          <p className="mt-4 text-[12.5px] text-subtle">{finalCta.micro}</p>
        </Reveal>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white">
      <Container className="relative">
        <div className="flex items-center justify-between border-t border-line pt-10">
          <Wordmark className="!text-[22px]" />
          <div className="flex items-center gap-2">
            <span className="mr-2 text-[12px] text-subtle">{footer.social}</span>
            {socials.map((s) => (
              <SocialIcon key={s.label} {...s} />
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-[12px] font-semibold">{footer.contactTitle}</p>
            <a
              href="mailto:contact@example.com"
              className="mt-3 inline-flex items-center gap-3 rounded-[12px] border border-line bg-[#f3f7ff] px-3 py-2.5 transition hover:shadow-[var(--shadow-soft)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue text-white">
                <Send className="h-3.5 w-3.5" />
              </span>
              <span className="text-left">
                <span className="block text-[12px] font-semibold">{footer.contactTitle}</span>
                <span className="block text-[11px] text-muted">{footer.contactText}</span>
              </span>
            </a>
          </div>
          <div className="grid grid-cols-3 gap-10 sm:gap-16">
            {footer.columns.map((c) => (
              <div key={c.title}>
                <p className="text-[12px] font-semibold">{c.title}</p>
                <ul className="mt-3 space-y-2">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-[12px] text-muted transition hover:text-ink">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* wordmark géant */}
        <div aria-hidden className="pointer-events-none relative mt-10 h-[clamp(90px,19vw,230px)] select-none overflow-hidden">
          <p
            className="absolute inset-x-0 top-0 text-center text-[clamp(110px,24vw,300px)] font-semibold leading-[0.85] tracking-[-0.07em]"
            style={{
              backgroundImage: "linear-gradient(180deg,#e6e6ec 0%,#f3f3f6 60%,rgba(255,255,255,0) 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            clarity
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-line py-6 text-[11px] text-subtle sm:flex-row">
          <span>{footer.copyright}</span>
          <span className="flex gap-4">
            {footer.legal.map((l) => (
              <a key={l} href="#" className="hover:text-ink">
                {l}
              </a>
            ))}
          </span>
        </div>
      </Container>
    </footer>
  );
}
