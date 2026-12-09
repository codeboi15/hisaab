# Hisaab: website and brochure

Introductory website and two-page A4 brochure for **Hisaab**, an early-stage research initiative exploring how technology can simplify accounting operations for Indian businesses and CA firms. The site invites research conversations; it does not present a product.

Before launch, go through **[PLACEHOLDERS.md](PLACEHOLDERS.md)**. Brand rules are in **[BRAND.md](BRAND.md)**.

## What's inside

```
hisaab/
├── src/
│   ├── config/site.ts          ← contact details, founder, URLs (edit first)
│   ├── content/copy.ts         ← all website copy (research-stage positioning)
│   ├── content/sample.ts       ← synthetic data for the illustrated workflow
│   ├── app/                    ← Next.js App Router: layout, page, SEO, /api/enquiry
│   └── components/             ← Header, Footer, Logo, sections/*
├── public/                     ← logo SVGs, og-image.png, hisaab-introduction.pdf
├── brochure/
│   ├── brochure.html           ← editable brochure source (HTML/CSS, A4)
│   ├── brochure.config.json    ← brochure contact details + website URL for the QR
│   ├── fonts/                  ← Lora + DM Sans (SIL Open Font Licence), bundled for consistent output
│   └── dist/                   ← generated PDF + page previews
├── brand/                      ← master logo SVGs and share image
└── scripts/build-brochure.mjs  ← renders the PDF with Chrome
```

Stack: Next.js 15 (App Router), React 19, Tailwind CSS 4, TypeScript. Lora and DM Sans are self-hosted (no Google Fonts call). No database.

## Run locally

Requires Node.js 18.18+ (20 LTS or later recommended).

```bash
npm install
cp .env.example .env.local     # then edit
npm run dev                    # http://localhost:3000
```

## Edit content

| To change | Edit |
|---|---|
| Email, phone, city, founder name, LinkedIn, booking link | `src/config/site.ts` |
| Any website wording | `src/content/copy.ts` |
| Illustrated workflow data (synthetic) | `src/content/sample.ts` |
| Founder's note | `founder` in `src/content/copy.ts` |
| Button labels used across the site | `cta` in `src/content/copy.ts` |
| Colours | `@theme` block in `src/app/globals.css` |
| Founder photo | Add `public/founder.jpg`, set `founder.photo: "/founder.jpg"` |

Placeholders in `[square brackets]` render on the page exactly as written, so anything you missed is easy to spot.

## Contact form

The form posts JSON to `NEXT_PUBLIC_ENQUIRY_ENDPOINT` (default `/api/enquiry`). Pick one delivery option:

1. **Email via Resend** (recommended on Vercel). Create a free account at resend.com, verify your domain, then set `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL`. Replies go straight to the visitor (`reply_to` is set).
2. **Webhook.** Set `ENQUIRY_WEBHOOK_URL` to a Google Apps Script, Zapier, Make or Slack webhook. The route forwards the enquiry as JSON, useful for logging leads to a Google Sheet.
3. **Form service, no server** (for static hosting). Set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` to a Formspree or similar endpoint.
4. **Nothing configured.** The form opens the visitor's email app with the enquiry pre-filled and addressed to `contact.email`. It works, but it is the weakest option, so set up 1, 2 or 3 before sharing the link widely.

Spam protection: a hidden honeypot field plus server-side validation and length limits. Add Cloudflare Turnstile if spam becomes a problem.

## Deploy

**Vercel (simplest, supports the API route)**
1. Push this folder to a GitHub repository.
2. Import it at vercel.com → New Project. Framework is detected automatically.
3. Add the environment variables from `.env.example`.
4. Add your domain under Project → Settings → Domains.

**Netlify / Cloudflare Pages** also run Next.js with the API route through their Next.js adapters.

**Any static host (Hostinger, GoDaddy, S3, GitHub Pages)**
```bash
npm run build:static     # outputs ./out
```
Upload the contents of `out/`. The API route is excluded in this mode, so use option 3 or 4 above for the form.

## Brochure

```bash
# 1. Fill in brochure/brochure.config.json (website URL, email, founder, LinkedIn)
# 2. Rebuild
npm run brochure                # → brochure/dist/hisaab-introduction.pdf, copied to public/
npm run brochure -- --preview   # also writes page-1.png / page-2.png
```

- The script uses your installed Google Chrome. If it is not found, set `CHROME_PATH`.
- The QR code is generated automatically once `websiteUrl` no longer contains `[brackets]`. Until then, a dashed placeholder box is shown.
- Wording is edited directly in `brochure/brochure.html`. After edits, run with `--preview` and check that each page's footer is still visible. If text overflows, the page clips at the bottom rather than adding a third page.
- Fallback without Node: open `brochure/brochure.html` in Chrome → Print → A4, Margins: None, Background graphics on. `{{tokens}}` will then show as written, so replace them in the HTML first.

For WhatsApp sharing the PDF is under 100 KB. For print, use 100–120 gsm matt paper; colours are defined in sRGB.

## Checks before launch

- [ ] Every item in PLACEHOLDERS.md replaced (search the repo for `[`)
- [ ] `NEXT_PUBLIC_SITE_URL` set to the real domain (used by SEO, sitemap and share previews)
- [ ] One test enquiry sent and received
- [ ] Brochure rebuilt with real details, and the QR code scanned on a phone
- [ ] Share preview checked with LinkedIn Post Inspector
