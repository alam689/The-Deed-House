# The Deed House — React app

The `deed-house-landing.html` one-pager rebuilt as a React (Vite) application, with
sign-in / sign-out, an English ⇄ বাংলা language switch, and a light / dark theme switch —
plus the chamber workspace behind the login: clients, file preparation, registration and
setup. The original HTML file is still in the repo for reference; nothing imports it.

```bash
npm install
npm run dev      # http://localhost:8791
npm run build    # dist/
npm run preview
```

## What is where

```
index.html                  shell + a tiny inline script that applies the stored
                            theme/language before first paint (no flash of wrong theme)
src/main.jsx                providers: Theme → Language → Auth → Data, inside BrowserRouter
src/App.jsx                 header, routes, footer
src/context/
  ThemeContext.jsx          light | dark | system, persisted to localStorage
  LanguageContext.jsx       en | bn, persisted; sets <html lang>
  AuthContext.jsx           demo directory, sign-in / sign-out, session persistence
  DataContext.jsx           the chamber register — clients, files, settings + CRUD
src/data/seed.js            the demo chamber: mouzas, §125 slabs, deed types, files
src/i18n/translations.js    every string on the marketing site, in both languages
src/i18n/app.js             every string in the workspace, in both languages
src/lib/
  format.js                 Bangladeshi digit grouping (8,51,055) + Bengali numerals
  calc.js                   the registration arithmetic and the stage-ageing rules
  docs.js                   the paper checklist a deed type implies, per side
src/components/             Header, Footer, ThemeToggle, LanguageToggle, AccountMenu,
                            CostSheet, ParcelCanvas, Reveal, ProtectedRoute
src/components/app/         AppLayout (sidebar), Field, Modal, FileSheet
src/pages/                  Landing, Login
src/pages/app/              Overview, Clients, FilePrep, Registration, Setup
src/styles/globals.css      the original design tokens and layout, plus auth
src/styles/app.css          the workspace: sidebar, tables, forms, board, print
```

## Routes

| Route               | Access        | Notes                                                        |
| ------------------- | ------------- | ------------------------------------------------------------ |
| `/`                 | public        | the landing page, with the live cost sheet in the hero        |
| `/login`            | public        | signed-in visitors are redirected away                        |
| `/app`              | **protected** | overview: stats, pipeline board, ageing alerts                |
| `/app/clients`      | **protected** | client register, with each client's files                     |
| `/app/files`        | **protected** | file preparation: land, papers, cost sheet                    |
| `/app/registration` | **protected** | pay-orders, execution, নামজারি, খাজনা, নকল                    |
| `/app/setup`        | **protected** | mouza rates, §125 slabs, statutory %, chamber charges         |

Signed-out visitors are sent to `/login` and returned to wherever they were headed.
`/dashboard` redirects to `/app`.

Deep links to `/login` and `/dashboard` need an SPA fallback (rewrite all paths to
`index.html`) when this is deployed to static hosting. `vite dev` and `vite preview`
already do it.

## The chamber workspace

Four modules behind the login, all driven by one record — the **file**.

**Clients** — the register of everyone the chamber works for: name, phone, NID, TIN,
role (ক্রেতা / দাতা / both). Expanding a row shows their files and each file's stage
and sheet total. Removing a client removes their files with them.

**File preparation** — where a file is built before anyone goes to the sub-registrar.
Land details (mouza, thana, class, khatian, dag, area), deed type, and the paper
checklist, which builds itself from the deed type and is tracked per side — the
ক্রেতা's NID is a separate row from the দাতা's. The cost sheet underneath prices
itself from Setup, and `Send to registration` stays disabled until every paper is in.

**Registration** — everything from the sub-registrar's door onward: the pay-order
register by bank and branch, which totals what has been issued against what the
government is owed; execution (office, date, deed no); নামজারি (lodged, case no, new
khatian, completed); and the অবিকল নকল (collected, handed over). One button moves the
file to the next stage and re-stamps the ageing clock.

