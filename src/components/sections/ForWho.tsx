"use client";

import { UserCheck, Ban, Check } from "lucide-react";
import { forWho } from "@/content/fr";
import { Avatar, Container, HeadingWithTile, Reveal, SectionHead } from "@/components/shared";

export function ForWho() {
  return (
    <section id="pour-qui" className="py-20 sm:py-24">
      <Container>
        <SectionHead label={forWho.label} className="!max-w-[860px]">
          <HeadingWithTile
            before={forWho.titleBefore}
            highlight={forWho.titleHighlight}
            icon={UserCheck}
            className="text-[26px] leading-[1.15] sm:text-[33px]"
          />
        </SectionHead>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {forWho.profiles.map((p, i) => (
            <Reveal
              key={p.q}
              delay={(i % 3) * 0.06}
              className={`card flex flex-col p-5 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}
            >
              <div aria-hidden className="subcard relative flex h-[120px] items-center justify-center overflow-hidden">
                <div className="absolute h-[150px] w-[150px] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,255,.12),transparent)]" />
                <div className="absolute h-[96px] w-[96px] rounded-full border border-dashed border-line" />
                <Avatar emoji={p.emoji} bg={p.bg} size={60} />
                <span className="absolute bottom-3 rounded-full border border-line bg-white px-2 py-0.5 text-[9.5px] font-medium text-muted shadow-[var(--shadow-soft)]">
                  Profil {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 text-[14.5px] font-semibold tracking-[-0.01em]">{p.q}</h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{p.a}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4 grid grid-cols-1 gap-3 rounded-[20px] border border-line bg-white p-3 shadow-[var(--shadow-card)] md:grid-cols-2">
          <div className="flex items-start gap-3 rounded-[14px] border border-[#fde2e2] bg-[#fff5f5] p-5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-danger/12 text-danger">
              <Ban className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-[14px] font-semibold">{forWho.notForTitle}</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{forWho.notForText}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-[14px] border border-[#d8f3e1] bg-[#f3fcf6] p-5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-success/15 text-success">
              <Check className="h-4.5 w-4.5" strokeWidth={3} />
            </span>
            <p className="self-center text-[13.5px] font-medium leading-relaxed text-ink">{forWho.forText}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
