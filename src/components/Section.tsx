import type { ReactNode } from "react";

/**
 * Editorial section frame: a hairline rule, a numbered label in the left
 * three columns, and the headline set in Lora across the remaining nine.
 */
export function Section({
  id, index, label, title, intro, children, className = "", tone = "ivory",
}: {
  id?: string; index?: string; label: string; title?: ReactNode; intro?: ReactNode;
  children?: ReactNode; className?: string; tone?: "ivory" | "band";
}) {
  return (
    <section id={id} className={`${tone === "band" ? "bg-ivory-2/70" : ""} ${className}`}>
      <div className="container-x">
        <div className="border-t border-rule-strong pt-6 pb-20 sm:pb-28">
          <div className="grid-12 gap-y-6">
            <p className="flex items-baseline gap-3 lg:col-span-3">
              {index && <span className="index-num">{index}</span>}
              <span className="kicker">{label}</span>
            </p>
            {(title || intro) && (
              <div className="lg:col-span-9 lg:max-w-[760px]">
                {title && <h2 className="headline text-balance">{title}</h2>}
                {intro && <p className="lead mt-5 text-pretty">{intro}</p>}
              </div>
            )}
          </div>
          {children && <div className="mt-14 sm:mt-16">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function Status({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.08em] text-subtle">
      <span aria-hidden className="h-[7px] w-[7px] border border-subtle" />
      {label}
    </span>
  );
}
