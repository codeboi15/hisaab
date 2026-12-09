"use client";

import { ArrowRight } from "lucide-react";

/**
 * Scrolls to the contact form. `written` pre-ticks "share in writing";
 * otherwise the form is set up for a research conversation.
 */
export function PartnerButton({ label, written = false, variant = "solid" }: { label: string; written?: boolean; variant?: "solid" | "outline" }) {
  return (
    <a
      href="#contact"
      onClick={() => window.dispatchEvent(new CustomEvent("hisaab:contact-intent", { detail: { written } }))}
      className={variant === "solid"
        ? "btn bg-ivory text-navy hover:bg-forest-light"
        : "btn border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10"}
    >
      {label} {variant === "solid" && <ArrowRight className="h-4 w-4" strokeWidth={1.75} />}
    </a>
  );
}
