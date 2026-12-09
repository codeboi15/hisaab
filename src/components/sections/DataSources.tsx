import { channels } from "@/content/copy";
import { Section } from "../Section";

function Connector() {
  return (
    <div aria-hidden className="flex items-center justify-center py-3 lg:py-0">
      <span className="hidden h-px flex-1 bg-navy/40 lg:block" />
      <span className="font-serif text-[20px] leading-none text-forest">
        <span className="lg:hidden">↓</span><span className="hidden lg:inline">→</span>
      </span>
    </div>
  );
}

export function DataSources() {
  const d = channels;
  return (
    <Section id="channels" index={d.index} label={d.label} title={d.headline} intro={d.intro} tone="band">
      <figure aria-label="How financial information typically reaches the books">
        <div className="grid lg:grid-cols-[1.35fr_64px_0.85fr_64px_1fr] lg:items-center">
          <div className="border-t border-navy">
            <p className="index-num py-3">{d.sourcesLabel}</p>
            {d.sources.map((s) => (
              <div key={s.title} className="border-t border-rule-strong py-5 transition-colors duration-200 hover:bg-ivory/70">
                <h3 className="font-serif text-[19px] text-navy">{s.title}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-muted">{s.body}</p>
              </div>
            ))}
          </div>

          <Connector />

          <div className="bg-navy px-6 py-7 text-ivory">
            <p className="font-serif text-[24px]">{d.middle.title}</p>
            <ol className="mt-5 space-y-0">
              {d.middle.steps.map((s, i) => (
                <li key={s} className="flex items-baseline gap-3 border-t border-ivory/15 py-2.5 text-[14.5px]">
                  <span className="tabular text-[12px] text-forest-light">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>

          <Connector />

          <div className="border-t border-navy">
            <p className="index-num py-3">{d.outputsLabel}</p>
            {d.outputs.map((o) => (
              <div key={o.title} className="border-t border-rule-strong py-5">
                <h3 className="font-serif text-[19px] text-navy">{o.title}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-muted">{o.body}</p>
              </div>
            ))}
          </div>
        </div>
        <figcaption className="mt-8 text-[13px] text-subtle">{d.note}</figcaption>
      </figure>
    </Section>
  );
}
