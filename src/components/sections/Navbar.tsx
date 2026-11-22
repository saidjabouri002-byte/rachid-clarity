"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import clsx from "clsx";
import { nav } from "@/content/fr";
import { PillButton, Wordmark } from "@/components/shared";

export function Navbar() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const ids = nav.links.map((l) => l.href.slice(1));
    const onScroll = () => {
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) current = id;
      }
      setActive(current);
      setShowSticky(window.scrollY > 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="sticky top-4 z-50 flex justify-center px-4">
        <nav
          aria-label="Navigation principale"
          className="flex h-12 w-full max-w-[660px] items-center justify-between rounded-full border border-line bg-white/90 pl-5 pr-1.5 shadow-[0_1px_2px_rgba(16,24,40,.05),0_10px_30px_-12px_rgba(16,24,40,.18)] backdrop-blur-md"
        >
          <a href="#top" aria-label="Accueil">
            <Wordmark />
          </a>
          <ul className="hidden items-center gap-5 md:flex">
            {nav.links.map((l) => {
              const isActive = active === l.href.slice(1);
              return (
                <li key={l.href} className="relative">
                  <a
                    href={l.href}
                    className={clsx(
                      "text-[12.5px] transition-colors",
                      isActive ? "font-medium text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {l.label}
                  </a>
                  <span
                    className={clsx(
                      "absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blue transition-opacity",
                      isActive ? "opacity-100" : "opacity-0",
                    )}
                  />
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-1">
            <a
              href="#offre"
              className="hidden h-9 items-center rounded-full bg-ink px-4 text-[12.5px] font-medium text-white shadow-[var(--shadow-btn)] transition hover:-translate-y-0.5 sm:inline-flex"
            >
              {nav.cta}
            </a>
            <button
              type="button"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {open ? (
        <div className="fixed inset-0 z-40 bg-page/95 px-6 pt-28 backdrop-blur md:hidden">
          <ul className="flex flex-col gap-1">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line py-4 text-[22px] font-semibold tracking-[-0.03em]"
                >
                  {l.label}
                  <ArrowUpRight className="h-5 w-5 text-subtle" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8" onClick={() => setOpen(false)}>
            <PillButton href="#offre">{nav.cta}</PillButton>
          </div>
        </div>
      ) : null}

      {/* CTA collant mobile */}
      <div
        className={clsx(
          "fixed inset-x-4 bottom-4 z-40 transition-all duration-300 md:hidden",
          showSticky ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
        )}
      >
        <a
          href="#offre"
          className="flex h-12 items-center justify-center rounded-full bg-ink text-[14px] font-medium text-white shadow-[var(--shadow-btn)]"
        >
          {nav.cta}
        </a>
      </div>
    </>
  );
}
