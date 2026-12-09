/**
 * SYNTHETIC DATA for the illustrated workflow section. It shows the manual
 * work an accounting team typically does; it is NOT a Hisaab product screen.
 * Every company name, GSTIN, invoice number, phone and account number here is
 * fictional. GSTINs follow the 15-character format but are not real registrations.
 */

export const sampleClient = {
  name: "Aravalli Components Pvt Ltd",
  place: "Faridabad, Haryana",
  gstin: "06AAKCA4471R1ZQ",
};

export const inr = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ── Stage 1: book entry from a WhatsApp invoice ───────────────────────── */
export const bookEntry = {
  source: "WhatsApp · received 08 Dec 2026, 10:42 · from +91 9XXXX XX214",
  fields: [
    { k: "Vendor", v: "Shivalik Engineering Services" },
    { k: "Vendor GSTIN", v: "06AAQFS8352L1Z9" },
    { k: "Invoice no.", v: "SES/26-27/0912" },
    { k: "Invoice date", v: "04-12-2026" },
    { k: "Place of supply", v: "06 – Haryana (intra-state)" },
    { k: "Description", v: "Annual maintenance, CNC machines · SAC 9987" },
    { k: "Taxable value", v: inr(40000), num: true },
    { k: "CGST @ 9%", v: inr(3600), num: true },
    { k: "SGST @ 9%", v: inr(3600), num: true },
    { k: "Invoice total", v: inr(47200), num: true, strong: true },
  ],
  checks: [
    { ok: true, text: "GSTIN and state code consistent with the place of supply" },
    { ok: true, text: "Not already booked: no earlier SES/26-27/0912 from this vendor" },
    { ok: true, text: "Tax rate consistent with this vendor’s previous invoices" },
    { ok: false, text: "Expense ledger to choose: repairs, or capitalise as part of the asset?" },
  ],
  voucher: {
    type: "Purchase",
    lines: [
      { ledger: "Repairs & Maintenance – Plant & Machinery", dr: 40000 },
      { ledger: "Input CGST @ 9%", dr: 3600 },
      { ledger: "Input SGST @ 9%", dr: 3600 },
      { ledger: "Shivalik Engineering Services", cr: 46400 },
      { ledger: "TDS Payable – Contractors @ 2%", cr: 800 },
    ] as { ledger: string; dr?: number; cr?: number }[],
    note: "TDS on contract payments at 2% of the taxable value (₹40,000), deducted at the time of booking.",
  },
};

/* ── Stage 2: bank reconciliation ──────────────────────────────────────── */
export type BankRow = {
  date: string; narration: string; dr?: number; cr?: number;
  match: string; status: "matched" | "review";
};
export const bankRec = {
  account: "Current account ••4417 · 01–07 Dec 2026",
  rows: [
    { date: "02-12", narration: "NEFT/N3361021183/KAVERI PACKAGING", dr: 112500, match: "Payment · KP/1187", status: "matched" },
    { date: "03-12", narration: "UPI/634718812/RAHUL MOTORS", cr: 58410, match: "Receipt · ACL/26-27/341", status: "matched" },
    { date: "05-12", narration: "NEFT/N3390551027/SHIVALIK ENGG SER", dr: 46400, match: "Payment · SES/26-27/0912", status: "matched" },
    { date: "06-12", narration: "IMPS/633912874/NILGIRI LOGISTICS", dr: 23000, match: "Books ₹23,600 (NL-552) · difference ₹600", status: "review" },
    { date: "06-12", narration: "CHQ DEP 004512", cr: 18250, match: "No book entry found", status: "review" },
    { date: "07-12", narration: "CHGS/IMPS/GST", dr: 354, match: "Likely bank charges ₹300 + IGST ₹54: to confirm", status: "review" },
  ] as BankRow[],
};

/* ── Stage 3: purchase register vs GSTR-2B ─────────────────────────────── */
export type GstRow = {
  supplier: string; gstin: string; invoice: string;
  books: number | null; gstr2b: number | null;
  status: "matched" | "missing" | "mismatch" | "unbooked";
};
export const gstRec = {
  period: "Return period November 2026 · Purchase register vs GSTR-2B (ITC)",
  rows: [
    { supplier: "Kaveri Packaging", gstin: "06AAGFK2290C1ZM", invoice: "KP/1187", books: 17161.02, gstr2b: 17161.02, status: "matched" },
    { supplier: "Nilgiri Logistics", gstin: "33AAHFN6614D1Z2", invoice: "NL-552", books: 3600, gstr2b: 3600, status: "matched" },
    { supplier: "Doaba Steel Traders", gstin: "03AACFD5527H1ZX", invoice: "DST/2611/088", books: 27000, gstr2b: null, status: "missing" },
    { supplier: "Mewat Fasteners", gstin: "06ABCFM3381P1Z6", invoice: "MF/1145", books: 4320, gstr2b: 3420, status: "mismatch" },
    { supplier: "Ganga Polymers", gstin: "09AAKCG7713Q1ZB", invoice: "GP/26-27/2210", books: null, gstr2b: 6480, status: "unbooked" },
  ] as GstRow[],
};
export const gstStatusText: Record<GstRow["status"], string> = {
  matched: "Matched",
  missing: "Not in GSTR-2B: follow up with supplier",
  mismatch: "Value mismatch",
  unbooked: "In GSTR-2B, not in books",
};
export function gstSummary() {
  const books = gstRec.rows.reduce((s, r) => s + (r.books ?? 0), 0);
  const twoB = gstRec.rows.reduce((s, r) => s + (r.gstr2b ?? 0), 0);
  const atRisk = gstRec.rows.reduce((s, r) => {
    if (r.status === "missing") return s + (r.books ?? 0);
    if (r.status === "mismatch") return s + Math.max(0, (r.books ?? 0) - (r.gstr2b ?? 0));
    return s;
  }, 0);
  return { books, twoB, atRisk };
}

/* ── Stage 4: delivery into Tally ──────────────────────────────────────── */
export const tally = {
  batch: "01–07 Dec 2026 · fictional client",
  rows: [
    { type: "Purchase", count: 14, amount: 684250, status: "Reviewed" },
    { type: "Payment", count: 9, amount: 312900, status: "Reviewed" },
    { type: "Receipt", count: 6, amount: 245610, status: "Reviewed" },
    { type: "Journal", count: 3, amount: 4160, status: "1 awaiting review" },
  ],
  note: "In many teams, each of these steps is done by hand, every month. This is the kind of effort we want to understand better.",
};
