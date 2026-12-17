"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Lock, X } from "lucide-react";
import clsx from "clsx";
import { booking, brand } from "@/content/fr";
import { PillButton } from "@/components/shared";

/* ---------- WhatsApp ---------- */

export function whatsappUrl(text: string) {
  // api.whatsapp.com directly: the wa.me redirect breaks emojis.
  return `https://api.whatsapp.com/send?phone=${brand.whatsapp}&text=${encodeURIComponent(text)}`;
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7a11.8 11.8 0 0 0 5.7 1.4c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.4-8.3Z" />
    </svg>
  );
}

/** Bouton vert « Réserver sur WhatsApp ». */
export function WhatsAppButton({ className, size = "md", label = booking.whatsappCta }: { className?: string; size?: "sm" | "md" | "lg"; label?: string }) {
  return (
    <PillButton
      href={whatsappUrl(booking.whatsappMessage)}
      target="_blank"
      variant="whatsapp"
      size={size}
      icon={WhatsAppIcon as never}
      className={className}
    >
      {label}
    </PillButton>
  );
}

/** Bulle WhatsApp flottante, visible sur toute la page. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(booking.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={booking.whatsappCta}
      className="group fixed bottom-20 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-8px_rgba(37,211,102,.8)] transition hover:-translate-y-0.5 hover:bg-[#1fbe5b] md:bottom-6 md:right-6"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" aria-hidden />
      <WhatsAppIcon className="relative h-7 w-7" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[12px] font-medium opacity-0 transition group-hover:opacity-100 md:block">
        {booking.whatsappCta}
      </span>
    </a>
  );
}

/* ---------- Formulaire ---------- */

const BookingContext = createContext<() => void>(() => {});
export const useBooking = () => useContext(BookingContext);

/** Bouton noir qui ouvre le formulaire. */
export function BookingButton({ children, size = "md", className }: { children: ReactNode; size?: "sm" | "md" | "lg"; className?: string }) {
  const open = useBooking();
  return (
    <PillButton onClick={open} size={size} icon={ArrowUpRight} className={className}>
      {children}
    </PillButton>
  );
}

const field =
  "w-full rounded-[12px] border border-line bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition placeholder:text-subtle focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10";

type Form = { firstName: string; lastName: string; email: string; problem: string; problemDetail: string; need: string };
const empty: Form = { firstName: "", lastName: "", email: "", problem: "", problemDetail: "", need: "" };

function buildMessage(f: Form) {
  const problem = [f.problem, f.problemDetail.trim()].filter(Boolean).join(" — ");
  return [
    `Bonjour Rachid 👋`,
    `Nouvelle demande · ${brand.name}`,
    ``,
    `👤 ${f.firstName.trim()} ${f.lastName.trim()}`,
    `✉️ ${f.email.trim()}`,
    `⚠️ Problème : ${problem}`,
    `🎯 Besoin : ${f.need.trim()}`,
  ].join("\n");
}

function BookingModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, boolean>>>({});
  const firstRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    firstRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: false }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: typeof errors = {
      firstName: !form.firstName.trim(),
      lastName: !form.lastName.trim(),
      email: !/^\S+@\S+\.\S+$/.test(form.email.trim()),
      problem: !form.problem && !form.problemDetail.trim(),
      need: !form.need.trim(),
    };
    setErrors(er);
    if (Object.values(er).some(Boolean)) return;
    window.open(whatsappUrl(buildMessage(form)), "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/40 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="relative max-h-[92vh] w-full max-w-[480px] overflow-y-auto rounded-t-[24px] bg-white p-6 shadow-[0_30px_80px_-20px_rgba(16,24,40,.45)] sm:rounded-[24px] sm:p-7"
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-surface-2 hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/12 px-2.5 py-1 text-[11px] font-medium text-[#128C4A]">
          <WhatsAppIcon className="h-3.5 w-3.5" /> {booking.badge}
        </span>
        <h2 id="booking-title" className="mt-3 text-[22px] font-semibold leading-tight tracking-[-0.03em]">
          {booking.title}
        </h2>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{booking.subtitle}</p>

        <form onSubmit={submit} noValidate className="mt-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-medium">Prénom</span>
              <input ref={firstRef} autoComplete="given-name" value={form.firstName} onChange={set("firstName")} className={clsx(field, errors.firstName && "!border-danger")} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-medium">Nom</span>
              <input autoComplete="family-name" value={form.lastName} onChange={set("lastName")} className={clsx(field, errors.lastName && "!border-danger")} />
            </label>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-[12px] font-medium">Email</span>
            <input type="email" autoComplete="email" placeholder="vous@exemple.com" value={form.email} onChange={set("email")} className={clsx(field, errors.email && "!border-danger")} />
            {errors.email ? <span className="mt-1 block text-[11px] text-danger">Entrez un email valide.</span> : null}
          </label>

          <fieldset>
            <legend className="mb-1.5 block text-[12px] font-medium">Votre principal blocage</legend>
            <div className="flex flex-wrap gap-1.5">
              {booking.problems.map((p) => {
                const on = form.problem === p;
                return (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setForm((f) => ({ ...f, problem: on ? "" : p }));
                      setErrors((er) => ({ ...er, problem: false }));
                    }}
                    className={clsx(
                      "rounded-full border px-3 py-1.5 text-[12px] font-medium transition",
                      on ? "border-ink bg-ink text-white" : "border-line bg-surface-2 text-ink hover:border-ink/30",
                      errors.problem && !on && "border-danger/60",
                    )}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
            <input
              value={form.problemDetail}
              onChange={set("problemDetail")}
              maxLength={140}
              placeholder="En une phrase (optionnel)"
              className={clsx(field, "mt-2", errors.problem && "!border-danger")}
            />
          </fieldset>

          <label className="block">
            <span className="mb-1.5 flex justify-between text-[12px] font-medium">
              Votre besoin <span className="font-normal text-subtle">{form.need.length}/200</span>
            </span>
            <textarea
              rows={3}
              maxLength={200}
              value={form.need}
              onChange={set("need")}
              placeholder="Ex. : clarifier mon offre et trouver mes 5 premiers clients"
              className={clsx(field, "resize-none", errors.need && "!border-danger")}
            />
          </label>

          <button
            type="submit"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-[14px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(37,211,102,.7)] transition hover:-translate-y-0.5 hover:bg-[#1fbe5b]"
          >
            <WhatsAppIcon className="h-5 w-5" /> {booking.submit}
          </button>
          <p className="flex items-center justify-center gap-1.5 text-[11px] text-subtle">
            <Lock className="h-3 w-3" /> {booking.privacy}
          </p>
        </form>
      </motion.div>
    </motion.div>
  );
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);
  return (
    <BookingContext.Provider value={show}>
      {children}
      <AnimatePresence>{open ? <BookingModal onClose={hide} /> : null}</AnimatePresence>
    </BookingContext.Provider>
  );
}
