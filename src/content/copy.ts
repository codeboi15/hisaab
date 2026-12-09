/**
 * All website copy lives here so it can be edited without touching layout code.
 *
 * Positioning: Hisaab is an early-stage research initiative. It is NOT a
 * launched product. Keep every line consistent with that: research areas,
 * not features; conversations, not demos; no integrations, metrics or clients.
 */

export const nav = [
  { label: "About", href: "#about" },
  { label: "Research areas", href: "#research" },
  { label: "Our approach", href: "#approach" },
  { label: "Founder", href: "#founder" },
  { label: "Get involved", href: "#get-involved" },
];

export const cta = {
  header: "Share your perspective",
  primary: "Share Your Perspective",
  research: "Understand Our Research",
  conversation: "Schedule a Research Conversation",
  experience: "Share Your Experience",
  submit: "Request a Conversation",
};

export const hero = {
  kicker: "Currently in the research and discovery phase",
  headlineA: "Let’s make accounting operations",
  headlineB: "simpler.",
  body: "Hisaab is an early-stage research initiative exploring how technology can reduce repetitive work in accounting and finance. We are currently speaking with CA firms, accountants and growing businesses to understand their challenges and identify opportunities for improvement.",
  stageNote: "We are not selling software. We are listening first.",
  flowTitle: "Questions we are asking",
  flow: [
    { n: "01", title: "Where does the time go?", body: "Which everyday tasks take the most effort across bookkeeping, invoices and reconciliations." },
    { n: "02", title: "Where do errors creep in?", body: "Which steps lead to mismatches, rework or late surprises at month-end and return time." },
    { n: "03", title: "What works well today?", body: "Which tools, habits and checks teams rely on and would not want to change." },
    { n: "04", title: "What would actually help?", body: "Which improvements professionals would value and trust, and which they would not." },
  ],
};

export const about = {
  index: "01",
  label: "About Hisaab",
  headline: "Before building software, we want to understand the problem.",
  intro:
    "Accounting is essential to every business, yet a considerable amount of everyday financial work involves collecting documents, entering information, reconciling records and resolving mismatches.",
  itemsTitle: "Everyday work we want to understand better",
  items: [
    { title: "Collecting documents", body: "Gathering bills, invoices and statements from clients, vendors and colleagues through email, WhatsApp and portals." },
    { title: "Entering information", body: "Recording invoices and transactions in the books: vendor details, GSTIN, tax heads and ledger mapping." },
    { title: "Reconciling records", body: "Matching bank statements, vendor ledgers and GSTR-2B against the books, often line by line." },
    { title: "Resolving mismatches", body: "Investigating duplicates, short payments, value differences and missing invoices." },
    { title: "Closing the month", body: "Bringing it all together in time for review, reporting and compliance deadlines." },
  ],
  quote:
    "Rather than assuming what businesses need, we want to learn directly from the people who work with these processes every day.",
  beliefsLabel: "What we believe",
  beliefs: [
    {
      title: "There may be a better way",
      body: "We believe there may be opportunities to make these workflows more structured, accurate and efficient through thoughtful use of technology.",
    },
    {
      title: "The people doing the work know best",
      body: "Accountants and finance teams understand these processes far better than any outsider. Any useful idea has to start with their experience.",
    },
  ],
};

export const illustration = {
  index: "03",
  label: "A typical workflow, illustrated",
  headline: "The kind of work we want to understand.",
  intro:
    "An illustration of the records an accounting team typically handles in a month, using synthetic data. It shows today’s manual work, not a Hisaab product. Select each stage to see what an accountant usually checks.",
  disclaimer: "Illustration only, with synthetic data. This is not a product screen. Names, GSTINs, amounts and account numbers are fictional.",
  badge: "Illustration · synthetic data",
};

