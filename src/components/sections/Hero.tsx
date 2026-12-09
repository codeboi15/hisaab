import { ArrowRight } from "lucide-react";
import { cta, hero } from "@/content/copy";

export function Hero() {
  return (
    <section id="top" className="relative">
      <div className="container-x pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pt-24">
        <div className="grid-12 gap-y-14">
          <div className="lg:col-span-7">
            <p className="kicker">{hero.kicker}</p>
            <h1 className="display mt-7 text-[44px] text-balance sm:text-[64px] lg:text-[74px]">
              {hero.headlineA}{" "}
              <em className="font-serif italic text-forest">{hero.headlineB}</em>
            </h1>
            <p className="lead mt-8 max-w-[600px] text-pretty">{hero.body}</p>
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <a href="#contact" className="btn-primary">
                {cta.primary} <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a href="#research" className="link-arrow">{cta.research}</a>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9 lg:pt-3" aria-label={hero.flowTitle}>
            <p className="index-num border-b border-navy pb-3">{hero.flowTitle}</p>
            <ol>
              {hero.flow.map((f, i) => (
                <li key={f.n} className="group grid grid-cols-[36px_1fr] border-b border-rule-strong py-5">
                  <span className="index-num pt-1">{f.n}</span>
                  <div>
                    <p className="font-serif text-[20px] leading-tight text-navy">
                      {f.title}
                      
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-muted">{f.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[13px] leading-relaxed text-subtle">{hero.stageNote}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
