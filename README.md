# BIA Bengaluru – Kalkere Campus website

A 6-page static marketing site for Boston Institute of Analytics, Bengaluru – Kalkere Campus (School of Technology & AI). Plain HTML5/CSS3/vanilla JS — no framework, no build step. Built to the client's **v2 content brief** (kairostns.in), which supersedes the original 5-page brief.

## Run it

Open `index.html` directly in a browser (double-click, or drag into a browser window). No server required.

All JS is written as plain classic scripts (`<script src="...">`, not `type="module"`) specifically so this works on `file://` — Chrome and Safari block ES module loading entirely over `file://`. Scripts share state through global namespaces: `window.BIA_CONFIG` (from `config.js`) and `window.BIA_Programs` (from `programs.js`).

If you run it from a local server (e.g. `python3 -m http.server`), behaviour is identical. The only place this matters is `fetch()` of the JSON data files in `/data`; every page that reads JSON falls back to an inline copy of the same data baked into the matching JS file if the fetch fails. Keep the inline fallback and the JSON file in sync if you edit program or article data.

## Deploy

Upload the whole folder to any static host — no build step, no server-side code. The domain is **kairostns.in**; canonical/OG tags, `sitemap.xml` and `robots.txt` already point there.

## Structure

```
index.html        Home
programs.html      AI & Machine Learning / Data Science & Analytics / Cybersecurity
about.html         Our story, Director's Message, faculty, Articles corner
admissions.html    How to apply, batch/fee/eligibility, Terms, FAQ (8 Qs)
contact.html       Enquiry form, address, phone, Facebook, map
thank-you.html     Post-submit page — fires the Meta Pixel "Lead" event
privacy.html       Placeholder privacy policy

assets/css/  tokens.css (BIA brand colours/fonts) · base.css · components.css · pages.css
assets/js/   config.js (ALL swappable values) · main.js · quiz.js · form.js · programs.js · articles.js
assets/img/  logo.png / logo-white.png (real BIA logo, extracted from the client's brand guidelines PDF) + placeholder SVGs
data/        programs.json · articles.json
sitemap.xml, robots.txt
```

## What changed from the original (v1) brief