export const research = {
  index: "02",
  label: "What we are researching",
  headline: "Six areas we want to understand.",
  intro:
    "These are research areas, not product features. For each one we want to learn how the workflow operates today, where manual effort is involved, and what improvements professionals would actually value.",
  columns: { area: "Research area", question: "What we want to understand", records: "Typical records", status: "Status" },
  status: "Researching",
  items: [
    {
      title: "Bookkeeping and transaction entry",
      body: "How day-to-day transactions are recorded, who enters them, and how ledgers and tax heads are chosen and checked.",
      records: "Vouchers, ledgers, TDS/TCS entries",
    },
    {
      title: "Purchase invoice processing",
      body: "How purchase invoices arrive, how their details are captured and verified, and where delays or errors occur.",
      records: "Invoices, GSTIN, HSN/SAC",
    },
    {
      title: "Bank and vendor reconciliation",
      body: "How teams match bank statements and vendor ledgers with the books, and how differences are investigated.",
      records: "Bank statements, vendor statements of account",
    },
    {
      title: "GST data validation and reconciliation",
      body: "How purchase registers are compared with GSTR-2B, and how missing invoices and input tax credit issues are followed up.",
      records: "Purchase register, GSTR-2B",
    },
    {
      title: "Document collection and organisation",
      body: "How documents are requested from clients and colleagues, tracked and filed, and how much follow-up that takes.",
      records: "Email, WhatsApp, shared folders",
    },
    {
      title: "Month-end accounting processes",
      body: "How firms and businesses plan, review and close each month, and what most often holds the close up.",
      records: "Checklists, review notes, reports",
    },
  ],
};

export const channels = {
  index: "04",
  label: "How information arrives",
  headline: "Financial information reaches accounting teams from many directions.",
  intro:
    "A pattern we often hear about, and want to understand better: data arrives through many channels, is handled by people, and ends up in the books and returns. We want to learn where this flow works and where it creates effort.",
  sourcesLabel: "Where information comes from",
  sources: [
    { title: "WhatsApp and email", body: "Bills and invoices shared by vendors, clients and colleagues as photos, PDFs and forwards." },
    { title: "Bank and government portals", body: "Bank statements, GSTR-2B and other data downloaded in different formats." },
    { title: "Business systems", body: "Billing software, marketplaces and ERPs that produce exports and reports." },
  ],
  middle: { title: "The accounting team", steps: ["Collects", "Enters", "Reconciles", "Reviews"] },
  outputsLabel: "Where it ends up",
  outputs: [
    { title: "The books", body: "Tally, Zoho Books, Busy, Odoo, ERPNext or spreadsheets" },
    { title: "Returns and reports", body: "GST returns, TDS filings and management reports" },
  ],
  note: "An illustration of a common pattern, not a description of a product.",
};

export const audiences = {
  index: "05",
  label: "Who we want to speak with",
  headline: "We would value your experience.",
  groups: [
    {
      label: "CA firms and accounting professionals",
      title: "We would love to understand how accounting firms manage multiple client accounts, organise their teams, handle recurring bookkeeping and manage reconciliation and compliance workflows.",
      points: [
        "CA firm partners and managers",
        "Accounting and bookkeeping professionals",
        "Outsourced accounting service providers",
        "Professionals working on GST and reconciliations",
      ],
    },
    {
      label: "Growing businesses",
      title: "We want to learn how business owners and finance teams manage everyday accounting activities, coordinate with their CAs and maintain accurate financial records.",
      points: [
        "Founders and owners of SMEs",
        "Finance managers and accounts teams",
        "D2C, manufacturing, trading and distribution businesses",
        "Anyone who coordinates closely with a CA firm",
      ],
    },
  ],
};

export const approach = {
  index: "06",
  label: "Our research approach",
  headline: "Four stages, starting with listening.",
  steps: [
    { n: "01", title: "Listen", body: "Speak with CA firms, accountants and businesses." },
    { n: "02", title: "Understand", body: "Document existing workflows and recurring challenges." },
    { n: "03", title: "Explore", body: "Identify where technology could genuinely help." },
    { n: "04", title: "Evaluate", body: "Determine which problems are worth solving and validate possible approaches." },
  ],
  note: "We are at the beginning of this process. None of these stages is complete, and we will only decide what to build once we have listened.",
};

