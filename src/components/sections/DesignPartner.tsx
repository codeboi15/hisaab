import { cta, getInvolved } from "@/content/copy";
import { PartnerButton } from "./PartnerButton";

export function DesignPartner() {
  const d = getInvolved;
  return (
    <section id="get-involved" className="bg-navy text-ivory">
      <div className="container-x py-20 sm:py-28">
        <div className="grid-12 gap-y-12">
          <div className="lg:col-span-6">
            <p className="flex items-baseline gap-3">
              <span className="tabular text-[12px] tracking-[0.06em] text-ivory/55">{d.index}</span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-forest-light">{d.label}</span>
            </p>
            <h2 className="mt-8 font-serif text-[34px] font-medium leading-[1.12] tracking-[-0.018em] text-balance sm:text-[48px]">{d.headline}</h2>
            {d.body.map((p) => (
              <p key={p} className="mt-5 max-w-[560px] text-[17px] leading-[1.7] text-ivory/75">{p}</p>
            ))}
            <div className="mt-10">
              <div className="flex flex-col items-start gap-3 sm:flex-row">
                <PartnerButton label={cta.conversation} />
                <PartnerButton label={cta.experience} written variant="outline" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            {[
              { t: d.involvesTitle, items: d.involves },
              { t: d.suitsTitle, items: d.suits },
            ].map((b, bi) => (
              <div key={b.t} className={bi ? "mt-10" : ""}>
                <p className="border-b border-ivory/30 pb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory/60">{b.t}</p>
                <ol>
                  {b.items.map((it, i) => (
                    <li key={it} className="grid grid-cols-[32px_1fr] border-b border-ivory/12 py-4 text-[15.5px] leading-[1.55] text-ivory/85">
                      <span className="tabular text-[12px] text-forest-light">{bi ? "—" : String(i + 1).padStart(2, "0")}</span>
                      {it}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
