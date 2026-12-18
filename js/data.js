// Shared sample data for all five parts. Everything links by clientId.
// "Today" is fixed so the demo looks the same whenever it is opened.

export const TODAY = "2026-12-18";          // a Friday
export const NOW = "2026-12-18T10:50";      // ten minutes before the Kestrel call
export const ME = "RM";                     // the person using the app: Riya Menon, producer

// Who is the ball with? Every open item is one of these.
export const WAIT_LABEL = {
  us: "Waiting on us",
  client: "Waiting on client",
  candidate: "Waiting on candidate",
};

export const people = [
  { initials: "RM", name: "Riya Menon", role: "Producer" },
  { initials: "PS", name: "Pranav Shah", role: "Editor" },
  { initials: "JT", name: "Jia Tan", role: "Motion designer" },
  { initials: "SD", name: "Sana Dutt", role: "Editor" },
  { initials: "MK", name: "Mihir Kapoor", role: "Copywriter" },
  { initials: "NV", name: "Neha Verma", role: "Designer" },
  { initials: "AK", name: "Arjun Kale", role: "Account manager" },
];

export const clients = [
  { id: "sun", name: "Sunrise Foods", brands: ["Sunrise Chai", "Sunrise Oats"], contact: { name: "Meera Iyer", role: "Brand manager" }, owner: "AK", since: 2024 },
  { id: "kes", name: "Kestrel Motors", brands: ["Kestrel EV"], contact: { name: "Aditi Rao", role: "Marketing lead" }, owner: "AK", since: 2025 },
  { id: "blo", name: "Bloom Skincare", brands: ["Bloom Glow", "Bloom Men"], contact: { name: "Kabir Shah", role: "Head of marketing" }, owner: "AK", since: 2024 },
  { id: "nor", name: "Northwind Telecom", brands: ["Northwind 5G"], contact: { name: "Dev Malhotra", role: "Head of content" }, owner: "AK", since: 2023 },
  { id: "hal", name: "Halo Jewellers", brands: ["Halo Bridal"], contact: { name: "Isha Kapoor", role: "Creative director" }, owner: "AK", since: 2025 },
];

export const calls = [
  { id: "call-1", clientId: "kes", at: "2026-12-18T11:00", title: "Kestrel EV weekly check-in", with: "Aditi Rao" },
  { id: "call-2", clientId: "blo", at: "2026-12-18T16:00", title: "Bloom Men grade review", with: "Kabir Shah" },
];

// Messages from clients and from us. "from" is who wrote it.
export const messages = [
  { id: "m1", clientId: "kes", from: "us", by: "Arjun Kale", at: "2026-12-15T11:20", channel: "Email", text: "Sharing online cut v2 for the Kestrel 60s. Notes on voiceover pacing are marked at 0:14 and 0:41." },
  { id: "m2", clientId: "kes", from: "client", by: "Aditi Rao", at: "2026-12-16T17:05", channel: "WhatsApp", text: "Cut v2 looks good. Legal still has to look at the range claim." },
  { id: "m3", clientId: "kes", from: "client", by: "Aditi Rao", at: "2026-12-17T18:42", channel: "Email", text: "Legal flagged the 320 km line again. Can we say \u201cup to 320 km (ARAI)\u201d instead? We also need a 15s cutdown by Tuesday for the dealer launch." },

  { id: "m4", clientId: "sun", from: "client", by: "Meera Iyer", at: "2026-12-12T15:30", channel: "Email", text: "Frames 1 to 3 are great. We will send notes on the rest after Thursday\u2019s board meeting." },
  { id: "m5", clientId: "sun", from: "us", by: "Arjun Kale", at: "2026-12-16T10:15", channel: "Email", text: "Hi Meera, a gentle nudge on the storyboard notes. The launch film schedule has room until Monday." },

  { id: "m6", clientId: "blo", from: "us", by: "Arjun Kale", at: "2026-12-15T12:00", channel: "Email", text: "Grade v2 for the Bloom Men hero film is ready for your review." },
  { id: "m7", clientId: "blo", from: "client", by: "Kabir Shah", at: "2026-12-17T10:30", channel: "Email", text: "Skin tones are warmer than the approved reference. Can we try again before the 22nd?" },

  { id: "m8", clientId: "nor", from: "client", by: "Dev Malhotra", at: "2026-12-11T14:10", channel: "Email", text: "Cut v3 is close. We will share consolidated notes by Monday." },
  { id: "m9", clientId: "nor", from: "us", by: "Arjun Kale", at: "2026-12-14T09:45", channel: "Email", text: "Great, we are holding the edit suite for your notes." },

  { id: "m10", clientId: "hal", from: "client", by: "Isha Kapoor", at: "2026-12-16T13:20", channel: "WhatsApp", text: "Venue is confirmed for 3 January. We will send the permit letter tomorrow." },
  { id: "m11", clientId: "hal", from: "us", by: "Arjun Kale", at: "2026-12-17T09:30", channel: "WhatsApp", text: "Thanks Isha, we will keep the crew on hold until the letter arrives." },
];

