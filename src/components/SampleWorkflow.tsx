"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import {
  bankRec, bookEntry, gstRec, gstStatusText, gstSummary, inr, sampleClient, tally,
  type BankRow, type GstRow,
} from "@/content/sample";

const stages = [
  { id: "entry", n: "01", title: "Book entry", sub: "An invoice received on WhatsApp, entered by hand" },
  { id: "bank", n: "02", title: "Bank reconciliation", sub: "Statement lines ticked against the books" },
  { id: "gst", n: "03", title: "GST reconciliation", sub: "Purchase register compared with GSTR-2B" },
  { id: "tally", n: "04", title: "Month-end review", sub: "Vouchers checked before the close" },
] as const;

type Tone = "ok" | "review" | "risk";
function Mark({ tone, children }: { tone: Tone; children: ReactNode }) {
  const c = tone === "ok" ? "text-forest" : tone === "review" ? "text-amber" : "text-brick";
  const b = tone === "ok" ? "bg-forest" : tone === "review" ? "bg-amber" : "bg-brick";
  return (
    <span className={`inline-flex items-start gap-2 text-[13px] font-medium ${c}`}>
      <span aria-hidden className={`mt-[6px] h-[7px] w-[7px] shrink-0 ${b}`} />
      <span>{children}</span>
    </span>
  );
}

const th = "border-b border-rule-strong px-4 py-2.5 text-left text-[11.5px] font-semibold uppercase tracking-[0.08em] text-subtle";
const td = "border-b border-rule px-4 py-3 align-top text-[13.5px]";

function PanelHead({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-rule px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:px-6">
      <h3 className="font-serif text-[19px] font-medium text-navy">{title}</h3>
      <p className="text-[12.5px] text-subtle">{meta}</p>
    </div>
  );
}

