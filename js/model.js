// Turns the raw data into one common shape, so every screen can list "things waiting on someone".
import * as d from "./data.js";

export const PARTS = [
  { key: "projects", label: "Projects", href: "part.html?p=projects", other: "client", blurb: "Every open job, and who it is waiting on." },
  { key: "clients", label: "Clients", href: "part.html?p=clients", other: "client", blurb: "Each client's latest message, and who needs to reply." },
  { key: "finance", label: "Finance", href: "part.html?p=finance", other: "client", blurb: "Invoices to raise, chase and collect." },
  { key: "hiring", label: "Hiring", href: "part.html?p=hiring", other: "candidate", blurb: "Candidates in progress for open roles." },
  { key: "sales", label: "Sales", href: "part.html?p=sales", other: "client", blurb: "Open deals and the next step on each." },
];

// Ready-made views for different people. "apps" are the parts they use.
export const PRESETS = {
  all: { label: "Everyone", apps: PARTS.map((p) => p.key) },
  editor: { label: "Editor", apps: ["projects", "clients"] },
  finance: { label: "Finance lead", apps: ["finance", "clients"] },
  recruiter: { label: "Recruiter", apps: ["hiring"] },
  sales: { label: "Sales lead", apps: ["sales", "clients"] },
};

const clientPage = (id) => (id ? `client.html?c=${id}` : null);
const snippet = (text, n = 90) => (text.length > n ? text.slice(0, n - 1).trimEnd() + "\u2026" : text);

// One item = one thing that is open and has the ball with someone.
// { part, id, clientId, title, sub, needs, due, at, waitingOn, late, href }
export function openItems(part, all = false) {
  const late = (due) => Boolean(due) && due < d.TODAY;

  if (part === "projects") {
    return d.projects.filter((p) => all || p.status !== "done").map((p) => ({
      part, id: p.id, clientId: p.clientId, title: p.title,
      sub: `${d.client(p.clientId).name} \u00B7 ${p.owners.join(", ")}`,
      needs: p.needs, due: p.due, waitingOn: p.waitingOn, late: p.status !== "done" && late(p.due), href: clientPage(p.clientId),
      done: p.status === "done", doneLabel: "Done",
    }));
  }
  if (part === "clients") {
    return d.clients.map((c) => {
      const thread = d.messages.filter((m) => m.clientId === c.id).sort((a, b) => a.at.localeCompare(b.at));
      const last = thread.at(-1);
      const lastFromClient = thread.filter((m) => m.from === "client").at(-1);
      const waitingOn = last.from === "client" ? "us" : "client";
      return {
        part, id: c.id, clientId: c.id, title: c.name,
        sub: lastFromClient ? `${lastFromClient.by}: \u201C${snippet(lastFromClient.text)}\u201D` : "No messages yet",
        needs: waitingOn === "us" ? `Reply to ${last.by}` : `Waiting for ${c.contact.name} to reply`,
        at: last.at, waitingOn, late: false, href: clientPage(c.id),
      };
    });
  }
  if (part === "finance") {
    return d.invoices.filter((i) => all || i.status !== "paid").map((i) => ({
      part, id: i.id, clientId: i.clientId, title: `${i.id}, ${d.client(i.clientId).name}`,
      sub: `${d.fmtMoney(i.amount)} \u00B7 ${i.status}`,
      needs: i.needs, due: i.due, waitingOn: i.waitingOn, late: i.status === "overdue", href: clientPage(i.clientId),
      done: i.status === "paid", doneLabel: "Paid",
    }));
  }
  if (part === "hiring") {
    return d.candidates.map((c) => {
      const role = d.byId(d.roles, c.roleId);
      return {
        part, id: c.id, clientId: role.forClientId, title: c.name,
        sub: `${role.title} \u00B7 ${c.stage}`,
        needs: c.needs, due: c.due, waitingOn: c.waitingOn, late: late(c.due), href: clientPage(role.forClientId),
      };
    });
  }
  if (part === "sales") {
    return d.deals.filter((x) => all || x.stage !== "won").map((x) => ({
      part, id: x.id, clientId: x.clientId, title: x.title,
      sub: `${d.client(x.clientId).name} \u00B7 ${d.fmtMoney(x.value)} \u00B7 ${x.stage}`,
      needs: x.needs, due: x.due, waitingOn: x.waitingOn, late: x.stage !== "won" && late(x.due), href: clientPage(x.clientId),
      done: x.stage === "won", doneLabel: "Won",
    }));
  }
  return [];
}

export const allOpen = () => PARTS.flatMap((p) => openItems(p.key));

// Late first, then the ones waiting on us, then the oldest date.
export function sortItems(list) {
  const key = (i) => i.due ?? i.at.slice(0, 10);
  return [...list].sort((a, b) =>
    Number(b.late) - Number(a.late)
    || Number(b.waitingOn === "us") - Number(a.waitingOn === "us")
    || key(a).localeCompare(key(b)));
}

export const waitingOnUs = (part) => openItems(part).filter((i) => i.waitingOn === "us").length;

// ---- Home ----
// The next weekday after a date. From a Friday that is Monday.
export function nextWorkingDay(iso = d.TODAY) {
  const day = new Date(`${iso}T00:00:00Z`);
  do { day.setUTCDate(day.getUTCDate() + 1); } while ([0, 6].includes(day.getUTCDay()));
  return day.toISOString().slice(0, 10);
}

// "Needs us today": waiting on us and late, due today, or a client message to answer.
export const needsUsToday = (i) =>
  i.waitingOn === "us" && (i.late || i.part === "clients" || (i.due && i.due <= d.TODAY));

// Sorts everything in the chosen apps into the three lists on Home.
export function homeBuckets(keys) {
  const items = sortItems(keys.flatMap((key) => openItems(key)));
  const limit = nextWorkingDay();
  return {
    us: items.filter(needsUsToday),
    client: items.filter((i) => i.waitingOn === "client"),
    soon: items.filter((i) => i.waitingOn === "us" && !needsUsToday(i) && i.due && i.due <= limit),
  };
}

// ---- Client page ----
// Every message with a client, newest first, shaped like the other rows.
export function threadItems(clientId) {
  return d.messages
    .filter((m) => m.clientId === clientId)
    .sort((a, b) => b.at.localeCompare(a.at))
    .map((m) => ({
      part: "clients", id: m.id, clientId, title: `${m.by} \u00B7 ${m.channel}`, sub: m.text, needs: "",
      at: m.at, waitingOn: null, side: m.from === "client" ? "client" : "us",
      tagLabel: m.from === "client" ? "From client" : "From us", late: false, href: null,
    }));
}