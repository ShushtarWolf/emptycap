# Marketplace prototype implementation plan

## Product and constraints

Extend the existing Persian-first Joorchin prototype into a clickable wholesale marketplace for Iranian businesses. The first-use examples are sealed, traceable medical consumables; the taxonomy and reusable forms must leave room for later industrial categories such as polymer packaging. All data and actions remain in the browser only. No backend, database, real authentication, server upload, payment, external messaging, or persistence is to be added. Do not describe client-side-only states as secure, private, legally binding, or real transactions.

## Design

Reuse the currently approved Surgical blue palette, the existing RTL editorial layout, Vazirmatn type, and existing photographic assets. Keep the marketplace visually independent from Abadis Med. Make the brand switchable between جورچین and میان‌بر in the prototype without changing the default brand or repository identity.

- **Design movement:** Architectural editorial commerce, with clear procurement states rather than a generic consumer storefront.
- **Core principles:** scannable wholesale facts; privacy boundaries stated honestly; direct paths for ready stock and production capacity; each status expressed with text as well as color.
- **Color philosophy:** reuse the approved neutral blue and teal system so it works for medical and non-medical categories.
- **Layout paradigm:** responsive, RTL sections with two parallel supply paths and a single split-supply order tracker.
- **Signature elements:** split-lane supply cards; a parent request with separate child fulfillment rows; a small “sample only” marker on demo data.
- **Interaction philosophy:** primary task first; forms preview before simulated submission; never claim server-side privacy or storage.
- **Animation:** retain restrained existing transitions; respect reduced-motion settings.
- **Typography:** existing Vazirmatn with Latin model codes/IDs kept left-to-right where needed.
- **Brand essence:** a clear route from available goods or open factory capacity to a traceable wholesale supply plan; practical, careful, connected.
- **Brand voice:** concise, procurement-oriented labels. Example: “کاالی آماده پیدا کنید یا سفارش ساخت بدهید”; “مقدار، موعد و وضعیت هر بخش را جداگانه پیگیری کنید.”
- **Wordmark:** reuse the existing logo; brand selector changes text only.
- **Signature color:** the currently approved Surgical blue/teal palette.

## Information architecture and project structure

- `index.html`: responsive homepage and page sections for ready inventory, production capacity, combined-order tracking, guidance, about, and support; keep the existing modal and dashboard shell.
- `app.js`: existing demo marketplace, search, factory profiles, login, and generic request/quote flows.
- `trade-flows.js`: isolated in-memory demo data and interactions for stock listings, sealed bids, production capacity windows, RFQs, quote comparison, split fulfillment, organization onboarding, document-review return, delivery receipt, and mismatch reporting.
- `dashboard.js`: existing role-based demo dashboards, extended with clearly labeled review/resubmit actions.
- `styles.css`: component styles and mobile breakpoints for the new marketplace flows, using the approved palette.
- `TODO.md`: acceptance outcomes copied from the brief and updated as implemented.

## Key clickable paths

1. From the homepage, find the CH30 suction tube; buy 10,000 units from the sample ready-stock listing at its illustrative fixed price; send a factory inquiry for the remaining 20,000; show one parent request and distinct child references, amounts, dates, statuses, and next actions.
2. Open a sealed auction listing; submit a private bid and show only that buyer's proposal; seller listing form sets a confidential reserve floor, auction deadline, fixed shipping/settlement conditions, authority evidence, and review state. Include clear outcome examples (winner, no winner/floor unmet, tie resolved by earliest bid, winner withdrawal) as simulated UI only.
3. Open or publish a capacity window with product/specification, amount, minimum order, start/end and delivery dates, materials responsibility, packaging, QC, brand choices, and last-confirmed date; submit a manufacturing inquiry with quantity, specification, date, destination, sample, files and brand path; compare sample factory offers and simulate timed reservation, alternate date, production-to-acceptance states.
4. Support organization profile/onboarding fields and role choice without creating a real account; make public vs restricted documents explicit but do not pretend frontend-only privacy is enforceable.
5. Provide a useful help/about/support view using the supplied backstory, guide paths for buyer/seller/factory, and local preview of mismatch/report actions.

## Validation and delivery

Use existing JavaScript and Vite checks, the Pages-base production build, `git diff --check`, static route/HTML checks, and HTTP requests. Keep `dist` generated only by build. Commit only source, plan and TODO. Push to `origin/main` after checks and verify the Pages workflow plus served assets. No browser screenshot or Playwright inspection unless the user specifically asks or a defect needs debugging.
