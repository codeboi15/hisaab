import { approach, illustration, research } from "@/content/copy";
import { Section } from "../Section";

export function Capabilities() {
  const c = research.columns;
  return (
    <Section id="research" index={research.index} label={research.label} title={research.headline} intro={research.intro}>
      <div role="table" aria-label="Research areas" className="border-t border-navy">
        <div role="row" className="hidden grid-cols-12 gap-x-8 border-b border-rule-strong py-3 lg:grid">
          <span role="columnheader" className="index-num col-span-4">{c.area}</span>
          <span role="columnheader" className="index-num col-span-6 col-start-7">{c.question}</span>
        </div>
        {research.items.map((item, i) => (
          <div role="row" key={item.title} className="grid grid-cols-1 gap-y-2 border-b border-rule-strong py-6 transition-colors duration-200 hover:bg-ivory-2/60 lg:grid-cols-12 lg:gap-x-8">
            <h3 role="cell" className="flex items-baseline gap-4 font-serif text-[20px] leading-snug text-navy lg:col-span-5">
              <span className="index-num">{String(i + 1).padStart(2, "0")}</span>{item.title}
            </h3>
            <p role="cell" className="body-sm lg:col-span-6 lg:col-start-7">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="grid-12 mt-16 gap-y-8 sm:mt-20">
        <p className="kicker lg:col-span-3">{approach.label}</p>
        <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-3 lg:col-span-9">
          {approach.steps.map((s, i) => (
            <li key={s.n} className={`border-t-2 pt-5 ${i === approach.steps.length - 1 ? "border-forest" : "border-navy"}`}>
              <span className="index-num">{s.n}</span>
              <h3 className="mt-3 font-serif text-[26px] text-navy">{s.title}</h3>
              <p className="body-sm mt-3">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-12 text-[15px] text-charcoal">
        <a href="/illustration" className="link-arrow">{illustration.link} →</a>
      </p>
    </Section>
  );
}
