"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { cta, nav } from "@/content/copy";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`sticky top-0 z-40 bg-ivory/95 backdrop-blur-[2px] transition-shadow duration-200 ${scrolled || open ? "shadow-[0_1px_0_var(--color-rule-strong)]" : ""}`}>
      <div className="container-x flex h-[68px] items-center justify-between gap-6">
        <a href="/#top" aria-label="Hisaab home" className="shrink-0">
          <Logo className="h-[30px] w-auto" />
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-[14px] text-muted transition-colors duration-200 hover:text-navy">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="/#contact" className="btn-primary hidden !py-2.5 !text-[14px] sm:inline-flex">{cta.header}</a>
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2 border border-rule-strong px-3 text-[14px] text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-rule-strong bg-ivory lg:hidden" aria-label="Mobile">
          <div className="container-x flex flex-col py-2">
            {nav.map((item, i) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-rule py-4 font-serif text-[20px] text-navy">
                <span className="index-num">{String(i + 1).padStart(2, "0")}</span>{item.label}
              </a>
            ))}
            <a href="/#contact" onClick={() => setOpen(false)} className="btn-primary my-5">{cta.header}</a>
          </div>
        </nav>
      )}
    </header>
  );
}
