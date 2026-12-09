import { faq } from "@/content/copy";
import { Section } from "../Section";

export function Faq() {
  return (
    <Section id="faq" index={faq.index} label={faq.label} title={faq.headline}>
      <div className="grid-12">
        <div className="border-t border-navy lg:col-span-9 lg:col-start-4">
          {faq.items.map((item) => (
            <details key={item.q} className="group border-b border-rule-strong">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 font-serif text-[19px] text-navy transition-colors duration-200 hover:text-forest">
                {item.q}
                <span aria-hidden className="shrink-0 font-sans text-[20px] font-light text-subtle transition-transform duration-200 group-open:rotate-45">+</span>
              </summary>
              <p className="body-sm max-w-[640px] pb-6">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
