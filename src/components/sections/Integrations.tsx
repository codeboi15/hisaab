import { software as integrations } from "@/content/copy";

export function Integrations() {
  return (
    <section id="software">
      <div className="container-x">
        <div className="grid-12 gap-y-8 border-t border-rule-strong pb-20 pt-6 sm:pb-28">
          <p className="kicker lg:col-span-3">{integrations.label}</p>
          <div className="lg:col-span-9">
            <h2 className="headline">{integrations.headline}</h2>
            <p className="lead mt-5 max-w-[680px]">{integrations.body}</p>
            <ul className="mt-10 grid grid-cols-2 border-l border-t border-rule-strong sm:grid-cols-3 lg:grid-cols-5">
              {integrations.tools.map((t) => (
                <li key={t} className="flex flex-col justify-between gap-2 border-b border-r border-rule-strong bg-paper px-5 py-5 transition-colors duration-200 hover:bg-ivory-2/60">
                  <span className="font-serif text-[20px] text-navy">{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12.5px] leading-relaxed text-subtle">{integrations.footnote}</p>
            <p className="mt-6 text-[15px] text-charcoal">
              {integrations.ask} <a href="#contact" className="link-arrow ml-1">Tell us</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
