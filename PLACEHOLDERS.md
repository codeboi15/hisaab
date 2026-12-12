# Placeholders to replace before launch

Search the project for `[` to catch anything missed.

## Website: `src/config/site.ts`

| Field | Current value | Replace with |
|---|---|---|
| `founder.name` | `""` | Hidden; the founder's note is signed "Founder, Hisaab" |
| `contact.email` | `hisaab.lab@gmail.com` | Done (public address; form enquiries go to `ENQUIRY_TO_EMAIL`) |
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
| `email` | `hisaab.lab@gmail.com` (done) |
| `linkedinLabel` | `""` (hidden; add a label to show a LinkedIn line) |
| `founderName` | `""` (hidden; set a name to show a Founder line) |
| `phone` | `+91 98110 62693` (done) |
| `year` | `2026` |

## Statements to confirm as true for you

The site is written for the research and discovery phase. These lines are commitments or descriptions; edit any that don't match how you will operate.

| Where | Statement |
|---|---|
| Founder's note, `copy.ts` → `founder.letter` | Shortened from your wording, now in first person: "Working with financial technology and large-scale data systems has shown me…" |
| Get involved, `getInvolved.body` | "A short conversation by video call, phone or in person." Hero note: "about 20 minutes". |
| Get involved FAQ and hero note | "No client data" is needed, and "Please do not share confidential documents." |
| Contact form footnote | "We use these details only to arrange a conversation." Add a privacy policy page if you start storing enquiries. |
| Optional page `/illustration` | Synthetic data only. Linked from the research section; remove the link in `Capabilities.tsx` to hide it. |

## Assets you may want to add
- A domain-based email address (a Gmail address weakens credibility with CA partners)