// Projects: status is todo, in_progress, client_review, blocked or done.
// waitingOn is "us" or "client" for every open job; needs says what is needed from them.
export const projects = [
  { id: "P-101", clientId: "sun", title: "Oats launch film: storyboard v2", status: "client_review", priority: "high", due: "2026-12-16", owners: ["NV", "RM"], waitingOn: "client", needs: "Notes on frames 4 to 9" },
  { id: "P-102", clientId: "sun", title: "Chai 30s: final sound mix", status: "in_progress", priority: "normal", due: "2026-12-21", owners: ["MK", "JT"], waitingOn: "us", needs: "Finish the mix" },
  { id: "P-103", clientId: "sun", title: "Oats reels: 12 Instagram captions", status: "todo", priority: "normal", due: "2026-12-22", owners: ["MK"], waitingOn: "us", needs: "Write captions" },
  { id: "P-104", clientId: "sun", title: "Chai: 3 YouTube thumbnails", status: "done", priority: "normal", due: "2026-12-15", owners: ["PS"], waitingOn: null, needs: "" },

  { id: "P-201", clientId: "kes", title: "30s film: script draft", status: "blocked", priority: "urgent", due: "2026-12-19", owners: ["MK", "NV"], waitingOn: "client", needs: "Legal sign-off on the range claim" },
  { id: "P-202", clientId: "kes", title: "60s film: online cut v2", status: "in_progress", priority: "high", due: "2026-12-21", owners: ["SD"], waitingOn: "us", needs: "Apply voiceover pacing notes" },
  { id: "P-203", clientId: "kes", title: "15s cutdown for dealer launch", status: "todo", priority: "high", due: "2026-12-22", owners: ["SD", "JT"], waitingOn: "us", needs: "Start the cutdown" },
  { id: "P-204", clientId: "kes", title: "Export and deliver all formats", status: "todo", priority: "normal", due: "2026-12-24", owners: ["JT"], waitingOn: "us", needs: "Export after final approval" },
  { id: "P-205", clientId: "kes", title: "3 YouTube thumbnails", status: "done", priority: "low", due: "2026-12-10", owners: ["PS"], waitingOn: null, needs: "" },

  { id: "P-301", clientId: "blo", title: "Bloom Men hero film: grade v3", status: "in_progress", priority: "urgent", due: "2026-12-17", owners: ["NV"], waitingOn: "us", needs: "Regrade skin tones to the approved reference" },
  { id: "P-302", clientId: "blo", title: "Bloom Glow: edit feedback round 2", status: "in_progress", priority: "normal", due: "2026-12-19", owners: ["JT"], waitingOn: "us", needs: "Apply round 2 notes" },
  { id: "P-303", clientId: "blo", title: "Bloom Men: shoot prep list", status: "blocked", priority: "normal", due: "2026-12-16", owners: ["MK", "AK"], waitingOn: "us", needs: "Confirm the location permit" },
  { id: "P-304", clientId: "blo", title: "Bloom Glow: export and deliver", status: "done", priority: "normal", due: "2026-12-11", owners: ["PS"], waitingOn: null, needs: "" },

  { id: "P-401", clientId: "nor", title: "5G launch film: offline cut v3", status: "in_progress", priority: "normal", due: "2026-12-23", owners: ["SD"], waitingOn: "us", needs: "Hold for client notes" },
  { id: "P-402", clientId: "nor", title: "5G: apply client notes on cut", status: "client_review", priority: "normal", due: "2026-12-22", owners: ["PS"], waitingOn: "client", needs: "Consolidated notes on cut v3" },
  { id: "P-403", clientId: "nor", title: "5G: caption copy", status: "done", priority: "normal", due: "2026-12-12", owners: ["AK"], waitingOn: null, needs: "" },
  { id: "P-404", clientId: "nor", title: "5G launch film: storyboard v2", status: "todo", priority: "high", due: "2026-12-18", owners: ["SD"], waitingOn: "us", needs: "Draw the final frames" },

  { id: "P-501", clientId: "hal", title: "Bridal: shoot prep list", status: "client_review", priority: "high", due: "2026-12-18", owners: ["MK", "SD"], waitingOn: "client", needs: "Permit letter for the venue" },
  { id: "P-502", clientId: "hal", title: "Bridal: 3 YouTube thumbnails", status: "todo", priority: "urgent", due: "2026-12-17", owners: ["MK"], waitingOn: "us", needs: "Design the thumbnails" },
  { id: "P-503", clientId: "hal", title: "Bridal: online cut v2", status: "in_progress", priority: "normal", due: "2026-12-26", owners: ["JT"], waitingOn: "us", needs: "Finish the cut" },
  { id: "P-504", clientId: "hal", title: "Bridal: storyboard v3", status: "done", priority: "low", due: "2026-12-09", owners: ["RM", "PS"], waitingOn: null, needs: "" },
];

