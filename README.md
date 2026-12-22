# My Think Tank · Meeting Room

An AI board of advisors for SMEs, run as a real meeting inside a low-poly 3D office on a floating island.

## What it does
- **Meeting types** (New Deal, Cashflow Crisis, Hiring, Sales, Marketing, Investment, Customer Crisis, Yearly Strategy, Tech, General), each with a list of required documents. Upload PDF, Word, Excel, CSV or paste text; every member reads them first.
- **15 portfolio members** (Chairman, CFO, Sales, Marketing, COO, HR, Legal, Risk, Shariah, Tech, Customer Experience, Data, Investor, Procurement, Veteran SME Owner), or **"Each AI = one member"** mode (default: Claude Fable, Opus, Sonnet, Haiku).
- **Management tools by portfolio.** In Round 1 each member picks one tool from their toolkit and applies it to the real situation. The result is drawn in the minutes: SWOT, Fishbone, 5 Whys, Risk Matrix, Pareto, Decision Matrix, Break-even, Cost-Benefit, Payback & ROI, RACI, PESTLE, Porter's 5 Forces, Pre-mortem, Eisenhower, Customer Journey, OKR, Action Timeline, Maslahah vs Mafsadah.
- **Meeting flow:** opening and motion → Round 1 (views + tools) → your input → Round 2 (debate + vote) → Chairman summary with decision, actions, risks and data to confirm.
- **Living office:** waiting room, boss room, toilets, pantry, 4-desk pods with staff, warehouse, parking. Members have personalities and walk around (coffee, toilet, calls, checking stock) and rush back when it is their turn.
- **Meeting language:** Simple English for all meetings.

## Install as an app (PWA)
Open the GitHub Pages link, then:
- **iPhone / iPad (Safari):** Share → Add to Home Screen
- **Android (Chrome):** ⋮ menu → Install app
- **Computer (Chrome / Edge):** install icon in the address bar, or the **Install app** button in the header

The installed app opens in its own window and still works offline in demo mode.

## Calendar, brief and backup

- **Meeting brief**: after each meeting the Chairman writes a short report (100 words max) at the top of the minutes. Use **Copy** to paste it into WhatsApp or email.
- **Calendar**: the header **Calendar** button shows a full-year view with Malaysian public holidays (Selangor or Kuala Lumpur), rest days, meetings and action dates. Actions from each meeting are placed on working days and hours only. Export them to Google Calendar or Outlook as an `.ics` file.
- **Working calendar** (Settings): set your working days, hours, lunch break, Friday prayer break, which public holidays you observe, and company holidays.
- **Backup & restore** (Settings): download one JSON file with your settings and history, then restore it on another device. API keys are left out unless you tick the box.

Holiday dates follow the Prime Minister's Department list for 2027. Islamic holidays marked * may change after the official sighting.

## AI keys
Without keys the app runs in demo mode. Add API keys in **Settings**. They stay in your browser and are forgotten when the app closes, unless you tick **Remember keys on this device**. Free tiers: Gemini, Groq, OpenRouter.

## Privacy
API keys, company context, documents and meeting history stay in the user's browser. Nothing is stored in this repo.

## Security notes
- All code is served from this repo. A Content Security Policy blocks inline scripts and limits connections to the listed AI providers. A new provider must be added to `connect-src` in `index.html`.
- Libraries in `lib/` are pinned in `package.json`. To update: change the version, run `npm install --ignore-scripts && npm run vendor`, test, then bump `VERSION` in `sw.js`.

## Turn on GitHub Pages
Settings > Pages > Source: Deploy from a branch > Branch: main / (root) > Save.
