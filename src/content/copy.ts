/**
 * All website copy lives here so it can be edited without touching layout code.
 *
 * Positioning: Hisaab is an early-stage research initiative. It is NOT a
 * launched product. Keep every line consistent with that: research areas,
 * not features; conversations, not demos; no integrations, metrics or clients.
 * Say it once, clearly, rather than repeating it in every section.
 */

// Links start with "/" so they also work from the /illustration page.
export const nav = [
  { label: "The problem", href: "/#about" },
  { label: "Research areas", href: "/#research" },
  { label: "Who we speak with", href: "/#who" },
  { label: "Founder", href: "/#founder" },
  { label: "Get involved", href: "/#get-involved" },
];

export const cta = {
  header: "Schedule a conversation",
  primary: "Schedule a Research Conversation",
  research: "See What We’re Exploring",
  conversation: "Schedule a Research Conversation",
  experience: "Prefer to Write? Share in Writing",
  submit: "Request a Conversation",
};

export const hero = {
  kicker: "Research stage · Accounting operations in India",
  headlineA: "Let’s make accounting operations",
  headlineB: "simpler.",
  body: "Hisaab is an early-stage initiative exploring how technology could reduce repetitive work in accounting. Before building anything, we are speaking with CA firms, accountants and growing businesses to understand how the work is really done.",
  stageNote: "Conversations take about 20 minutes. No sales pitch, no client data.",
  flowTitle: "Questions we are asking",
  flow: [
    { n: "01", title: "Where does the time go?", body: "Which everyday tasks take the most effort." },
    { n: "02", title: "Where do errors creep in?", body: "Which steps lead to rework or late surprises." },
    { n: "03", title: "What works well today?", body: "Which tools and habits teams would keep." },
    { n: "04", title: "What would actually help?", body: "Which improvements professionals would trust." },
  ],
};

export const about = {
  index: "01",
  label: "The problem",
  headline: "Much of everyday accounting is still repetitive.",
  intro:
    "Collecting documents, entering invoices, reconciling records and chasing mismatches take up a large share of every month. The work matters, but much of it is manual and repeated cycle after cycle.",
  quote: "Rather than assuming what would help, we want to learn from the people who do this work every day.",
};

export const illustration = {
  label: "A typical month, illustrated",
  headline: "The kind of work we want to understand.",
  intro:
    "An illustration of the records an accounting team typically handles in a month, using synthetic data. It shows today’s manual work, not a Hisaab product. Select each stage to see what an accountant usually checks.",
  disclaimer: "Illustration only, with synthetic data. This is not a product screen. Names, GSTINs, amounts and account numbers are fictional.",
  badge: "Illustration · synthetic data",
  link: "See an illustrated month of accounting work",
  back: "Back to the homepage",
};

export const research = {
  index: "02",
  label: "What we want to understand",
  headline: "Four areas of accounting work.",
  intro: "For each, we want to learn how it works today, where the manual effort goes, and what would genuinely help.",
  columns: { area: "Research area", question: "What we want to understand" },
  items: [
    {
      title: "Bookkeeping and invoice processing",
      body: "How invoices arrive and get entered, and how ledgers and tax heads are chosen and checked.",
    },
    {
      title: "Bank and vendor reconciliation",
      body: "How bank statements and vendor ledgers are matched with the books, and how differences are resolved.",
    },
    {
      title: "GST and compliance workflows",
      body: "How purchase registers are checked against GSTR-2B, and how credit issues and filing deadlines are handled.",
    },
    {
      title: "Document collection and month-end closing",
      body: "How documents are gathered from clients and colleagues, and what most often holds up the close.",
    },
  ],
};

export const approach = {
  label: "How we are going about it",
  steps: [
    { n: "01", title: "Listen", body: "Speak with CA firms, accountants and businesses." },
    { n: "02", title: "Understand", body: "Map current workflows and recurring challenges." },
    { n: "03", title: "Explore", body: "Identify where technology could genuinely help." },
  ],
};

export const audiences = {
  index: "03",
  label: "Who we want to speak with",
  headline: "Your day-to-day experience matters most.",
  groups: [
    {
      label: "CA firms and accounting professionals",
      title: "How you manage many client accounts, organise your team and keep up with reconciliations and compliance.",
      points: [
        "CA firm partners and managers",
        "Accountants and bookkeepers",
        "Outsourced accounting providers",
      ],
    },
    {
      label: "Growing businesses",
      title: "How you handle everyday accounting, work with your CA and keep your records accurate.",
      points: [
        "Founders and SME owners",
        "Finance managers and accounts teams",
        "D2C, manufacturing and trading businesses",
      ],
    },
  ],
};

export const founder = {
  index: "04",
  label: "About the founder",
  headline: "Built from an interest in finance and technology.",
  letter: [
    "Hisaab comes from an interest in where software engineering, financial systems and accounting meet.",
    "Working with financial technology and large-scale data systems has shown me how much depends on reliable information and well-designed processes. Hisaab is my attempt to understand the everyday challenges accounting professionals face, and whether technology can make their work simpler.",
    "We are starting by listening.",
  ],
  strands: [
    { title: "Software engineering", body: "Building systems carefully." },
    { title: "Financial systems", body: "Knowing how much reliable data matters." },
    { title: "Accounting operations", body: "Understanding the work as it is really done." },
  ],
};

export const getInvolved = {
  index: "05",
  label: "Get involved",
  headline: "Share 20 minutes of your experience.",
  body: [
    "A short conversation by video call, phone or in person about how your team works, where the effort goes and what would help. What you share will shape what Hisaab explores next.",
  ],
  faqTitle: "Common questions",
  faq: [
    {
      q: "Is Hisaab currently available as software?",
      a: "No. We are still researching, and there is no product or subscription today.",
    },
    {
      q: "Are these conversations sales discussions?",
      a: "No. There is nothing to sell. We want to understand your workflows and challenges.",
    },
    {
      q: "Do participants need to share confidential client information?",
      a: "No. We are interested in how the work is done, not in any client’s numbers. Please do not share confidential documents.",
    },
  ],
};

export const contact = {
  label: "Request a conversation",
  headline: "Have 20 minutes to share your perspective?",
  body: "Leave your details and we will reply by email to find a time that suits you.",
  orgTypes: ["CA firm", "Business", "Accounting professional", "Other"],
  processesPlaceholder: "For example: GST reconciliation, collecting client documents, month-end close, vendor reconciliation.",
  writtenLabel: "I would prefer to share my experience in writing rather than on a call",
  sentTitle: "Thank you for offering your time.",
  sentBody: "We will reply by email to arrange a short conversation at a time that suits you.",
};
