"use client";

import { useEffect, useState } from "react";
import { contact, cta } from "@/content/copy";
import { siteConfig, isPlaceholder } from "@/config/site";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const field = "field";
const label = "text-[13px] font-medium text-charcoal";

function buildMailto(data: Record<string, string>) {
  const lines = [
    `Name: ${data.name}`,
    `Organisation / CA firm: ${data.company}`,
    `Professional role: ${data.jobTitle || "-"}`,
    `Type of organisation: ${data.orgType || "-"}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "-"}`,
    `Prefers to share in writing: ${data.written ? "Yes" : "No"}`,
    "",
    data.message ? `Processes to discuss:\n${data.message}` : "",
  ].filter((l) => l !== "");
  const to = siteConfig.contact.email.replace(/[\[\]]/g, "");
  const subject = `Hisaab research conversation: ${data.company || data.name}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [written, setWritten] = useState(false);

  // Set by the "Schedule a Research Conversation" / "Share Your Experience" buttons.
  useEffect(() => {
    const on = (e: Event) => setWritten(Boolean((e as CustomEvent<{ written?: boolean }>).detail?.written));
    window.addEventListener("hisaab:contact-intent", on);
    return () => window.removeEventListener("hisaab:contact-intent", on);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data: Record<string, string> = {};
    fd.forEach((v, k) => (data[k] = String(v).trim()));
    if (data.website) return; // honeypot: silently ignore bots

    setStatus("sending");
    try {
      const res = await fetch(siteConfig.enquiry.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (res.status >= 500 || res.status === 404 || res.status === 405) throw new Error("unavailable");
      setStatus("error");
    } catch {
      // No delivery backend configured (or static hosting): hand over to the visitor's email app.
      window.location.href = buildMailto(data);
      setStatus("mailto");
    }
  }

  const c = siteConfig.contact;
  const details = [
    { k: "Email", v: c.email, href: isPlaceholder(c.email) ? undefined : `mailto:${c.email}` },
    ...(c.phone ? [{ k: "Phone", v: c.phone, href: isPlaceholder(c.phone) ? undefined : `tel:${c.phone.replace(/\s/g, "")}` }] : []),
    { k: "Location", v: c.location, href: undefined as string | undefined },
  ];

  return (
    <section id="contact" className="bg-ivory-2/70">
      <div className="container-x">
        <div className="grid-12 gap-y-12 border-t border-rule-strong pb-20 pt-6 sm:pb-28">
          <div className="lg:col-span-4">
            <p className="flex items-baseline gap-3">
              <span className="index-num">{contact.index}</span>
              <span className="kicker">{contact.label}</span>
            </p>
            <h2 className="headline mt-8 text-balance">{contact.headline}</h2>
            <p className="lead mt-5">{contact.body}</p>
            <dl className="mt-10 border-t border-navy">
              {details.map((d) => (
                <div key={d.k} className="grid grid-cols-[96px_1fr] border-b border-rule-strong py-3.5 text-[15px]">
                  <dt className="text-subtle">{d.k}</dt>
                  <dd className="text-charcoal">{d.href ? <a className="link-arrow !text-[15px]" href={d.href}>{d.v}</a> : d.v}</dd>
                </div>
              ))}
              {c.bookingUrl && (
                <div className="grid grid-cols-[96px_1fr] border-b border-rule-strong py-3.5 text-[15px]">
                  <dt className="text-subtle">Calendar</dt>
                  <dd><a href={c.bookingUrl} target="_blank" rel="noopener noreferrer" className="link-arrow !text-[15px]">Pick a time directly</a></dd>
                </div>
              )}
            </dl>
          </div>

          <div className="border border-rule-strong bg-paper p-6 sm:p-9 lg:col-span-7 lg:col-start-6">
            {status === "sent" || status === "mailto" ? (
              <div className="flex min-h-[440px] flex-col justify-center" role="status">
                <p className="kicker">{status === "sent" ? "Received" : "One more step"}</p>
                <h3 className="mt-4 font-serif text-[28px] leading-tight text-navy">
                  {status === "sent" ? contact.sentTitle : "Your email app should now be open."}
                </h3>
                <p className="body-sm mt-4 max-w-md">
                  {status === "sent"
                    ? contact.sentBody
                    : `Please press send to share your details. If nothing opened, write to us at ${c.email}.`}
                </p>
                <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-8 self-start">Back to the form</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={label}>Name *</label>
                  <input id="name" name="name" required autoComplete="name" maxLength={120} className={field} />
                </div>
                <div>
                  <label htmlFor="company" className={label}>Organisation / CA firm *</label>
                  <input id="company" name="company" required autoComplete="organization" maxLength={160} className={field} />
                </div>
                <div>
                  <label htmlFor="jobTitle" className={label}>Professional role *</label>
                  <input id="jobTitle" name="jobTitle" required autoComplete="organization-title" maxLength={120} placeholder="e.g. Partner, Accounts manager" className={field} />
                </div>
                <div>
                  <label htmlFor="orgType" className={label}>Type of organisation *</label>
                  <select id="orgType" name="orgType" required className={field} defaultValue="">
                    <option value="" disabled>Select one</option>
                    {contact.orgTypes.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="email" className={label}>Email *</label>
                  <input id="email" name="email" type="email" required autoComplete="email" maxLength={160} className={field} />
                </div>
                <div>
                  <label htmlFor="phone" className={label}>Phone <span className="font-normal text-subtle">(optional)</span></label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} className={field} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={label}>
                    What accounting or finance processes would you like to discuss? <span className="font-normal text-subtle">(optional)</span>
                  </label>
                  <textarea id="message" name="message" rows={4} maxLength={3000} placeholder={contact.processesPlaceholder} className={`${field} resize-y`} />
                </div>

                <div className="border-y border-rule-strong py-5 sm:col-span-2">
                  <label className="flex items-start gap-3 text-[15px] text-charcoal">
                    <input type="checkbox" name="written" value="yes" checked={written} onChange={(e) => setWritten(e.target.checked)} className="mt-1 h-4 w-4 accent-[#172B3A]" />
                    {contact.writtenLabel}
                  </label>
                </div>

                {/* Honeypot field: hidden from people, filled by bots */}
                <div aria-hidden className="absolute -left-[9999px] top-0">
                  <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
                </div>

                <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[12.5px] leading-relaxed text-subtle">We use these details only to arrange a conversation. No client data is needed.</p>
                  <button type="submit" disabled={status === "sending"} className="btn-primary shrink-0 disabled:opacity-60">
                    {status === "sending" ? "Sending…" : cta.submit}
                  </button>
                </div>
                {status === "error" && (
                  <p className="text-[14px] text-brick sm:col-span-2" role="alert">
                    Something went wrong. Please check the form, or email us at {c.email}.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
