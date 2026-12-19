# Wyrd In

One app for the five tools the studio jumps between: **Projects, Clients, Finance, Hiring and Sales**. It has one menu, one small design system, and two screens built only from that system.

**Live:** https://wyrd-in.vercel.app/

Plain HTML, CSS and JavaScript. No build step. To run it, open the folder with a local server (for example `python3 -m http.server 8000`, or Live Server in VS Code).

## The idea

Every open thing in every app has the ball with **us** or with **the client**. That one question runs through the whole product:

- Each open item carries exactly one tag: **Waiting on us** (orange, filled dot) or **Waiting on client** (blue, ring). The dot and ring mean it still reads without colour.
- A row's left edge uses the same colour, and a red date block means late.
- Home and the client page both start from this split.

## Navigation

- A left menu with Home and the five apps. Each app shows how many items are **waiting on us**.
- **Choose your apps** lets a person hide what they do not use. Hidden apps move under **More apps**, so nothing is lost. The menu opens by itself if you land on a hidden app.
- **The two-app view:** pick *Editor* (Projects and Clients), or open any page with `?as=editor`. Other views: `?as=finance`, `?as=recruiter`, `?as=sales`.
- On a phone the menu becomes a top bar and a bottom bar (Home, three apps, More).
- Home tells you when work that needs you sits in an app you have hidden.

## Design system

Open `design-system.html`. It has:

- **Tokens** for colour (light and dark), type, spacing and shape. All values are defined once in `css/tokens.css`.
- **Type:** Archivo, heavy and tightly spaced, with one gold italic serif accent (Instrument Serif) per screen. It follows Wyrd's own site.
- **8 components:** button, input, status tag, table row, card, tabs, empty state, alert. Each shows its states and when to use it.
- Text and tag colours were checked for contrast in both themes.

The screens call `js/ui.js`, which builds these components, so they cannot drift from the system.

## The two screens

**Home** answers "what needs my attention today?" across all five apps: a headline with the count, the calls coming up, two lists (**Waiting on us** and **Waiting on client**), and what is coming up by Monday.

**Before the client call** (`client.html?c=kes`) is one page per client:

- **The last thing the client said** is the first card on the page, so it is visible without scrolling on a laptop and on a phone. It shows whether we have replied.
- **Before you dial:** up to four alerts, such as an overdue invoice or a reply we owe.
- **Waiting on us / Waiting on client:** everything for this client from all five apps.
- **Tabs for Projects, Finance, Sales, Hiring and Messages**, including closed items.
- A **Switch client** menu. With no client in the address, it opens the client with the next call.

## Data

All sample data is in `js/data.js`, linked by client. "Today" is fixed at Friday 18 December 2026, with the Kestrel call at 11:00, so the demo looks the same every time. `js/model.js` turns the data into one common shape, so Home, the five app pages and the client page always show the same numbers.

## Decisions and trade-offs

- Hiring candidates who owe us a reply are tagged "Waiting on candidate" and are not counted as the client's, so they appear in Hiring and on the client page tabs but not in Home's client list.
- Late items come first, then items waiting on us, then the oldest date.
- Colour is never the only signal.

## What I would improve

- Real data and a way to reply from the client page.
- Search across all five apps.
- A "log this call" step after the call.

## How I used AI

I used Claude as a coding partner. I took inspiration from the Wyrd website and used Claude to design and style my site. Later, I also used Cursor to review the site and identify potential bugs before deploying.