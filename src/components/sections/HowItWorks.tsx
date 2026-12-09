import { approach } from "@/content/copy";
import { Section } from "../Section";

export function HowItWorks() {
  return (
    <Section id="approach" index={approach.index} label={approach.label} title={approach.headline} tone="band">
      <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {approach.steps.map((s, i) => (
          <li key={s.n} className={`border-t-2 pt-5 ${i === 3 ? "border-forest" : "border-navy"}`}>
            <span className="index-num">{s.n}</span>
            <h3 className="mt-3 font-serif text-[26px] text-navy">{s.title}</h3>
            <p className="body-sm mt-3">{s.body}</p>
          </li>
        ))}
      </ol>
      <p className="mt-14 max-w-[760px] border-l-2 border-forest pl-5 font-serif text-[19px] italic leading-[1.55] text-navy">
        {approach.note}
      </p>
    </Section>
  );
}
