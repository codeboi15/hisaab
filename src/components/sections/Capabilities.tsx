import { research } from "@/content/copy";
import { Section, Status } from "../Section";

export function Capabilities() {
  const c = research.columns;
  return (
    <Section id="research" index={research.index} label={research.label} title={research.headline} intro={research.intro}>
      <div role="table" aria-label="Research areas" className="border-t border-navy">
        <div role="row" className="hidden grid-cols-12 gap-x-8 border-b border-rule-strong py-3 lg:grid">
          <span role="columnheader" className="index-num col-span-3">{c.area}</span>
          <span role="columnheader" className="index-num col-span-5">{c.question}</span>
          <span role="columnheader" className="index-num col-span-2">{c.records}</span>
          <span role="columnheader" className="index-num col-span-2 text-right">{c.status}</span>
        </div>
        {research.items.map((item) => (
          <div role="row" key={item.title} className="grid grid-cols-1 gap-y-2 border-b border-rule-strong py-6 transition-colors duration-200 hover:bg-ivory-2/60 lg:grid-cols-12 lg:gap-x-8">
            <h3 role="cell" className="font-serif text-[20px] leading-snug text-navy lg:col-span-3">{item.title}</h3>
            <p role="cell" className="body-sm lg:col-span-5">{item.body}</p>
            <p role="cell" className="text-[13.5px] leading-[1.55] text-charcoal lg:col-span-2">
              <span className="text-subtle lg:hidden">{c.records}: </span>{item.records}
            </p>
            <p role="cell" className="lg:col-span-2 lg:text-right"><Status label={research.status} /></p>
          </div>
        ))}
      </div>
    </Section>
  );
}
