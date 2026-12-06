# Emptycap clickable prototype — outcomes

## 1. Persian-first marketplace landing and navigation
- Provide a polished responsive Persian-first, right-to-left interface in the approved Workshop Atlas direction: warm paper tones, ink-like typography, measured rules and credible industrial-directory presentation.
- Explain Emptycap as a marketplace for matching spare production capacity with buyer demand; present contract manufacturing, overflow production, and small/startup orders as buyer scenarios.
- All factories, buyers, requests, quotes, ratings and messages shown are fictional sample data. Make clear that this is a concept prototype and no real transaction or message is created.

## 2. Browse and filter fictional factory profiles
- Browse a marketplace of fictional factories with capacity, minimum order, location, capabilities and verification status.
- Search and filter factories by industry, process, location and order size; show useful results and an empty state; open factory profile details.
- Show that contact details remain hidden until an order is confirmed; do not expose actual contact data.

## 3. Explore buyer requests and simulate RFQs
- Explore fictional buyer requests and submit a simulated request for quotation.
- Provide a usable in-browser request form with validation and a visible confirmation; no request is sent to a backend.
- Show appropriate requirements including industry, process, quantity, timing and location in sample request cards.

## 4. Preview quotes, messaging and order confirmation
- Preview a fictional factory quote and provide simulated in-platform messaging and order-confirmation flows.
- Allow sample-only interactions in-browser and label them as simulated; do not create backend messages, accounts, payments or orders.
- Do not reveal contact details; represent any future unlock as a prototype-only state, not actual contact information.

## 5. Runtime and delivery
- Serve the site from the initialized managed WebDev project, with an accurate `/manus-routes.json` route manifest before the development server starts.
- Keep the application entirely frontend-only with no backend, database, login, payment processing or external message transmission.
- Validate with diagnostics and HTTP requests; save the completed project as a checkpoint.


## 6. First-class buyer-side order cards
- Beside factory capacity cards, display buyer/project demand cards with an anonymized buyer type, product, requested quantity, target deadline, preferred region, and request status.
- Include a concrete sample order for a 250 ml PP container with a requested 12,000-unit run, delivery within 30 days, and a prototype/seal-check requirement.
- Let a factory open a buyer request and preview or submit a simulated quote; keep buyer contact identity private and use fictional data only.
