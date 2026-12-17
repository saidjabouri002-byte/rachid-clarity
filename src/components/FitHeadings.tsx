"use client";

import { useEffect } from "react";

const MAX_LINES = 3;

/** Lines taken by the heading itself, not counting the small mobile lead line. */
function countLines(h: HTMLElement) {
  const cs = getComputedStyle(h);
  const lineHeight = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
  const lead = h.querySelector<HTMLElement>("[data-lead]");
  const leadHeight =
    lead && getComputedStyle(lead).display === "block"
      ? lead.getBoundingClientRect().height + parseFloat(getComputedStyle(lead).marginBottom)
      : 0;
  return Math.round((h.getBoundingClientRect().height - leadHeight) / lineHeight);
}

/** On phones, shrinks any title that runs past 3 lines until it fits. */
export function FitHeadings() {
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 639px)");
    const fit = () => {
      document.querySelectorAll<HTMLElement>("main h1, main h2, main h3").forEach((h) => {
        h.style.fontSize = "";
        if (!mobile.matches) return;
        const min = h.tagName === "H3" ? 15 : 17;
        let size = parseFloat(getComputedStyle(h).fontSize);
        while (countLines(h) > MAX_LINES && size > min) {
          size -= 1;
          h.style.fontSize = `${size}px`;
        }
      });
    };
    fit();
    document.fonts?.ready.then(fit);
    let t: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(fit, 120);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return null;
}
