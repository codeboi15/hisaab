/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — replace every value in [square brackets].
 *  This is the only file you need to edit for contact details.
 *  Anything still in [brackets] is shown on the site exactly as written,
 *  so unreplaced placeholders are easy to spot before launch.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "Hisaab",
  tagline: "Understanding accounting better. Exploring how to make it simpler.",
  positioning: "An early-stage initiative exploring how technology can simplify accounting operations for Indian businesses.",
  description:
    "Hisaab is an early-stage research initiative exploring how technology could simplify accounting operations for Indian businesses and CA firms. We are speaking with accountants and finance teams to understand their workflows before building anything.",

  /** Production URL, no trailing slash. Also settable via NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com",

  founder: {
    name: "Kumud Tayal",
    role: "Founder, Hisaab",
  },

  contact: {
    email: "kumud.tayal.9@gmail.com",
    /** Optional. Leave as "" to hide the phone line everywhere. */
    phone: "+91 98110 62693",
    location: "New Delhi, India",
    /** Optional scheduling link (Cal.com, Calendly, Google Calendar booking page). "" hides it. */
    bookingUrl: "",
  },

  enquiry: {
    /** Browser posts the form here. Can be a Formspree URL for static hosting. */
    endpoint: process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || "/api/enquiry",
  },

  brochurePath: "/hisaab-introduction.pdf",
} as const;

/** True while a value still contains a [placeholder]. */
export const isPlaceholder = (value: string) => /\[.*\]/.test(value);
