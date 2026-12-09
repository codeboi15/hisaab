import { audiences } from "@/content/copy";
import { Section } from "../Section";

export function Audiences() {
  return (
    <Section id="who" index={audiences.index} label={audiences.label} title={audiences.headline}>
      <div className="grid border-t border-navy md:grid-cols-2">
        {audiences.groups.map((g, i) => (
          <article key={g.label} className={`py-8 ${i === 0 ? "md:border-r md:border-rule-strong md:pr-10" : "border-t border-rule-strong md:border-t-0 md:pl-10"}`}>
            <p className="kicker">{g.label}</p>
            <h3 className="mt-4 max-w-[500px] font-serif text-[20px] leading-[1.45] text-navy">{g.title}</h3>
            <p className="index-num mt-8">We would especially like to hear from</p>
            <ul className="mt-3 border-t border-rule">
              {g.points.map((p) => (
                <li key={p} className="flex gap-4 border-b border-rule py-3.5 text-[15.5px] text-charcoal">
                  <span aria-hidden className="text-forest">—</span>{p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
