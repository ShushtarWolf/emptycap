# Joorchin / Mianbar marketplace prototype — outcomes

## 1. Responsive Persian marketplace home and navigation
- The site is a Persian-first, right-to-left, clickable prototype for an Iranian wholesale marketplace. It has responsive desktop and mobile layouts and uses the approved Surgical blue palette.
- The brand can be switched in the prototype between «جورچین» and «میان‌بر»; the marketplace identity remains separate from Abadis Med.
- The home page presents the headline «کالای آماده پیدا کنید یا سفارش ساخت بدهید», the two primary actions «مشاهده موجودی آماده» and «یافتن ظرفیت تولید», a search example «ساکشن‌تیوب CH30», two result groups with counts, and a separate action to submit a purchase need when no suitable result exists.
- It includes ready inventory, production capacity, help/guide, about, support, terms/privacy links, organization access, and a «ثبت عرضه» path with choices for ready stock vs available production capacity.
- Sample data and demo interactions are visibly labeled as illustrative and are not real offers or transactions.

## 2. Ready-stock listings, details, fixed-price purchase, and confidential auction
- A sample listing includes «ساکشن‌تیوب CH30، طول ۲ متر | ۱۰٬۰۰۰ عدد | تهران | تحویل این هفته» with product/model, quantity/unit, minimum order, warehouse location, delivery date, sale method, seller verification state, shipping/payment conditions, and accessible detail view.
- The listing view supports separate filters for industry and product group, model, province, available quantity, sale method, and remaining shelf life where applicable. The form architecture remains usable beyond medical consumables (including polymer packaging).
- Ready-stock details show packaging images, technical facts, batch/expiry when applicable, seller verification, shipping and settlement terms, partial purchase, and role-labeled document access; document access is only a visual demo and is not secure in a frontend-only site.
- Fixed-price flow distinguishes unit price from order total and previews seller invoice/direct payment, shipping and delivery, receipt/dispatch evidence, confirmation or mismatch, and any service-fee line as illustrative; no payment is processed.
- Confidential auction flow lets a sample seller specify reserve floor, deadline, fixed shipping and settlement conditions and preview its listing before review. The buyer sees only their own submitted offer in the UI; no bid is actually private because all demo data is client-side/public.
- Auction outcome examples include winner, no winner/reserve not met, tie resolved by earliest submission, and winning-buyer withdrawal; all are visual simulations.

## 3. Production-capacity directory, manufacturing inquiry, quotes, and reservation
- Capacity is attached to a product, quantity and availability window. A sample card shows «ساکشن‌تیوب CH30، طول ۲ متر | ظرفیت ۲۰٬۰۰۰ عدد | حداقل سفارش ۱۰٬۰۰۰ عدد | نیمه دوم دی | بسته‌بندی تکی» and «استعلام ساخت».
- Factory capacity registration includes product/specification, quantity, minimum order, production start/end, delivery date, materials responsibility, packaging, quality controls, acceptable brand paths, and last-confirmed date.
- Buyer inquiry includes quantity, specification, delivery deadline, destination, attachment choice, sample need, and «با برند کارخانه» or «با برند سفارش‌دهنده». A private-label selection exposes a sample document-review and label-responsibility path.
- Factory proposals show unit and total price, validity, sample cost/deadline, payment conditions, delivery time, packaging and quality scope; quotes can be compared in a table.
- Accept/reserve flow previews specification/sample confirmation, a contract/payment-agreement note, an expiring temporary reservation, a confirmed reservation that reduces free capacity, and an alternate-date request when a time window conflicts.
- Order statuses cover production, ready to ship, delivered, accepted, and mismatch; every sample status shows date, next responsible actor, and related evidence.

## 4. Combined CH30 procurement and order tracking
- From the home page a buyer can supply 10,000 of a 30,000-unit CH30 need from ready inventory and submit a factory inquiry for the remaining 20,000, after reviewing the prefilled product, quantity, specification, destination and date.
- The buyer view shows one parent request and two child tracking references; supplied quantity, remaining quantity, provider, amount, delivery date and status are shown separately. Receipts, payment amounts and next actions are not conflated.
- The sample UI includes cases for full/partial fulfillment, no factory response, expired offer, sample requiring correction and ready-for-delivery order.

## 5. Organization access, trust review, and issue handling
- A visitor can see public listing information. The prototype organization-onboarding form previews organization name, national ID, contact person, phone, role, authorization evidence and buyer/seller/factory role selection; one organization can select more than one role.
- The listing owner and authorized signatory are identified in the sample seller flow. Public information is distinguished from restricted documents, with a warning that client-side demo restrictions do not enforce security.
- Market admin sees sample organization and listing-review queues, can return a document with a written reason, and shows the «اصلاح و ارسال مجدد» action. Member companies cannot inspect competitors’ bids, confidential reserve values or private documents in the UI.
- The delivery path previews seller-issued invoice, direct-to-seller payment (no payment processing), receipt upload, dispatch record, delivery confirmation, or mismatch report with reason and image selection. Issue handling stays simulated in the browser.

## 6. Help, about, support, and responsibility boundaries
- Help explains buyer, seller and factory steps; organization verification; direct settlement; and how to report a mismatch.
- About text describes the marketplace idea from Alireza Hasannejad's experience in Iranian medical-device manufacturing: finding another company's idle stock or an available factory line instead of buying new machinery.
- Terms/privacy and support interfaces state prototype limitations, information boundaries, and the next action for failed documents, missing results and expired offers.
- All sample data, login roles and user-entered preview values remain frontend-only and are not sent, persisted, or represented as legal, payment, privacy, quality or manufacturing guarantees.

## 7. Validation and delivery
- Keep Vite static output and GitHub Pages deployment; do not add a backend, database, real login, external messaging, file upload service, payment gateway, or data persistence.
- Pass JavaScript syntax checks, production build using the GitHub Pages base path, and `git diff --check`; verify current deployment status and live asset URLs after push.
