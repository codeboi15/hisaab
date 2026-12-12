import { founder } from "@/content/copy";
import { siteConfig } from "@/config/site";

export function Founder() {
  const f = siteConfig.founder;
  return (
    <section id="founder" className="bg-paper">
      <div className="container-x">
        <div className="grid-12 gap-y-10 border-t border-rule-strong pb-20 pt-6 sm:pb-28">
          <div className="lg:col-span-3">
            <p className="flex items-baseline gap-3">
              <span className="index-num">{founder.index}</span>
              <span className="kicker">{founder.label}</span>
            </p>
          </div>

          <article className="lg:col-span-6">
            <h2 className="headline">{founder.headline}</h2>
            <div className="mt-9 space-y-6">
              {founder.letter.map((p, i) => (
                <p key={i} className={`font-serif text-[19px] leading-[1.7] ${i === founder.letter.length - 1 ? "italic text-forest" : "text-charcoal"} ${i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-[58px] first-letter:leading-[0.9] first-letter:text-forest" : ""}`}>{p}</p>
              ))}
            </div>
            <div className="mt-10 border-t border-navy pt-5">
              <p className="font-serif text-[20px] italic text-navy">{f.name || f.role}</p>
              {f.name && <p className="mt-1 text-[14px] text-muted">{f.role}</p>}
            </div>
          </article>

          <aside className="lg:col-span-3" aria-label="Where the interest comes from">
            <p className="index-num border-b border-navy pb-3">Where the interest comes from</p>
            <ul>
              {founder.strands.map((s, i) => (
                <li key={s.title} className="border-b border-rule-strong py-5">
                  <span className="index-num">{String.fromCharCode(65 + i)}</span>
                  <p className="mt-1 font-serif text-[19px] text-navy">{s.title}</p>
                  <p className="mt-1 text-[14px] leading-[1.55] text-muted">{s.body}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
