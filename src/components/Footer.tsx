import { Logo } from "./Logo";
import { cta, nav } from "@/content/copy";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-navy text-ivory">
      <div className="container-x">
        <div className="grid-12 gap-y-10 py-16">
          <div className="lg:col-span-5">
            <Logo reversed className="h-[30px] w-auto" />
            <p className="mt-6 max-w-[360px] font-serif text-[22px] leading-[1.35] text-ivory/90">{siteConfig.tagline}</p>
            <a href={siteConfig.brochurePath} download className="mt-7 inline-flex items-center gap-2 text-[14px] text-forest-light underline decoration-forest-light/40 underline-offset-[6px] hover:decoration-forest-light">
              Download the research introduction (PDF, 2 pages)
            </a>
          </div>
          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <p className="border-b border-ivory/20 pb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory/50">Explore</p>
            <ul className="mt-3">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="block py-1.5 text-[14.5px] text-ivory/75 transition-colors hover:text-ivory">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <p className="border-b border-ivory/20 pb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory/50">Contact</p>
            <ul className="mt-3 space-y-1.5 text-[14.5px] text-ivory/75">
              <li className="py-1.5">{siteConfig.contact.email}</li>
              <li className="py-1.5">{siteConfig.contact.location}</li>
              <li className="py-1.5"><a href="#contact" className="text-ivory underline decoration-ivory/30 underline-offset-[6px] hover:decoration-ivory">{cta.header}</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-ivory/15 py-6 text-[12.5px] text-ivory/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Hisaab. An early-stage research initiative.</p>
          <p>Hisaab is in its research and discovery phase. No product is currently available.</p>
        </div>
      </div>
    </footer>
  );
}
