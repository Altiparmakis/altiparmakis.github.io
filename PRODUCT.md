# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static site with no build step: `index.html`, `styles.css`, `app.js` (vanilla JS), `assets/`, and all content in one data file (`data.js`). Deployed as-is on GitHub Pages from the user-site repo `Altiparmakis/altiparmakis.github.io` (`main`, root), served at `https://altiparmakis.github.io`. Fonts must be free (self-hosted, Fontshare or Google Fonts). Decided by the owner in the brief.

## Users

- **Recruiters** screening a candidate, usually arriving from a CV, LinkedIn or a message, scanning fast.
- **ServiceNow partners and consultancies** sizing up a developer. Many know the ServiceNow record form by heart.
- **Other developers**, curious about the work and the code.

## Product Purpose

The personal portfolio of Konstantinos Altiparmakis, ServiceNow Developer. Success: within five seconds a visitor knows who he is and what he does, then contacts him (email) or opens his LinkedIn.

## Positioning

The page is a single record: his profile opened as a ServiceNow-style record form, with a record number, a state, read-only form fields, related lists and an activity stream. Platform people recognise the format in about two seconds; everyone else sees a sharp, unusual, well-made page. The format itself shows fluency in the platform he builds on, which a generic developer portfolio cannot claim.

## Operating Context

- Visitors who know the platform read its vocabulary without effort: record numbers (`KA0000001`, `EXP0003`, `PRJ0003`), state values (`Active`, `Closed Complete`), UI action buttons, locked read-only fields, related-list tabs with row counts, list views, record preview panels, the activity stream / journal, `sys_id`, the XML view, and `u_` field names.
- Visitors who don't know it still need to get name, role and contact instantly.
- Used on desktop and on phones (375px is a target width).

## Capabilities and Constraints

- Command palette opened from the search field (`Search ⌘K`) or a search icon on mobile; typing `projects`, `experience`, `contact`, `gym`, `music`, `linkedin`, `github` or `theme` jumps to a section or runs the action.
- Light and dark themes, following `prefers-color-scheme` by default, with a manual toggle.
- Project rows open a record preview side panel with screenshot, stack chips, and `Live` / `Code` links.
- Easter eggs for platform people: hovering a field shows a fake field name (`u_role`, `u_location`); right-clicking the record header offers Copy URL, Copy sys_id (a fixed 32-char hex string) and Show XML. The page must be fully usable without knowing any of them.
- **Inspired by, never a copy:** no ServiceNow logo or wordmark, none of their product names (Polaris, Next Experience, Now Platform) in the UI, and not their exact theme colours. The page must never be mistaken for an official ServiceNow page. Plain facts such as the job title and the certification name are fine.
- **Almost no prose:** labels, values, short lines. The longest sentence on the page is one line.
- All content lives in one data object so roles, projects and links can be edited without touching layout code.
- SEO and sharing basics: title `Konstantinos Altiparmakis · ServiceNow Developer`, meta description, Open Graph tags with a 1200×630 image of the record header, KA monogram favicon (SVG + PNG fallbacks).

## Brand Commitments

- Name: Konstantinos Altiparmakis. Handle in record metadata: `k.altiparmakis`. Record number: `KA0000001`. A "KA" monogram (SVG) that doubles as the favicon.
- Voice: dry, precise, quietly funny. Confident, never bragging. No buzzwords, no exclamation marks, no emojis. The deadpan record format is the joke (hobbies written as a list view with states like `In Progress` and `Always On`).
- Short description, verbatim: "Turning messy processes into apps people actually use."

## Evidence on Hand

- Profile facts: ServiceNow Developer at Empedus since Jun 2026; Thessaloniki, GR; ServiceNow Certified System Administrator (CSA), Dec 2026, verifiable on Credly; BSc Applied Informatics, University of Macedonia, 2024; stack JavaScript, Glide, Next.js, React, TypeScript, PostgreSQL.
- Experience: ServiceNow Developer, Empedus (Jun 2026 to now); IT Specialist, Greek Army (May 2025 to May 2026); Barista & Shift Supervisor, Today Group (Sep 2019 to Nov 2023).
- Projects with live URLs and public source repos: JobTrack (`JobFlow`), Lottery DApp (`my-Lottery-DApp`, needs MetaMask), Library Manager (`library-frontend`, `library-backend`).
- Off-duty: gym; games (PUBG, plus whatever's new); rock / metal.
- Assets: `assets/photo.*` (square, face-centred), `assets/photo-96.*`, screenshots `assets/jobtrack.*`, `assets/lottery-dapp.*`, `assets/library-manager.*` (WebP with PNG fallback).
- Public links: email, LinkedIn, GitHub, Credly (kept in `data.js`).
- **Absent, never fabricate:** clients (never mention any client of the employer), metrics or numbers, awards, testimonials, extra skills, dates beyond those listed.

## Product Principles

1. **Five-second identity.** Name, role, company and the Contact action are visible in the first viewport on every screen size.
2. **The format is the argument.** Record conventions carry the story; prose is cut to labels and one-liners.
3. **Recognisable, never counterfeit.** Borrow the grammar of a record form, not the brand.
4. **Easter eggs reward, never gate.** Everything hidden is optional; everything essential is obvious.
5. **Facts only.** If it isn't confirmed, it isn't on the page.

## Accessibility & Inclusion

Semantic HTML; related lists as real ARIA tabs; keyboard navigation for the command palette and the lists; visible focus states; WCAG AA contrast in both themes; all motion respects `prefers-reduced-motion`.