The client sent a v2 content checklist and brief amendments partway through that **override v1 where they conflict**:
- 5 content pages became Home / Programs / About / Admissions / Contact (Programmes → Programs, Resources removed as a page — it's now the "Articles corner" section on About), plus two utility pages: `/thank-you` and `/privacy`.
- Programs cut from 6 to 3: **AI & Machine Learning, Data Science & Analytics, Cybersecurity** — all 4-month, weekend-only.
- The quiz's third question changed from "hours per week" to "which area excites you most?" so it can recommend one of the 3 subject-based programs (the old questions distinguished programs by *depth*, not subject).
- Real brand inputs replaced placeholders: BIA's actual logo, brand colours, phone, Facebook, Meta Pixel ID, headline copy and claims (dual certification, guaranteed OJT, Career Enhancement Cell, weekend-only).
- The primary CTA is now "Book your slot", linking to the client's external GoHighLevel booking page — the on-site enquiry form is a secondary path that falls back to that same link if the CRM webhook isn't live yet.

## Everything that's a placeholder

Almost everything below lives in **`assets/js/config.js`** — start there.

| What | Where | Notes |
|---|---|---|
| Logo | `assets/img/logo.png` / `logo-white.png` | Real BIA logo, cropped from the client's "BIA Brand Guidelines (2024)" PDF (page 4) and converted to transparent PNG. Replace with a vector/SVG export if the client supplies one. |
| Brand colours | `assets/css/tokens.css` | Real BIA palette: Deep Purple `#1D1A55` (navy), Orange `#F89B2F` (accent/CTA), Vibrant Blue `#00AEEF` (`--accent-blue`), Vibrant Red `#ED1C24` (danger) — all from the brand guidelines PDF. No longer placeholders. |
| Brand typeface | `assets/css/tokens.css` → `--font-base` | BIA's typeface is Myriad Pro (brand) / DIN (system) — neither is a licensed web font. **Inter** is used as the closest open-source substitute. Swap the font stack if BIA licenses Myriad Pro/DIN for web use. |
| Phone / WhatsApp | `config.js` → `SITE.phone` / `SITE.whatsapp` | `+91 90350 77722` — confirmed by the client, used for both call and WhatsApp. |
| Email | `config.js` → `SITE.email` | Not supplied in the content checklist — still `info@example.com`. |
| Hours | `config.js` → `SITE.hours` | Not supplied — still shown with a "TO CONFIRM" flag. |
| Facebook | `config.js` → `SITE.social.facebook` | Confirmed: `facebook.com/bia.kalkerebengalurucampus`. No other social handles were supplied, so only Facebook is shown. |
| Booking URL | `config.js` → `SITE.bookingUrl` | `https://crm.gohighticket.io/book-your-slot` — the primary "Book your slot" CTA everywhere, and the fallback link shown if the on-site form fails. |
| CRM webhook | `config.js` → `CRM_WEBHOOK` | Empty by default — GoHighLevel endpoint pending. Leads log to the console; the form shows an error with the booking-link fallback instead of a false "success" (per brief). `submitLead()` in `assets/js/form.js` is the one place that posts, once the URL is supplied. |
| Meta Pixel ID | `config.js` → `ANALYTICS.metaPixelId` | Confirmed: `2734540143627520`. Fires `PageView` (all pages, via `main.js`), `ViewContent` (Programs page), `Contact` (phone/WhatsApp click), `Lead` (thank-you page, after a successful form submit). |
| GA4 ID | `config.js` → `ANALYTICS.ga4Id` | Left empty per brief. |
| Program details & fees | `data/programs.json` (+ inline copy in `assets/js/programs.js`) | Duration confirmed (4 months, weekend). Per-program fee marked TO CONFIRM; only the overall range (₹97,000–₹1,75,000) is confirmed, shown on Admissions. |
| Batch dates, payment options, eligibility | `admissions.html` | All marked TO CONFIRM — not supplied yet. |
| FAQ copy | `config.js` → `FAQS` | The 8 client-specified questions; answers filled in from confirmed facts where possible, TO CONFIRM otherwise (mode of delivery, batch schedule). |
| Faculty | `config.js` → `FACULTY_STATEMENT` | A single generic statement per client instruction — no names published. |
| BIA story | `config.js` → `BIA_STORY` | Written by us from the client-supplied source page (bostoninstituteofanalytics.org/.../kalkere/school-of-technology-ai/) and the brand guidelines "Who We Are" copy, plus confirmed local facts. |
| Director photo | `config.js` → `DIRECTOR_MESSAGE.photo` | The message text itself is final/verbatim per the brief — do not edit the copy, only the photo and byline if that changes. |
| Article list | `data/articles.json` (+ inline copies in `assets/js/articles.js`) | All placeholder entries. The client supplies the real list from bostoninstituteofanalytics.org/blogs/ — this site does not scrape. Now rendered as a section on About ("Articles corner"), not a standalone page. |
| Hero / campus photos | `assets/img/hero-placeholder.svg` | Still a placeholder — client's Facebook page was given as a content source, not scraped for images. |
| Privacy policy | `privacy.html` | Placeholder text — needs legal review before launch. Terms-of-use was declared "not needed" by the client; the OJT/certification terms instead live in `admissions.html#terms`. |
| "TO CONFIRM" dev flags | `config.js` → `SHOW_DEV_FLAGS` | Set to `false` once every flagged value above is confirmed, to hide the flags in production. |

## The quiz → form handoff

`assets/js/quiz.js` asks: who are you → where are you now → what do you want next → **which area excites you most** (this last question maps directly to one of the 3 programs). Answers are stored in `sessionStorage` (`biaQuizAnswers`). `assets/js/form.js` reads that on page load — on any page, not just the one the quiz ran on — and prefills the enquiry form's occupation and program fields plus a hidden `quiz_answers` field. No personal data is required to take the quiz — it degrades to a plain link to the Contact page with JS disabled (see the `<noscript>` block on `index.html`).

## Self-check performed

- Verified at 360px, 768px and 1280px viewport widths — layout reflows correctly.
- All 7 pages load with zero console errors (served over a local static server; `file://` should be spot-checked on a real machine before sign-off, since the test tooling here couldn't fully emulate that protocol).
- Quiz: chip selection → 3 questions (including the new interest question) → result card showing the correct one of 3 programs → "Get a free counselling call" scrolls to the enquiry form with the program prefilled.
- Enquiry form tested end-to-end: validation (empty/invalid name, mobile, email, missing consent), and submission with `CRM_WEBHOOK` empty — correctly shows an error with the "book your slot directly" fallback link (not a false success), per the v2 brief.
- The quiz → form handoff was verified across pages (quiz answers taken on Home correctly prefilled the Contact page form).
- FAQ accordion on Admissions tested — expands/collapses correctly.
- Articles corner (on About) search/filter/load-more tested against placeholder data.
- No console errors on any of the 7 pages.

## Not verified (flag for the next pass)

- Real CRM integration — `CRM_WEBHOOK` is unset, so the live POST path to GoHighLevel is untested against an actual endpoint.
- Lighthouse scores were not run in this environment.
- Screen-reader pass (NVDA/VoiceOver) was not performed — only keyboard-navigation and ARIA-attribute review.
- The logo was extracted from a PDF/social creative, not a native vector file — ask the client for an SVG/AI export for the sharpest possible rendering at large sizes.
