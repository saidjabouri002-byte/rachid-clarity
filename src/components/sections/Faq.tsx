"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircleQuestion, Plus, ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { faq } from "@/content/fr";
import { Container, HeadingWithTile, PillButton, Reveal, SectionHead } from "@/components/shared";

function Item({ q, a, id }: { q: string; a: string; id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={clsx("rounded-[12px] border border-line bg-white shadow-[0_1px_2px_rgba(16,24,40,.04)] transition-shadow", open && "shadow-[var(--shadow-soft)]")}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-12 w-full items-center justify-between gap-4 px-4 py-3 text-left text-[13px] font-medium"
        >
          {q}
          <Plus className={clsx("h-4 w-4 shrink-0 text-ink/70 transition-transform duration-300", open && "rotate-45")} />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-btn`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-4 pb-4 text-[12.5px] leading-relaxed text-muted">{a}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  const left = faq.items.slice(0, 5);
  const right = faq.items.slice(5);
  return (
    <section id="faq" className="py-20 sm:py-24">
      <Container>
        <SectionHead label={faq.label} subtitle={faq.subtitle}>
          <HeadingWithTile
            before={faq.titleBefore}
            highlight={faq.titleHighlight}
            icon={MessageCircleQuestion}
            className="text-[30px] leading-[1.1] sm:text-[38px]"
          />
        </SectionHead>

        <Reveal className="mx-auto mt-12 grid max-w-[920px] grid-cols-1 items-start gap-3 md:grid-cols-2">
          <div className="space-y-3">
            {left.map((it, i) => (
              <Item key={it.q} id={`faq-${i}`} {...it} />
            ))}
          </div>
          <div className="space-y-3">
            {right.map((it, i) => (
              <Item key={it.q} id={`faq-${i + 5}`} {...it} />
            ))}
            <div className="flex min-h-12 items-center justify-between gap-3 rounded-[12px] border border-line bg-white px-4 py-2 shadow-[0_1px_2px_rgba(16,24,40,.04)]">
              <span className="text-[13px] font-medium">{faq.contactTitle}</span>
              <PillButton href="mailto:contact@example.com" size="sm" icon={ArrowUpRight}>
                {faq.contactCta}
              </PillButton>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
