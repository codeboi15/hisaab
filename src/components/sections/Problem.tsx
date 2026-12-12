import { about } from "@/content/copy";
import { Section } from "../Section";

export function Problem() {
  return (
    <Section id="about" index={about.index} label={about.label} title={about.headline} intro={about.intro}>
      <blockquote className="grid-12">
        <p className="font-serif text-[24px] italic leading-[1.4] text-navy text-pretty sm:text-[30px] lg:col-span-9 lg:col-start-4">
          “{about.quote}”
        </p>
      </blockquote>
    </Section>
  );
}