function EntryPanel() {
  const v = bookEntry.voucher;
  const dr = v.lines.reduce((s, l) => s + (l.dr ?? 0), 0);
  const cr = v.lines.reduce((s, l) => s + (l.cr ?? 0), 0);
  return (
    <>
      <PanelHead title="An invoice, entered and checked by an accountant" meta={bookEntry.source} />
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="border-b border-rule px-5 py-5 sm:px-6 lg:border-b-0 lg:border-r">
          <p className="kicker !text-subtle">Details keyed in from the invoice</p>
          <dl className="mt-3 divide-y divide-rule">
            {bookEntry.fields.map((f) => (
              <div key={f.k} className="grid grid-cols-[120px_1fr] gap-3 py-2 text-[13.5px]">
                <dt className="text-subtle">{f.k}</dt>
                <dd className={`${f.num ? "tabular text-right" : ""} ${f.strong ? "font-semibold text-navy" : "text-charcoal"}`}>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="px-5 py-5 sm:px-6">
          <p className="kicker !text-subtle">Checks an accountant typically makes</p>
          <ul className="mt-3 space-y-2">
            {bookEntry.checks.map((c) => (
              <li key={c.text}><Mark tone={c.ok ? "ok" : "review"}>{c.text}</Mark></li>
            ))}
          </ul>
          <p className="kicker mt-7 !text-subtle">The resulting {v.type.toLowerCase()} voucher</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse">
              <thead>
                <tr><th className={th + " !px-0"}>Ledger</th><th className={th + " text-right"}>Dr</th><th className={th + " !pr-0 text-right"}>Cr</th></tr>
              </thead>
              <tbody>
                {v.lines.map((l) => (
                  <tr key={l.ledger}>
                    <td className={`${td} !px-0 ${l.cr ? "text-muted" : "text-charcoal"}`}>{l.cr ? <span className="block pl-6">To {l.ledger}</span> : <>{l.ledger} <span className="text-subtle">Dr</span></>}</td>
                    <td className={`${td} tabular text-right`}>{l.dr ? inr(l.dr) : ""}</td>
                    <td className={`${td} tabular !pr-0 text-right`}>{l.cr ? inr(l.cr) : ""}</td>
                  </tr>
                ))}
                <tr className="font-semibold text-navy">
                  <td className="px-0 py-3 text-[13.5px]">Total</td>
                  <td className="tabular px-4 py-3 text-right text-[13.5px]">{inr(dr)}</td>
                  <td className="tabular py-3 pl-4 text-right text-[13.5px]">{inr(cr)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-subtle">{v.note}</p>
        </div>
      </div>
    </>
  );
}

function BankPanel() {
  const review = bankRec.rows.filter((r) => r.status === "review").length;
  return (
    <>
      <PanelHead title="Bank statement compared with the books" meta={bankRec.account} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] border-collapse">
          <thead>
            <tr><th className={th}>Date</th><th className={th}>Narration</th><th className={th + " text-right"}>Debit</th><th className={th + " text-right"}>Credit</th><th className={th}>Matched to</th></tr>
          </thead>
          <tbody>
            {bankRec.rows.map((r: BankRow) => (
              <tr key={r.narration} className="transition-colors hover:bg-ivory-2/60">
                <td className={`${td} tabular whitespace-nowrap text-subtle`}>{r.date}</td>
                <td className={`${td} font-mono text-[12.5px] text-charcoal`}>{r.narration}</td>
                <td className={`${td} tabular whitespace-nowrap text-right`}>{r.dr ? inr(r.dr) : ""}</td>
                <td className={`${td} tabular whitespace-nowrap text-right`}>{r.cr ? inr(r.cr) : ""}</td>
                <td className={td}><Mark tone={r.status === "matched" ? "ok" : "review"}>{r.match}</Mark></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="px-5 py-4 text-[13px] text-muted sm:px-6">
        {bankRec.rows.length - review} lines agree with the books · <span className="font-medium text-amber">{review} need investigation</span>
      </p>
    </>
  );
}

function GstPanel() {
  const s = gstSummary();
  const tone = (st: GstRow["status"]): Tone => (st === "matched" ? "ok" : st === "missing" ? "risk" : "review");
  return (
    <>
      <PanelHead title="Purchase register compared with GSTR-2B" meta={gstRec.period} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse">
          <thead>
            <tr><th className={th}>Supplier</th><th className={th}>GSTIN</th><th className={th}>Invoice</th><th className={th + " text-right"}>ITC as per books</th><th className={th + " text-right"}>ITC as per 2B</th><th className={th}>Status</th></tr>
          </thead>
          <tbody>
            {gstRec.rows.map((r) => (
              <tr key={r.invoice} className="transition-colors hover:bg-ivory-2/60">
                <td className={`${td} text-charcoal`}>{r.supplier}</td>
                <td className={`${td} font-mono text-[12.5px] text-muted`}>{r.gstin}</td>
                <td className={`${td} whitespace-nowrap text-muted`}>{r.invoice}</td>
                <td className={`${td} tabular text-right`}>{r.books === null ? "—" : inr(r.books)}</td>
                <td className={`${td} tabular text-right`}>{r.gstr2b === null ? "—" : inr(r.gstr2b)}</td>
                <td className={td}><Mark tone={tone(r.status)}>{gstStatusText[r.status]}</Mark></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <dl className="grid grid-cols-1 divide-y divide-rule border-t border-rule sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {[
          { k: "ITC as per books", v: inr(s.books), c: "text-navy" },
          { k: "ITC as per GSTR-2B", v: inr(s.twoB), c: "text-navy" },
          { k: "ITC at risk", v: inr(s.atRisk), c: "text-brick" },
        ].map((x) => (
          <div key={x.k} className="px-5 py-4 sm:px-6">
            <dt className="text-[12px] text-subtle">{x.k}</dt>
            <dd className={`tabular mt-1 font-serif text-[20px] ${x.c}`}>{x.v}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function TallyPanel() {
  return (
    <>
      <PanelHead title="The week’s vouchers, reviewed before posting" meta={tally.batch} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse">
          <thead>
            <tr><th className={th}>Voucher type</th><th className={th + " text-right"}>Vouchers</th><th className={th + " text-right"}>Amount</th><th className={th}>Review</th></tr>
          </thead>
          <tbody>
            {tally.rows.map((r) => (
              <tr key={r.type} className="transition-colors hover:bg-ivory-2/60">
                <td className={`${td} text-charcoal`}>{r.type}</td>
                <td className={`${td} tabular text-right`}>{r.count}</td>
                <td className={`${td} tabular text-right`}>{inr(r.amount)}</td>
                <td className={td}><Mark tone={r.status === "Reviewed" ? "ok" : "review"}>{r.status}</Mark></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="max-w-md text-[13px] leading-relaxed text-muted">
          {tally.note}
        </p>
      </div>
    </>
  );
}

export function SampleWorkflow({ disclaimer, badge }: { disclaimer: string; badge: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = stages.length - 1;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="border border-rule-strong bg-paper">
      <div className="flex flex-col gap-2 border-b border-rule-strong px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-[13px] text-muted">
          <span className="font-medium text-navy">Fictional client:</span> {sampleClient.name} · {sampleClient.place} · <span className="font-mono text-[12px]">{sampleClient.gstin}</span>
        </p>
        <p className="inline-flex items-center gap-2 self-start border border-amber/40 bg-amber-wash px-2.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-amber sm:self-auto">
          {badge}
        </p>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[250px_minmax(0,1fr)]">
        <div role="tablist" aria-label="Illustrated workflow stages" aria-orientation="vertical"
          className="flex min-w-0 overflow-x-auto border-b border-rule-strong lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r">
          {stages.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.id}
                ref={(el) => { tabs.current[i] = el; }}
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={on}
                aria-controls={`panel-${s.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`group relative min-w-[180px] shrink-0 border-r border-rule px-5 py-4 text-left transition-colors duration-200 last:border-r-0 lg:min-w-0 lg:border-r-0 lg:border-b lg:last:border-b-0 ${on ? "bg-ivory" : "hover:bg-ivory/60"}`}
              >
                <span aria-hidden className={`absolute bottom-0 left-0 h-[2px] w-full lg:top-0 lg:h-full lg:w-[2px] ${on ? "bg-forest" : "bg-transparent"}`} />
                <span className="index-num">{s.n}</span>
                <span className={`mt-1 block font-serif text-[17px] ${on ? "text-navy" : "text-charcoal group-hover:text-navy"}`}>{s.title}</span>
                <span className="mt-0.5 block text-[12.5px] leading-snug text-subtle">{s.sub}</span>
              </button>
            );
          })}
        </div>
        {stages.map((s, i) => (
          <div key={s.id} role="tabpanel" id={`panel-${s.id}`} aria-labelledby={`tab-${s.id}`} hidden={i !== active} tabIndex={0} className="min-w-0 focus-visible:outline-offset-[-2px]">
            {s.id === "entry" && <EntryPanel />}
            {s.id === "bank" && <BankPanel />}
            {s.id === "gst" && <GstPanel />}
            {s.id === "tally" && <TallyPanel />}
          </div>
        ))}
      </div>
      <p className="border-t border-rule-strong px-5 py-3 text-[12px] text-subtle sm:px-6">{disclaimer}</p>
    </div>
  );
}
