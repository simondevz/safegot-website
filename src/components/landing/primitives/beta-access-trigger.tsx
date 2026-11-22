"use client";

import { useEffect, useState } from "react";

type BetaAccessTriggerProps = {
  children: React.ReactNode;
  className: string;
};

export function BetaAccessTrigger({ children, className }: BetaAccessTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <>
      <button className={className} type="button" onClick={() => setIsOpen(true)}>
        {children}
      </button>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 px-5 py-8 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <section
            aria-labelledby="beta-access-title"
            aria-modal="true"
            className="relative w-full max-w-[480px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 text-[var(--ink)] shadow-2xl max-mobile:p-6"
            role="dialog"
          >
            <button
              aria-label="Close beta access message"
              className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-xl text-[var(--muted)] hover:bg-[var(--bg)]"
              onClick={() => setIsOpen(false)}
              type="button"
            >
              ×
            </button>
            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[var(--green)] uppercase">
              Early access
            </p>
            <h2 className="mb-3 pr-8 font-nunito text-3xl leading-tight font-bold" id="beta-access-title">
              Safegot is in beta
            </h2>
            <p className="mb-7 text-base leading-7 text-[var(--muted)]">
              We&apos;re welcoming users in stages while we prepare Safegot for everyone. Join our
              beta group to request access and get updates.
            </p>
            <a
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[var(--green)] px-5 py-3 text-sm font-bold text-[var(--green-ink)] shadow-[0_10px_26px_var(--panel-glow)] transition hover:bg-[var(--green-strong)]"
              href="https://chat.whatsapp.com/KkZIYXkHys5JIxrMMidnj1"
              rel="noreferrer"
              target="_blank"
            >
              Join the Safegot beta group
            </a>
            <p className="mt-4 text-center text-xs leading-5 text-[var(--muted)]">
              You’ll find the latest access details and updates in the group.
            </p>
          </section>
        </div>
      )}
    </>
  );
}