// Invoices: status is draft, sent, overdue or paid. Amounts are in rupees.
export const invoices = [
  { id: "INV-0412", clientId: "kes", amount: 480000, issued: "2026-11-28", due: "2026-12-12", status: "overdue", waitingOn: "client", needs: "Payment (6 days late)" },
  { id: "INV-0418", clientId: "kes", amount: 320000, issued: null, due: "2027-01-10", status: "draft", waitingOn: "us", needs: "Raise after the cutdown is delivered" },
  { id: "INV-0409", clientId: "sun", amount: 260000, issued: "2026-12-05", due: "2026-12-20", status: "sent", waitingOn: "client", needs: "Payment due Sunday" },
  { id: "INV-0415", clientId: "blo", amount: 540000, issued: "2026-12-10", due: "2026-12-30", status: "sent", waitingOn: "client", needs: "Payment" },
  { id: "INV-0401", clientId: "nor", amount: 410000, issued: "2026-11-10", due: "2026-11-25", status: "paid", waitingOn: null, needs: "" },
  { id: "INV-0420", clientId: "nor", amount: 180000, issued: null, due: "2027-01-05", status: "draft", waitingOn: "us", needs: "Send with the final cut" },
  { id: "INV-0405", clientId: "hal", amount: 350000, issued: "2026-11-25", due: "2026-12-10", status: "overdue", waitingOn: "client", needs: "Payment (8 days late)" },
];

// Hiring: roles may be open because of a client (forClientId).
export const roles = [
  { id: "R-1", title: "Motion designer (contract)", status: "open", forClientId: "kes", reason: "Cover the Kestrel 15s cutdown and delivery" },
  { id: "R-2", title: "Junior editor", status: "open", forClientId: null, reason: "Edit-suite capacity in January" },
  { id: "R-3", title: "Copywriter (Hindi)", status: "open", forClientId: null, reason: "Regional work for Sunrise and Northwind" },
];

export const candidates = [
  { id: "C-1", roleId: "R-1", name: "Tara Nair", stage: "Portfolio review", due: "2026-12-18", waitingOn: "us", needs: "Decide today. She has another offer" },
  { id: "C-2", roleId: "R-1", name: "Vikram Rao", stage: "Test task sent", due: "2026-12-20", waitingOn: "candidate", needs: "Test task due Sunday" },
  { id: "C-3", roleId: "R-2", name: "Anil Joshi", stage: "Interview", due: "2026-12-19", waitingOn: "us", needs: "Send interview feedback" },
  { id: "C-4", roleId: "R-3", name: "Sneha Pillai", stage: "Offer sent", due: "2026-12-21", waitingOn: "candidate", needs: "Reply to the offer" },
];

// Sales: stage is discovery, proposal, negotiation or won.
export const deals = [
  { id: "D-1", clientId: "kes", title: "Dealer series: 6 short films", value: 1800000, stage: "proposal", due: "2026-12-23", waitingOn: "client", needs: "Decision after the dealer launch" },
  { id: "D-2", clientId: "sun", title: "Chai summer campaign", value: 2400000, stage: "negotiation", due: "2026-12-19", waitingOn: "us", needs: "Send the revised scope" },
  { id: "D-3", clientId: "blo", title: "Bloom Men influencer cutdowns", value: 650000, stage: "discovery", due: "2026-12-22", waitingOn: "us", needs: "Book a discovery call" },
  { id: "D-4", clientId: "nor", title: "5G festive spots", value: 1200000, stage: "proposal", due: "2026-12-26", waitingOn: "client", needs: "Feedback on the proposal" },
  { id: "D-5", clientId: "hal", title: "Bridal winter film", value: 2100000, stage: "won", due: "2026-12-01", waitingOn: null, needs: "" },
];

// ---- Helpers ----
const day = (iso) => new Date(`${iso.slice(0, 10)}T00:00:00Z`);

export const byId = (list, id) => list.find((x) => x.id === id);
export const person = (initials) => people.find((p) => p.initials === initials);
export const client = (id) => byId(clients, id);
export const daysUntil = (iso, from = TODAY) => Math.round((day(iso) - day(from)) / 86400000);

export function fmtDate(iso, opts = { day: "numeric", month: "short" }) {
  return day(iso).toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });
}
export function fmtTime(iso) {
  const [h, m] = iso.slice(11, 16).split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}
// "Today, 6:42 pm", "Yesterday, 6:42 pm" or "15 Dec, 6:42 pm"
export function fmtWhen(iso) {
  const d = daysUntil(iso);
  const label = d === 0 ? "Today" : d === -1 ? "Yesterday" : fmtDate(iso);
  return `${label}, ${fmtTime(iso)}`;
}
export function fmtMoney(n) {
  return "\u20B9" + n.toLocaleString("en-IN");
}
export function minutesUntil(iso, from = NOW) {
  return Math.round((new Date(iso + ":00Z") - new Date(from + ":00Z")) / 60000);
}