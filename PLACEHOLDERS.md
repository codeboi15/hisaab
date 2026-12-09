# Placeholders to replace before launch

Search the project for `[` to catch anything missed.

## Website: `src/config/site.ts`

| Field | Current value | Replace with |
|---|---|---|
| `founder.name` | `Kumud Tayal` | Done |
| `contact.email` | `kumud.tayal.9@gmail.com` | Done (switch to a domain email later) |
| `contact.phone` | `+91 98110 62693` | Done, or `""` to hide it |
| `contact.location` | `New Delhi, India` | Done |
| `contact.bookingUrl` | `""` | Cal.com or Calendly link (optional) |

## Environment: `.env.local` or hosting settings

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your real domain, e.g. `https://hisaab.in` |
| `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | Email delivery for the form, **or** |
| `ENQUIRY_WEBHOOK_URL` | Webhook delivery, **or** |
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | Form-service URL for static hosting |

## Brochure: `brochure/brochure.config.json`, then `npm run brochure`

| Field | Current value |
|---|---|
| `websiteUrl` | `[https://www.yourdomain.com]` (also generates the QR code) |
| `websiteLabel` | `[www.yourdomain.com]` |
| `email` | `kumud.tayal.9@gmail.com` (done) |
| `linkedinLabel` | `""` (hidden; add a label to show a LinkedIn line) |
| `founderName` | `""` (hidden; set a name to show a Founder line) |
| `phone` | `+91 98110 62693` (done) |
| `year` | `2026` |

## Statements to confirm as true for you

The site is written for the research and discovery phase. These lines are commitments or descriptions; edit any that don't match how you will operate.

| Where | Statement |
|---|---|
| Founder's note, `copy.ts` → `founder.letter` | Your wording, used as given: "Working with financial technology and large-scale data systems has highlighted…" |
| Get involved, `getInvolved.involves` | "About 20 minutes, by video call, phone or in person." |
| Get involved and FAQ | "No client data or documents are needed." |
| FAQ, "What will you do with what I share?" | "We will not publish anything that identifies you or your organisation without your permission." |
| FAQ, "Will Hisaab eventually build software?" | "…we would want it to work alongside the tools teams already use." |
| Contact form footnote | "We use these details only to arrange a conversation." Add a privacy policy page if you start storing enquiries. |
| Software section, `software.footnote` | "Hisaab has no integration or partnership with these products." Keep this true. |

## Assets you may want to add
- A domain-based email address (a Gmail address weakens credibility with CA partners)