**Setup** — one table, every row a cost line, distinguished by cost type: mouza rates
(৳ per অযুতাংশ), §125 source-tax slabs (৳ per শতাংশ, by thana and land class), the
statutory percentages, and the chamber's own charges (৳ per file). Filter chips narrow it
to Land value / Government / Chamber, search finds a mouza or thana, and `Add a rate`
opens one form that adapts to the type you pick. Statutory lines are editable but cannot
be removed — they are marked `§`. Change any figure and every file re-prices immediately.

Chamber charges are the chamber's **own list**, not three fixed slots: add
`সার্ভেয়ার ফি ৳2,000` and it appears as its own line on every file's sheet, which is the
whole point the landing page makes about the lump-sum "package" line.

Alongside those, the **Overview** shows a pipeline board and an ageing list — a file is
flagged when it has sat in a stage longer than that stage should take (`STAGE_SLA` in
[src/lib/calc.js](src/lib/calc.js)) or is still missing papers. `Print quotation` on a
file prints the sheet alone, on chamber letterhead, through a print stylesheet.

**Roles.** The demo owner account can change Setup; the assistant account sees the same
rates read-only. Everything else is shared.

**Storage.** Clients, files and settings live in `localStorage` under `dh.data`, so edits
survive a reload. `Reset demo data` in the sidebar (or Setup) puts the seed back.


## Sign-in

There is **no server in this build**. `signIn()` checks a demo directory in the browser
and stores the account (never the password) in `localStorage` when "keep me signed in"
is ticked, or `sessionStorage` when it is not. A sign-out in one tab signs the chamber
out in every other tab through the `storage` event.

| Account                            | Password   |
| ---------------------------------- | ---------- |
| `demo@thedeedhouse.com.bd`         | `deed1234` |
| `assistant@thedeedhouse.com.bd`    | `deed1234` |

To wire it to a real backend, replace the body of `signIn` in
[src/context/AuthContext.jsx](src/context/AuthContext.jsx) with the API call and keep the
`{ ok, user } | { ok: false, error }` shape — every other file stays as it is. Passwords
must be checked on the server; the in-browser check here exists only so the demo runs
without one.

## Language

`translations.js` holds two complete copies of the site's copy. In `en` the Bangla terms
of art are kept inline (উৎসে কর, অবিকল নকল) exactly as the original page had them; in `bn`
the whole page — headings, body, footer, forms, dashboard — reads in Bangla, the font
stack switches via `html[lang="bn"]`, and numbers switch to Bengali numerals. The first
visit follows `navigator.language`, and the choice is remembered after that.

The cost sheet keeps its own `123 / ১২৩` toggle, defaulting to whichever the page
language implies, so a Bangla page can still print Latin numerals for a client who
prefers them.

## Theme

Three states: `system` (default — follows `prefers-color-scheme` and re-renders the
parcel-map canvas when the OS flips), and `light` / `dark` once the visitor picks a side.
The choice is written to `localStorage` and applied by the inline script in `index.html`
before React mounts.

## The cost sheet

Same arithmetic as the original page, now in [src/lib/calc.js](src/lib/calc.js) and shared
by the landing sheet, every file, and the reports on the overview:

- 1 শতাংশ = 100 অযুতাংশ; land value = অযুতাংশ × mouza rate
- উৎসে কর = শতাংশ × the per-শতাংশ slab rate (§125)
- স্থানীয় সরকার কর 2% · স্ট্যাম্প ডিউটি 1.5% · রেজিস্ট্রেশন ফি 1% of land value
- chamber charges: নকল ৳3,000 · office ৳5,000 · package ৳25,000

On the landing page those percentages and charges are the defaults in `calc.js`; inside the
workspace every one of them comes from **Setup**, per chamber. Rates are illustrative, as
the footer says — confirm them against your sub-registrar before quoting.
