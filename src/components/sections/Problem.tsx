import { about } from "@/content/copy";
import { Section } from "../Section";

export function Problem() {
  return (
    <Section id="about" index={about.index} label={about.label} title={about.headline} intro={about.intro}>
      <p className="index-num mb-3">{about.itemsTitle}</p>
      <ol className="border-t border-navy">
        {about.items.map((item, i) => (
          <li key={item.title} className="grid-12 gap-y-1 border-b border-rule-strong py-6 transition-colors duration-200 hover:bg-ivory-2/60 sm:py-7">
            <span className="index-num lg:col-span-1 lg:pl-1">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-serif text-[21px] leading-snug text-navy lg:col-span-4">{item.title}</h3>
            <p className="body-sm lg:col-span-6 lg:col-start-7">{item.body}</p>
          </li>
        ))}
      </ol>

      <blockquote className="grid-12 mt-16 sm:mt-20">
        <p className="font-serif text-[24px] italic leading-[1.4] text-navy text-pretty sm:text-[30px] lg:col-span-9 lg:col-start-4">
          “{about.quote}”
        </p>
      </blockquote>

      <div className="grid-12 mt-16 gap-y-10 sm:mt-20">
        <p className="kicker lg:col-span-3">{about.beliefsLabel}</p>
        {about.beliefs.map((w, i) => (
          <div key={w.title} className="border-t border-navy pt-5 lg:col-span-4">
            <p className="font-serif text-[44px] leading-none text-forest">{i + 1}.</p>
            <h3 className="mt-4 font-serif text-[24px] text-navy">{w.title}</h3>
            <p className="body-sm mt-3">{w.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