export const software = {
  label: "The software teams already use",
  headline: "Any idea has to fit the way you already work.",
  body: "Most teams have settled tools for their books. We want to understand how people work with them day to day, and what they would never want to change.",
  tools: ["Tally", "Zoho Books", "Busy", "Odoo", "ERPNext"],
  footnote: "Hisaab has no integration or partnership with these products. Product names are trademarks of their respective owners.",
  ask: "Use something else, or mostly spreadsheets? We would like to hear about that too.",
};

export const founder = {
  index: "07",
  label: "Founder’s note",
  headline: "Built from an interest in finance and technology.",
  letter: [
    "Hisaab comes from an interest in the intersection of software engineering, financial systems and accounting operations.",
    "Working with financial technology and large-scale data systems has highlighted how important reliable financial information and well-designed processes are.",
    "The motivation behind Hisaab is to understand the everyday challenges faced by accounting professionals and explore whether technology can make their work simpler.",
    "We are starting by listening.",
  ],
  strands: [
    { title: "Software engineering", body: "An interest in building systems carefully." },
    { title: "Financial systems", body: "An appreciation of how much reliable data matters." },
    { title: "Accounting operations", body: "A wish to understand the work as it is really done." },
  ],
};

export const getInvolved = {
  index: "08",
  label: "Get involved",
  headline: "Help shape what Hisaab explores next.",
  body: [
    "We are looking to connect with CA firms, accountants and businesses willing to share their experiences and perspectives.",
    "Whether you manage a CA practice, oversee finance operations or run a growing business, your insights can help us understand which accounting challenges deserve attention.",
  ],
  involvesTitle: "What a conversation involves",
  involves: [
    "About 20 minutes, by video call, phone or in person.",
    "Questions about your workflows, challenges and what you would value.",
    "No software to evaluate and no sales pitch.",
  ],
  suitsTitle: "Good to know",
  suits: [
    "No client data or documents are needed.",
    "You can share as much or as little as you like.",
    "Prefer to write instead? Share your experience through the form.",
  ],
};

export const faq = {
  index: "09",
  label: "Questions",
  headline: "Straight answers.",
  items: [
    {
      q: "Is Hisaab a product I can use or subscribe to?",
      a: "No. Hisaab is in its research and discovery phase. There is no product, platform or subscription available today.",
    },
    {
      q: "Are you trying to sell me something?",
      a: "No. A conversation with us is a research discussion. We want to understand your workflows and challenges, not demonstrate or sell software.",
    },
    {
      q: "What happens in a research conversation?",
      a: "We ask how your team handles areas such as bookkeeping, invoices, reconciliations, GST and month-end, where the effort goes, and what you would find genuinely useful. It usually takes about 20 minutes.",
    },
    {
      q: "Do I need to share client data or documents?",
      a: "No. We are interested in how the work is done, not in any client’s numbers. Please do not send confidential documents.",
    },
    {
      q: "What will you do with what I share?",
      a: "We use it only to understand accounting workflows and decide what is worth exploring. We will not publish anything that identifies you or your organisation without your permission.",
    },
    {
      q: "Will Hisaab eventually build software?",
      a: "Possibly. That depends on what we learn. If we do, we would want it to work alongside the tools teams already use, and we would be open about what exists and what does not.",
    },
  ],
};

export const contact = {
  index: "10",
  label: "Contact",
  headline: "Have 20 minutes to share your perspective?",
  body: "We would appreciate a brief conversation to learn about your accounting workflows, challenges and expectations. This is a research discussion, not a software sales pitch.",
  orgTypes: ["CA firm", "Business", "Accounting professional", "Other"],
  processesPlaceholder: "For example: GST reconciliation, collecting client documents, month-end close, vendor reconciliation.",
  writtenLabel: "I would prefer to share my experience in writing rather than on a call",
  sentTitle: "Thank you for offering your time.",
  sentBody: "We will reply by email to arrange a short conversation at a time that suits you.",
};
