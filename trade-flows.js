const $ = (selector, root = document) => root.querySelector(selector);
const modalBackdrop = $('#modalBackdrop');
const modalContent = $('#modalContent');
const toastBox = $('#toast');
const ASSET_BASE = import.meta.env.BASE_URL;

const stockListings = [
  {
    id: 'ch30-fixed', industry: 'medical', category: 'medical-consumable', industryLabel: 'تجهیزات پزشکی', categoryLabel: 'مصرفی پزشکی',
    product: 'ساکشن‌تیوب CH30', model: 'CH30', spec: 'طول ۲ متر · بسته‌بندی پلمب', quantity: 10000, unit: 'عدد', minimum: 1000,
    city: 'تهران', province: 'tehran', shelfLifeMonths: 25, due: 'تحویل این هفته', method: 'fixed', unitPrice: 3800, batch: 'CH30-T-1405-04', expiry: '۱۴۰۷/۱۰',
    seller: 'شرکت پخش نمونهٔ سلامت', sellerStatus: 'فروشندهٔ نمونه · احراز نشده', image: 'packaging.webp',
    packaging: 'کارتن پلمب، ۵۰ عدد در هر بستهٔ داخلی', docs: 'فهرست سری ساخت و برگهٔ مشخصات نمایشی؛ مدرک واقعی در نمونه وجود ندارد.',
    shipping: 'حمل از انبار با هماهنگی خریدار و فروشنده', settlement: 'فاکتور فروشنده؛ پرداخت مستقیم به فروشنده در محصول واقعی',
  },
  {
    id: 'ch30-sealed', industry: 'medical', category: 'medical-consumable', industryLabel: 'تجهیزات پزشکی', categoryLabel: 'مصرفی پزشکی',
    product: 'ساکشن‌تیوب CH30', model: 'CH30', spec: 'طول ۲ متر · کارتن پلمب · سری ساخت نمونه', quantity: 5000, unit: 'عدد', minimum: 1000,
    city: 'البرز', province: 'alborz', shelfLifeMonths: 24, due: 'پایان مهلت: ۱۸ دی', method: 'auction', unitPrice: 0, reserveFloor: 3500, batch: 'CH30-A-1405-03', expiry: '۱۴۰۷/۰۹',
    seller: 'عرضه‌کنندهٔ فرضی پزشکی', sellerStatus: 'فروشندهٔ نمونه · احراز نشده', image: 'plastic.webp',
    packaging: 'کارتن پلمب؛ وضعیت و سلامت بسته باید پیش از معامله تأیید شود.', docs: 'مدارک ساختگی برای نشان‌دادن سطح دسترسی سند.',
    shipping: 'شرط حمل ثابت در پیشنهاد فروشنده: هماهنگی باربری با خریدار', settlement: 'تسویهٔ مستقیم با فروشنده پس از توافق',
  },
  {
    id: 'polymer-pack', industry: 'polymer', category: 'polymer-packaging', industryLabel: 'بسته‌بندی پلیمری', categoryLabel: 'ظرف و بسته‌بندی',
    product: 'ظرف پلی‌پروپیلن دردار ۲۵۰ میلی‌لیتری', model: 'PP-250', spec: 'ظرف نمونهٔ خالی · بدون ادعای مصرف پزشکی', quantity: 4200, unit: 'عدد', minimum: 500,
    city: 'قزوین', province: 'qazvin', shelfLifeMonths: null, due: 'قابل تحویل پس از بازبینی', method: 'fixed', unitPrice: 2100, batch: 'PP-250-1405-02', expiry: '—',
    seller: 'تأمین‌کنندهٔ فرضی پلیمری', sellerStatus: 'فروشندهٔ نمونه · احراز نشده', image: 'plastic.webp',
    packaging: 'کارتن معمولی؛ وضعیت بسته‌بندی نیازمند بررسی است.', docs: 'مدرک واقعی در این آگهی نمونه ارائه نشده است.',
    shipping: 'هزینه و مسئولیت حمل در پیش‌فاکتور فروشنده درج شود', settlement: 'فاکتور فروشنده؛ بدون پردازش پرداخت در این نسخه',
  },
];

const capacityWindows = [
  {
    id: 'window-ch30', industry: 'medical', category: 'medical-consumable', industryLabel: 'تجهیزات پزشکی', categoryLabel: 'مصرفی پزشکی',
    product: 'ساکشن‌تیوب CH30', model: 'CH30', spec: 'طول ۲ متر · بسته‌بندی تکی', capacity: 20000, unit: 'عدد', minimum: 10000,
    city: 'تهران', province: 'tehran', window: 'نیمهٔ دوم دی', start: '۱۴۰۵/۱۰/۱۵', end: '۱۴۰۵/۱۰/۳۰', delivery: 'اوایل بهمن ۱۴۰۵',
    material: 'تأمین مواد اولیه با خریدار؛ باید در پیشنهاد نهایی تأیید شود', packaging: 'بسته‌بندی تکی', qc: 'معیارهای آزمون و پذیرش باید پیش از قرارداد توافق شوند',
    brands: ['با برند کارخانه', 'با برند سفارش‌دهنده'], lastConfirmed: '۱۴۰۵/۰۹/۲۵', factory: 'کارخانهٔ نمونهٔ تولید پزشکی', image: 'equipment.webp',
  },
  {
    id: 'window-pack', industry: 'medical', category: 'medical-packaging', industryLabel: 'تجهیزات پزشکی', categoryLabel: 'بسته‌بندی پزشکی',
    product: 'کارتن حمل کیت تشخیصی', model: 'BOX-DX', spec: 'مقوای چندلایه · چاپ تک‌رنگ', capacity: 18000, unit: 'عدد', minimum: 3000,
    city: 'تهران', province: 'tehran', window: 'هفتهٔ اول بهمن', start: '۱۴۰۵/۱۱/۰۱', end: '۱۴۰۵/۱۱/۰۸', delivery: 'تا ۲۰ بهمن ۱۴۰۵',
    material: 'مقوا با مشخصات مورد تأیید خریدار', packaging: 'بسته‌بندی پالت‌شده', qc: 'نمونهٔ ابعادی و آزمون استحکام پیش از تولید',
    brands: ['با برند کارخانه', 'با برند سفارش‌دهنده'], lastConfirmed: '۱۴۰۵/۰۹/۲۲', factory: 'واحد نمونهٔ چاپ و بسته‌بندی', image: 'packaging.webp',
  },
  {
    id: 'window-polymer', industry: 'polymer', category: 'polymer-packaging', industryLabel: 'بسته‌بندی پلیمری', categoryLabel: 'ظرف و بسته‌بندی',
    product: 'ظرف PP دردار ۲۵۰ میلی‌لیتری', model: 'PP-250', spec: 'تزریق پلاستیک · مشخصات گرید باید نهایی شود', capacity: 12000, unit: 'عدد', minimum: 5000,
    city: 'قزوین', province: 'qazvin', window: 'نیمهٔ دوم بهمن', start: '۱۴۰۵/۱۱/۱۵', end: '۱۴۰۵/۱۱/۲۸', delivery: 'تا ۱۰ اسفند ۱۴۰۵',
    material: 'مسئولیت مواد و گرید در استعلام تعیین شود', packaging: 'کارتن یا بسته‌بندی مورد توافق', qc: 'نمونهٔ اولیه و ابعاد پیش از تولید تأیید شود',
    brands: ['با برند کارخانه', 'با برند سفارش‌دهنده'], lastConfirmed: '۱۴۰۵/۰۹/۲۴', factory: 'واحد نمونهٔ تزریق پلیمری', image: 'plastic.webp',
  },
];

const scenario = {
  total: 30000,
  readyQuantity: 0,
  readyStatus: 'در انتظار خرید موجودی آماده',
  readyDue: 'این هفته · نمونه',
  readyRef: 'STK-CH30-10000',
  factoryQuantity: 0,
  factoryStatus: 'هنوز استعالم ساخت ارسال نشده',
  factoryDue: 'پس از دریافت پیشنهاد',
  factoryRef: 'RFQ-CH30-REMAIN',
  factoryName: 'در انتظار انتخاب کارخانه',
  unitPrice: 3800,
  myBid: '',
  selectedOffer: '',
  reservation: null,
  events: [],
};

const quotes = [
  { id: 'q-1', factory: 'کارخانهٔ فرضی سپهر', unitPrice: 3150, lead: '۲۸ روز کاری', sample: 'نمونه در ۸ روز · ۱٬۸۰۰٬۰۰۰ تومان', valid: 'تا ۱۸ دی', pay: '۳۰٪ پیش‌پرداخت · طبق توافق', qc: 'طرح کنترل کیفیت نیازمند توافق' },
  { id: 'q-2', factory: 'تولیدکنندهٔ نمونهٔ البرز', unitPrice: 3380, lead: '۲۲ روز کاری', sample: 'نمونه در ۶ روز · ۲٬۲۰۰٬۰۰۰ تومان', valid: 'تا ۲۰ دی', pay: 'قابل توافق بین طرفین', qc: 'ارائهٔ نمونه پیش از تولید' },
  { id: 'q-3', factory: 'کارخانهٔ فرضی آریا', unitPrice: 2990, lead: '۳۵ روز کاری', sample: 'هزینهٔ نمونه نیازمند مذاکره', valid: 'تا ۱۶ دی', pay: 'پیشنهاد مرحله‌ای', qc: 'جزئیات آزمون در قرارداد مشخص شود' },
];

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function faNumber(value) {
  return String(value).replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]);
}
function parseLocalizedInteger(value) {
  const normalized = String(value).replace(/[۰-۹٠-٩]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
  return Number(normalized.replace(/[^0-9]/g, '')) || 0;
}
function formatMoney(value) {
  return `${faNumber(new Intl.NumberFormat('en-US').format(Number(value || 0)))} تومان`;
}
function showToast(message) {
  if (!toastBox) return;
  toastBox.textContent = message;
  toastBox.classList.remove('hidden');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastBox.classList.add('hidden'), 3600);
}
function openModal(content) {
  modalContent.innerHTML = content;
  modalBackdrop.classList.remove('hidden');
  modalBackdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const first = modalBackdrop.querySelector('input,select,textarea,button');
  first?.focus();
}
function closeModal() {
  modalBackdrop.classList.add('hidden');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
function sampleWarning(extra = 'این نسخه فقط در مرورگر پیش‌نمایش می‌دهد؛ داده‌ای ارسال یا ذخیره نمی‌شود.') {
  return `<div class="demo-boundary"><b>پیش‌نمایش تعاملی · دادهٔ ساختگی</b><span>${esc(extra)}</span></div>`;
}

function matchesItem(item, query, industry, category, model = 'all') {
  const normalized = query.trim().toLocaleLowerCase('fa');
  const haystack = `${item.product} ${item.model} ${item.spec} ${item.industryLabel} ${item.categoryLabel} ${item.factory || ''} ${item.seller || ''}`.toLocaleLowerCase('fa');
  return (!normalized || haystack.includes(normalized))
    && (industry === 'all' || item.industry === industry)
    && (category === 'all' || item.category === category)
    && (model === 'all' || item.model === model);
}
function stockCard(item) {
  const priceBlock = item.method === 'fixed'
    ? `<div class="trade-price"><small>قیمت قطعی نمونه · هر ${esc(item.unit)}</small><b>${formatMoney(item.unitPrice)}</b></div>`
    : `<div class="trade-price"><small>حراج محرمانه · مهلت پیشنهاد</small><b>${esc(item.due)}</b></div>`;
  const action = item.method === 'fixed'
    ? `<button class="button button-dark" type="button" data-stock-buy="${esc(item.id)}">خرید با قیمت قطعی</button>`
    : `<button class="button button-dark" type="button" data-auction-bid="${esc(item.id)}">ثبت پیشنهاد محرمانه</button>`;
  return `<article class="trade-card stock-listing-card">
    <div class="trade-card-image"><img src="${ASSET_BASE}images/${esc(item.image)}" alt="تصویر نمونه از بسته‌بندی یا محیط تولید؛ نه تصویر دقیق کالا" loading="lazy"><span class="trade-sample-tag">نمونه</span><span class="trade-method-tag ${item.method === 'auction' ? 'auction' : ''}">${item.method === 'fixed' ? 'قیمت قطعی' : 'حراج محرمانه'}</span></div>
    <div class="trade-card-body"><div class="trade-taxonomy"><span>${esc(item.industryLabel)}</span><i>/</i><span>${esc(item.categoryLabel)}</span></div><h3>${esc(item.product)} <bdi>${esc(item.model)}</bdi></h3><p>${esc(item.spec)}</p>
      <div class="trade-facts"><span><small>موجودی اعلام‌شده</small><b>${faNumber(item.quantity)} ${esc(item.unit)}</b></span><span><small>حداقل خرید</small><b>${faNumber(item.minimum)} ${esc(item.unit)}</b></span><span><small>محل انبار</small><b>${esc(item.city)}</b></span><span><small>موعد</small><b>${esc(item.due)}</b></span><span><small>سری ساخت / انقضا</small><b>${esc(item.batch)} · ${esc(item.expiry)}</b></span></div>
      ${priceBlock}<div class="trade-card-foot"><span>${esc(item.sellerStatus)}</span><button type="button" class="text-link-button" data-stock-open="${esc(item.id)}">جزئیات <span aria-hidden="true">←</span></button></div>
      <div class="trade-card-action">${action}</div></div></article>`;
}
function activeReservation() {
  const reservation = scenario.reservation;
  if (reservation?.status === 'temporary' && reservation.expiresAt <= Date.now()) {
    scenario.reservation = null;
    scenario.factoryStatus = 'رزرو موقت منقضی شد · نمونه';
    scenario.events.push({ date: 'هم‌اکنون · نمونه', label: 'رزرو موقت ظرفیت منقضی شد؛ ظرفیت نمایشی آزاد شد', actor: 'سامانهٔ نمایشی', next: 'ارسال درخواست تازه یا انتخاب بازهٔ دیگر' });
    return null;
  }
  return reservation;
}
function availableCapacity(item) {
  const reservation = activeReservation();
  const held = reservation?.windowId === item.id ? reservation.quantity : 0;
  return Math.max(item.capacity - held, 0);
}
function capacityCard(item) {
  return `<article class="trade-card capacity-window-card"><div class="trade-card-image"><img src="${ASSET_BASE}images/${esc(item.image)}" alt="تصویر نمونه از کارخانه؛ ظرفیت واقعی را تأیید نمی‌کند" loading="lazy"><span class="trade-sample-tag">بازهٔ نمونه</span><span class="capacity-window-label">${esc(item.window)}</span></div><div class="trade-card-body"><div class="trade-taxonomy"><span>${esc(item.industryLabel)}</span><i>/</i><span>${esc(item.categoryLabel)}</span></div><h3>${esc(item.product)} <bdi>${esc(item.model)}</bdi></h3><p>${esc(item.spec)}</p><div class="trade-facts"><span><small>ظرفیت قابل سفارش</small><b>${faNumber(availableCapacity(item))} ${esc(item.unit)}</b></span><span><small>حداقل سفارش</small><b>${faNumber(item.minimum)} ${esc(item.unit)}</b></span><span><small>بازهٔ تولید</small><b>${esc(item.start)} تا ${esc(item.end)}</b></span><span><small>موعد تحویل</small><b>${esc(item.delivery)}</b></span></div><div class="capacity-card-meta"><span>آخرین تأیید ظرفیت: ${esc(item.lastConfirmed)}</span><span>${esc(item.factory)}</span></div><div class="trade-card-action"><button class="button button-dark" type="button" data-capacity-detail="${esc(item.id)}">مشاهده و استعالم ساخت</button></div></div></article>`;
}
function renderMarketplace() {
  const query = $('#marketSearch')?.value || '';
  const industry = $('#readyIndustryFilter')?.value || 'all';
  const category = $('#readyCategoryFilter')?.value || 'all';
  const method = $('#readyMethodFilter')?.value || 'all';
  const model = $('#readyModelFilter')?.value || 'all';
  const province = $('#readyProvinceFilter')?.value || 'all';
  const minQuantity = Number($('#readyQuantityFilter')?.value || 0);
  const shelfLife = $('#readyShelfLifeFilter')?.value || 'all';
  const stockMatches = stockListings.filter((item) => matchesItem(item, query, industry, category, model)
    && (method === 'all' || item.method === method)
    && (province === 'all' || item.province === province)
    && item.quantity >= minQuantity
    && (shelfLife === 'all' || (shelfLife === 'none' ? item.shelfLifeMonths == null : item.shelfLifeMonths != null && item.shelfLifeMonths >= Number(shelfLife))));
  const capacityMatches = capacityWindows.filter((item) => matchesItem(item, query, industry, category));
  $('#readyListingGrid').innerHTML = stockMatches.map(stockCard).join('') || '<div class="trade-empty">موجودی منطبق پیدا نشد. فیلترها را تغییر دهید یا درخواست خرید ثبت کنید.</div>';
  $('#capacityWindowGrid').innerHTML = capacityMatches.map(capacityCard).join('') || '<div class="trade-empty">بازهٔ ظرفیت منطبق پیدا نشد. برای این کالا درخواست خرید یا استعالم ثبت کنید.</div>';
  $('#readyResultCount').textContent = `${faNumber(stockMatches.length)} نتیجه`;
  $('#capacityResultCount').textContent = `${faNumber(capacityMatches.length)} نتیجه`;
  const filterIds = ['readyIndustryFilter', 'readyCategoryFilter', 'readyMethodFilter', 'readyModelFilter', 'readyProvinceFilter', 'readyQuantityFilter', 'readyShelfLifeFilter'];
  const applied = filterIds.filter((id) => { const control = $(`#${id}`); return control && control.value !== 'all'; }).length;
  const state = $('#readyFilterState');
  if (state) state.textContent = applied ? `${faNumber(applied)} فیلتر فعال · ${faNumber(stockMatches.length)} نتیجه` : `همهٔ آگهی‌ها · ${faNumber(stockMatches.length)} نتیجه`;
}

function renderTracker() {
  const readyTotal = scenario.readyQuantity * scenario.unitPrice;
  const pendingQty = Math.max(scenario.total - scenario.readyQuantity, 0);
  const factoryQty = scenario.factoryQuantity || pendingQty;
  const readyProgress = Math.min((scenario.readyQuantity / scenario.total) * 100, 100);
  const factoryProgress = scenario.factoryQuantity ? 36 : 0;
  const quoteButton = scenario.factoryQuantity
    ? '<button class="button button-outline" type="button" data-trade-action="compareQuotes">مقایسهٔ پیشنهادهای نمونه</button>'
    : pendingQty > 0 && scenario.readyQuantity > 0
      ? `<button class="button button-dark" type="button" data-trade-action="rfqRemainder">استعلام ساخت برای ماندهٔ ${faNumber(pendingQty)}</button>`
      : '<button class="button button-outline" type="button" data-trade-action="startSplit">شروع سناریوی ۳۰٬۰۰۰ عددی</button>';
  const readyActions = scenario.readyQuantity > 0
    ? `<div class="track-actions"><button type="button" data-track-action="invoice">پیش‌فاکتور فروشنده</button><button type="button" data-track-action="receipt">ثبت رسید پرداخت</button><button type="button" data-track-action="dispatch">ثبت ارسال</button><button type="button" data-track-action="accept">تأیید تحویل</button><button type="button" data-trade-action="reportMismatch">اعلام مغایرت</button></div>`
    : '<p class="track-next">اقدام بعدی خریدار: خرید ۱۰٬۰۰۰ عدد از موجودی آمادهٔ نمونه.</p>';
  const factoryActions = scenario.factoryQuantity > 0
    ? `<div class="track-actions"><button type="button" data-track-action="production">شروع تولید</button><button type="button" data-track-action="ready">آمادهٔ ارسال</button><button type="button" data-track-action="factoryAccept">تأیید پذیرش</button><button type="button" data-trade-action="reportMismatch">اعلام مغایرت</button></div>`
    : '<p class="track-next">پس از خرید بخشی از موجودی، مقدار مانده به فرم استعالم منتقل می‌شود و پیش از ارسال قابل بازبینی است.</p>';
  const eventLine = scenario.events.length ? `<ol class="track-event-list">${scenario.events.slice(-4).reverse().map((event) => `<li><span>${esc(event.date)}</span><b>${esc(event.label)}</b><small>${esc(event.actor)} · اقدام بعدی: ${esc(event.next)}</small></li>`).join('')}</ol>` : '<p class="track-next">تاریخچهٔ رویدادها پس از تعامل نمایشی در همین مرورگر ظاهر می‌شود.</p>';
  const reservation = activeReservation();
  const reservationPanel = reservation ? `<aside class="reservation-state-card"><div><b>${reservation.status === 'temporary' ? 'رزرو موقت ظرفیت' : 'رزرو قطعیِ نمایشی'}</b><span>${faNumber(reservation.quantity)} عدد · ${esc(scenario.factoryName)} · ظرفیت آزاد این پنجره: ${faNumber(availableCapacity(capacityWindows.find((item) => item.id === reservation.windowId) || capacityWindows[0]))} عدد</span></div>${reservation.status === 'temporary' ? `<span class="reservation-countdown" data-reservation-countdown="${reservation.expiresAt}">۳۰ ثانیه</span><button type="button" data-trade-action="confirmCapacityReservation">تأیید قطعی نمایشی</button>` : '<span class="reservation-countdown">بدون انقضا · فقط در این نشست</span>'}<button type="button" class="reservation-cancel" data-trade-action="cancelReservation">آزادکردن ظرفیت</button></aside>` : scenario.factoryStatus.includes('منقضی شد') ? '<p class="reservation-expired-note">رزرو موقت منقضی شد و ظرفیت نمایشی آزاد شد.</p>' : '';
  $('#splitOrderTracker').innerHTML = `<div class="parent-request-summary"><div><small>نیاز کل</small><b>${faNumber(scenario.total)} عدد CH30</b></div><div><small>مقدار باقی‌مانده</small><b>${faNumber(pendingQty)} عدد</b></div><div><small>روش تأمین</small><b>موجودی آماده + ساخت</b></div><div class="parent-progress"><span style="width:${readyProgress}%"></span></div><small>مقدار خریداری‌شده از موجودی آماده: ${faNumber(scenario.readyQuantity)} از ${faNumber(scenario.total)} عدد</small></div>
    <div class="child-order-grid"><article class="child-order-card"><div class="child-order-head"><span>زیرمسیر ۱ · موجودی آماده</span><b>${esc(scenario.readyRef)}</b></div><h3>ساکشن‌تیوب CH30 · موجودی نمونه</h3><div class="trade-facts"><span><small>خریداری‌شده</small><b>${faNumber(scenario.readyQuantity)} / ${faNumber(10000)} عدد</b></span><span><small>مبلغ نمونه</small><b>${formatMoney(readyTotal)}</b></span><span><small>موعد</small><b>${esc(scenario.readyDue)}</b></span><span><small>وضعیت</small><b class="text-status">${esc(scenario.readyStatus)}</b></span></div><div class="track-progress"><span style="width:${readyProgress}%"></span></div>${readyActions}</article>
    <article class="child-order-card"><div class="child-order-head"><span>زیرمسیر ۲ · ظرفیت تولید</span><b>${esc(scenario.factoryRef)}</b></div><h3>ساکشن‌تیوب CH30 · استعالم کارخانه</h3><div class="trade-facts"><span><small>مقدار مورد استعالم</small><b>${faNumber(factoryQty)} عدد</b></span><span><small>کارخانه</small><b>${esc(scenario.factoryName)}</b></span><span><small>موعد</small><b>${esc(scenario.factoryDue)}</b></span><span><small>وضعیت</small><b class="text-status">${esc(scenario.factoryStatus)}</b></span></div><div class="track-progress"><span style="width:${factoryProgress}%"></span></div>${factoryActions}</article></div>
    <div class="split-tracker-bottom"><div><h3>آخرین رویدادها</h3>${eventLine}</div><div class="split-primary-action">${quoteButton}<small>هر زیرمسیر رسید، مبلغ و موعد مستقل دارد. در نمونهٔ ثابت هیچ پرداخت یا درخواست واقعی ثبت نمی‌شود.</small></div></div>${reservationPanel}`;
}
function addEvent(label, actor, next) {
  scenario.events.push({ date: '۱۴۰۵/۱۰/۰۸ · نمونه', label, actor, next });
  renderTracker();
}

function stockDetails(id) {
  const item = stockListings.find((entry) => entry.id === id);
  if (!item) return;
  const isAuction = item.method === 'auction';
  const price = isAuction ? '<b>قیمت پیشنهادی را خریدار وارد می‌کند؛ کف محرمانه در رابط خریدار نمایش داده نمی‌شود.</b>' : `<b>${formatMoney(item.unitPrice)} / ${esc(item.unit)}</b>`;
  openModal(`<div class="modal-kicker">READY INVENTORY · SAMPLE LISTING</div><h2 id="modalTitle">${esc(item.product)} <bdi>${esc(item.model)}</bdi></h2><p class="modal-lede">${esc(item.spec)} · ${esc(item.city)} · ${esc(item.sellerStatus)}</p>${sampleWarning('تصاویر و مدارک واقعی نیستند. در نسخهٔ واقعی، فقط اطلاعات عمومی نمایش داده می‌شود و دسترسی اسناد بر پایهٔ نقش کنترل خواهد شد؛ این نمونهٔ frontend امنیت را enforce نمی‌کند.')}
    <div class="modal-detail-grid"><div class="detail-item"><small>مقدار قابل خرید</small><b>${faNumber(item.quantity)} ${esc(item.unit)}</b></div><div class="detail-item"><small>حداقل خرید</small><b>${faNumber(item.minimum)} ${esc(item.unit)}</b></div><div class="detail-item"><small>قیمت / نوع فروش</small>${price}</div><div class="detail-item"><small>موعد</small><b>${esc(item.due)}</b></div><div class="detail-item"><small>سری ساخت</small><b><bdi>${esc(item.batch)}</bdi></b></div><div class="detail-item"><small>انقضا، در صورت شمول</small><b>${esc(item.expiry)}</b></div><div class="detail-item"><small>بسته‌بندی</small><b>${esc(item.packaging)}</b></div><div class="detail-item"><small>مدارک</small><b>${esc(item.docs)}</b></div><div class="detail-item"><small>حمل</small><b>${esc(item.shipping)}</b></div><div class="detail-item"><small>تسویه</small><b>${esc(item.settlement)}</b></div></div>
    <div class="modal-actions">${isAuction ? `<button class="button button-dark" type="button" data-auction-bid="${esc(item.id)}">ثبت پیشنهاد محرمانه</button><button class="button button-outline" type="button" data-auction-outcomes="${esc(item.id)}">پیش‌نمایش پایان حراج</button>` : `<button class="button button-dark" type="button" data-stock-buy="${esc(item.id)}">خرید با قیمت قطعی</button>`}<button class="button button-light" type="button" data-trade-action="startSplit">نیاز ۳۰٬۰۰۰ عددی CH30</button></div>`);
}
function buyForm(id) {
  const item = stockListings.find((entry) => entry.id === id);
  if (!item || item.method !== 'fixed') return;
  const initial = item.id === 'ch30-fixed' ? 10000 : item.minimum;
  openModal(`<div class="modal-kicker">FIXED-PRICE PURCHASE · SAMPLE</div><h2 id="modalTitle">درخواست خرید از موجودی آماده</h2><p class="modal-lede">قیمت قطعی نمونه است؛ قرارداد، فاکتور و تسویهٔ واقعی در این prototype وجود ندارد.</p>${sampleWarning()}<form id="stockBuyForm" data-item="${esc(item.id)}"><div class="form-grid"><div class="field full"><label>کالا</label><input value="${esc(item.product)} · ${esc(item.spec)}" readonly></div><div class="field"><label for="buyQuantity">مقدار خرید (${esc(item.unit)}) *</label><input id="buyQuantity" type="number" min="${item.minimum}" max="${item.quantity}" value="${initial}" required></div><div class="field"><label>قیمت هر واحد (نمونه)</label><input value="${formatMoney(item.unitPrice)}" readonly></div><div class="field full"><label>مبلغ کل نمونه</label><output id="buyTotal">${formatMoney(initial * item.unitPrice)}</output></div><div class="field"><label>نحوهٔ حمل</label><input value="${esc(item.shipping)}" readonly></div><div class="field"><label>تسویه</label><input value="${esc(item.settlement)}" readonly></div><div class="field full"><label class="check-label"><input id="buyRules" type="checkbox" required> شرایط محموله و غیرواقعی‌بودن خرید نمایشی را می‌پذیرم.</label></div></div><div class="modal-actions"><button class="button button-dark" type="submit">پیش‌نمایش خرید <span>←</span></button><button class="button button-light" type="button" data-trade-action="closeModal">انصراف</button></div></form>`);
  $('#buyQuantity').addEventListener('input', () => {
    const quantity = Number($('#buyQuantity').value || 0);
    $('#buyTotal').textContent = formatMoney(quantity * item.unitPrice);
  });
}
function sealedBidForm(id) {
  const item = stockListings.find((entry) => entry.id === id);
  if (!item) return;
  openModal(`<div class="modal-kicker">SEALED BID · SAMPLE ONLY</div><h2 id="modalTitle">پیشنهاد خود را ثبت کنید.</h2><p class="modal-lede">مقدار قابل خرید: ${faNumber(item.quantity)} عدد · مهلت: ${esc(item.due)} · کف فروشنده به خریدار نشان داده نمی‌شود.</p>${sampleWarning('در محصول واقعی، پیشنهادها باید در سمت سرور محرمانه بمانند. این نسخهٔ frontend هیچ محرمانگی یا پیشنهاد واقعی ایجاد نمی‌کند.')}
    <form id="sealedBidForm" data-item="${esc(item.id)}"><div class="form-grid"><div class="field"><label for="bidQty">مقدار پیشنهادی</label><input id="bidQty" type="number" min="${item.minimum}" max="${item.quantity}" value="${Math.min(2000,item.quantity)}" required></div><div class="field"><label for="bidPrice">پیشنهاد هر واحد (تومان)</label><input id="bidPrice" type="number" min="1" required placeholder="قیمت پیشنهادی شما"></div><div class="field full"><label for="bidNotes">شرایط حمل یا توضیح</label><textarea id="bidNotes" placeholder="شرایط ثابت حمل و تحویل را تأیید یا توضیح دهید."></textarea></div><div class="field full"><label class="check-label"><input type="checkbox" required> قواعد حراج و زمان انقضای پیشنهاد را می‌پذیرم.</label></div></div><div class="modal-actions"><button class="button button-dark" type="submit">نمایش پیشنهاد خودم</button><button class="button button-light" type="button" data-trade-action="closeModal">انصراف</button></div></form>`);
}
function auctionOutcomes() {
  openModal(`<div class="modal-kicker">AUCTION OUTCOMES · PROTOTYPE</div><h2 id="modalTitle">پایان حراج را شبیه‌سازی کنید.</h2><p class="modal-lede">نتیجه‌ها فقط حالت‌های طراحی‌اند؛ این بخش حراج واقعی برگزار نمی‌کند.</p><form id="auctionOutcomeForm"><div class="field"><label for="auctionOutcome">حالت پایان</label><select id="auctionOutcome"><option value="winner">پیشنهاد معتبر به کف رسید: برنده</option><option value="no-winner">هیچ پیشنهاد معتبری به کف نرسید</option><option value="tie">تساوی قیمت: زمان ثبت زودتر برنده است</option><option value="withdraw">انصراف خریدار برنده</option></select></div><div class="modal-actions"><button class="button button-dark" type="submit">پیش‌نمایش نتیجه</button><button class="button button-light" type="button" data-trade-action="closeModal">بستن</button></div></form><div id="auctionOutcomeResult" aria-live="polite"></div>`);
}
function sellerListingForm() {
  openModal(`<div class="modal-kicker">CREATE READY-STOCK LISTING · SAMPLE</div><h2 id="modalTitle">ثبت محمولهٔ آماده</h2><p class="modal-lede">اطلاعات مالک یا اختیار فروش را در نسخهٔ نمونه با دادهٔ ساختگی وارد کنید.</p>${sampleWarning('پیوست انتخابی بارگذاری یا ذخیره نمی‌شود. ثبت برای بررسی فقط شبیه‌سازی است.')}
    <form id="stockListingForm"><div class="form-grid"><div class="field"><label for="stockProduct">محصول و مدل *</label><input id="stockProduct" required placeholder="ساکشن‌تیوب CH30"></div><div class="field"><label for="stockIndustry">صنعت</label><select id="stockIndustry"><option value="medical">تجهیزات پزشکی</option><option value="polymer">بسته‌بندی پلیمری</option></select></div><div class="field"><label for="stockCategory">گروه محصول</label><select id="stockCategory"><option>مصرفی پزشکی</option><option>بسته‌بندی پزشکی</option><option>ظرف و بسته‌بندی پلیمری</option></select></div><div class="field"><label for="stockModel">مدل و مشخصه</label><input id="stockModel" placeholder="CH30 · طول ۲ متر"></div><div class="field"><label for="stockQty">مقدار و واحد *</label><input id="stockQty" required placeholder="۱۰٬۰۰۰ عدد"></div><div class="field"><label for="stockMin">حداقل خرید</label><input id="stockMin" placeholder="۱٬۰۰۰ عدد"></div><div class="field"><label for="stockCity">استان / شهر انبار</label><input id="stockCity" placeholder="تهران"></div><div class="field"><label for="stockDelivery">موعد تحویل</label><input id="stockDelivery" placeholder="این هفته"></div><div class="field"><label for="stockType">روش فروش</label><select id="stockType"><option value="fixed">قیمت قطعی</option><option value="auction">حراج محرمانه</option></select></div><div class="field" id="fixedPriceField"><label for="stockUnitPrice">قیمت هر واحد (تومان)</label><input id="stockUnitPrice" type="number" min="1" placeholder="فقط نمونه"></div><div class="field hidden" id="reserveFloorField"><label for="stockReserve">کف محرمانهٔ فروشنده (تومان / واحد)</label><input id="stockReserve" type="number" min="1" placeholder="در نمای خریدار نمایش داده نمی‌شود"></div><div class="field hidden" id="auctionDeadlineField"><label for="stockDeadline">پایان حراج</label><input id="stockDeadline" type="date"></div><div class="field"><label for="stockBatch">سری ساخت</label><input id="stockBatch" placeholder="اختیاری · نمونه"></div><div class="field"><label for="stockExpiry">تاریخ انقضا، در صورت شمول</label><input id="stockExpiry" placeholder="تاریخ شمسی"></div><div class="field full"><label for="stockDocs">مدارک کالا / اختیار فروش</label><input id="stockDocs" type="file" multiple><small>فقط انتخاب محلی برای نمایش؛ فایل ارسال نمی‌شود.</small></div><div class="field full"><label for="stockShipping">شرایط ثابت حمل و تسویه</label><textarea id="stockShipping" placeholder="مسئول هماهنگی حمل و روش تسویهٔ مورد توافق را مشخص کنید."></textarea></div><div class="field full"><label class="check-label"><input id="stockOwnerCheck" type="checkbox" required> من مالک کالا یا فرد دارای اختیار فروش هستم؛ آگهی نمونه است.</label></div></div><div class="modal-actions"><button class="button button-outline" type="button" data-trade-action="saveDraft">ذخیرهٔ پیش‌نویس محلی</button><button class="button button-dark" type="submit">پیش‌نمایش و ارسال برای بررسی</button></div></form>`);
  $('#stockType').addEventListener('change', () => {
    const auction = $('#stockType').value === 'auction';
    $('#fixedPriceField').classList.toggle('hidden', auction);
    $('#reserveFloorField').classList.toggle('hidden', !auction);
    $('#auctionDeadlineField').classList.toggle('hidden', !auction);
    $('#stockReserve').required = auction;
    $('#stockDeadline').required = auction;
    $('#stockUnitPrice').required = !auction;
  });
}
function capacityDetail(id) {
  const item = capacityWindows.find((entry) => entry.id === id);
  if (!item) return;
  openModal(`<div class="modal-kicker">CAPACITY WINDOW · SAMPLE</div><h2 id="modalTitle">${esc(item.product)} <bdi>${esc(item.model)}</bdi></h2><p class="modal-lede">${esc(item.industryLabel)} / ${esc(item.categoryLabel)} · ${esc(item.factory)}</p>${sampleWarning('آخرین تأیید ظرفیت نمایشی است. پیش از رزرو باید زمان، مواد، مدارک و امکان واقعی تولید بررسی شوند.')}
    <div class="modal-detail-grid"><div class="detail-item"><small>مشخصات</small><b>${esc(item.spec)}</b></div><div class="detail-item"><small>ظرفیت / حداقل</small><b>${faNumber(item.capacity)} ${esc(item.unit)} / ${faNumber(item.minimum)} ${esc(item.unit)}</b></div><div class="detail-item"><small>شروع و پایان</small><b>${esc(item.start)} تا ${esc(item.end)}</b></div><div class="detail-item"><small>موعد تحویل</small><b>${esc(item.delivery)}</b></div><div class="detail-item"><small>تأمین مواد</small><b>${esc(item.material)}</b></div><div class="detail-item"><small>بسته‌بندی</small><b>${esc(item.packaging)}</b></div><div class="detail-item"><small>کنترل کیفیت</small><b>${esc(item.qc)}</b></div><div class="detail-item"><small>مسیرهای برند</small><b>${esc(item.brands.join('، '))}</b></div><div class="detail-item"><small>آخرین تأیید</small><b>${esc(item.lastConfirmed)}</b></div></div>
    <div class="modal-actions"><button class="button button-dark" type="button" data-capacity-inquire="${esc(item.id)}">استعلام ساخت</button><button class="button button-light" type="button" data-trade-action="closeModal">بستن</button></div>`);
}
function capacityInquiryForm(id, prefill = {}) {
  const item = capacityWindows.find((entry) => entry.id === id) || capacityWindows[0];
  const amount = prefill.quantity || (id === 'window-ch30' ? Math.max(scenario.total - scenario.readyQuantity, 20000) : item.minimum);
  openModal(`<div class="modal-kicker">MANUFACTURING RFQ · SAMPLE ONLY</div><h2 id="modalTitle">استعلام ساخت برای کارخانه</h2><p class="modal-lede">مشخصات، مقدار، موعد و مقصد را پیش از ارسال بازبینی کنید. ارسال در این نسخه محلی و نمایشی است.</p>${sampleWarning('برای برند اختصاصی، مسئولیت برچسب‌گذاری و بررسی مدارک نمونه باید روشن شود. فایل خصوصی واقعی وارد نکنید.')}
    <form id="capacityRfqForm" data-capacity="${esc(item.id)}"><div class="form-grid"><div class="field"><label for="rfqProduct">محصول و مدل *</label><input id="rfqProduct" value="${esc(prefill.product || `${item.product} ${item.model}`)}" required></div><div class="field"><label for="rfqCategory">گروه محصول</label><input id="rfqCategory" value="${esc(item.categoryLabel)}" readonly></div><div class="field"><label for="rfqQuantity">تیراژ موردنیاز *</label><input id="rfqQuantity" value="${faNumber(amount)} ${esc(item.unit)}" required></div><div class="field"><label for="rfqDeadline">موعد تحویل *</label><input id="rfqDeadline" value="${esc(prefill.deadline || item.delivery)}" required></div><div class="field"><label for="rfqDestination">مقصد تحویل</label><input id="rfqDestination" value="${esc(prefill.destination || 'تهران')}" required></div><div class="field"><label for="rfqSample">نیاز به نمونه</label><select id="rfqSample"><option>نمونهٔ اولیه لازم است</option><option>نمونه لازم نیست</option><option>قابل مذاکره</option></select></div><div class="field"><label for="rfqBrand">برند کالا</label><select id="rfqBrand"><option value="factory">با برند کارخانه</option><option value="buyer">با برند سفارش‌دهنده</option></select></div><div class="field hidden" id="privateLabelDocs"><label for="rfqLabelDocs">مدارک برند / مسئولیت برچسب</label><input id="rfqLabelDocs" type="file" multiple><small>فقط نمایشی؛ برای این پیش‌نمایش فایل واقعی انتخاب نکنید.</small></div><div class="field full"><label for="rfqSpec">مشخصات فنی و الزامات</label><textarea id="rfqSpec" placeholder="طول، ماده، گرید، بسته‌بندی، معیار بازرسی و ردیابی..."></textarea></div><div class="field full"><label for="rfqFiles">فایل‌های فنی (اختیاری)</label><input id="rfqFiles" type="file" multiple><small>فایل انتخابی جایی آپلود نمی‌شود؛ از نقشه یا فرمول محرمانه استفاده نکنید.</small></div></div><div class="modal-actions"><button class="button button-dark" type="submit">بازبینی و ارسال استعالم نمونه</button><button class="button button-light" type="button" data-trade-action="closeModal">انصراف</button></div></form>`);
  $('#rfqBrand').addEventListener('change', () => $('#privateLabelDocs').classList.toggle('hidden', $('#rfqBrand').value !== 'buyer'));
}
function compareQuotes() {
  const quantity = scenario.factoryQuantity || Math.max(scenario.total - scenario.readyQuantity, 20000);
  const rows = quotes.map((quote) => `<tr><th>${esc(quote.factory)}</th><td>${formatMoney(quote.unitPrice)} / عدد</td><td>${formatMoney(quote.unitPrice * quantity)}</td><td>${esc(quote.lead)}</td><td>${esc(quote.sample)}</td><td>${esc(quote.valid)}</td><td><button type="button" class="table-action" data-select-quote="${esc(quote.id)}">انتخاب برای پیش‌نمایش</button></td></tr>`).join('');
  openModal(`<div class="modal-kicker">QUOTE COMPARISON · FICTIONAL</div><h2 id="modalTitle">پیشنهادهای نمونه را مقایسه کنید.</h2><p class="modal-lede">مقدار: ${faNumber(quantity)} عدد · قیمت کل از قیمت واحد جدا شده است. پیشنهادها، مدارک و موعدها واقعی نیستند.</p>${sampleWarning('قبل از رزرو واقعی، مشخصات، نمونه، قرارداد، هزینهٔ حمل و شرایط پرداخت باید بین طرفین بررسی شوند.')}
    <div class="quote-table-wrap"><table class="quote-comparison"><thead><tr><th>کارخانه</th><th>قیمت واحد</th><th>قیمت کل</th><th>تحویل</th><th>نمونه</th><th>اعتبار</th><th>اقدام</th></tr></thead><tbody>${rows}</tbody></table></div><div class="quote-conditions"><b>هر پیشنهاد باید شامل</b><span>مواد اولیه · بسته‌بندی · کنترل کیفیت · شرایط پرداخت · هزینه و مهلت نمونه · اعتبار پیشنهاد</span></div><div class="modal-actions"><button class="button button-outline" type="button" data-trade-action="alternateDate">درخواست تاریخ جایگزین</button><button class="button button-light" type="button" data-trade-action="closeModal">بستن</button></div>`);
}
function reservationPreview(id) {
  const quote = quotes.find((entry) => entry.id === id);
  if (!quote) return;
  scenario.selectedOffer = id;
  scenario.factoryName = quote.factory;
  openModal(`<div class="modal-kicker">RESERVATION PREVIEW · NO CONTRACT</div><h2 id="modalTitle">رزرو موقت ظرفیت؟</h2><p class="modal-lede">${esc(quote.factory)} · ${esc(quote.lead)} · ${esc(quote.valid)}</p><div class="confirm-panel"><strong>${formatMoney(quote.unitPrice)} برای هر عدد · ${formatMoney(quote.unitPrice * (scenario.factoryQuantity || 20000))} جمع نمونه</strong>رزرو موقت در این نمونه فقط ۳۰ ثانیه فعال می‌ماند؛ شمارش و آزادشدن ظرفیت فقط در همین صفحه شبیه‌سازی می‌شود. هیچ پرداخت یا قرارداد ایجاد نمی‌شود.</div><div class="modal-actions"><button class="button button-dark" type="button" data-trade-action="createTempReservation">ایجاد رزرو موقت ۳۰ ثانیه‌ای</button><button class="button button-outline" type="button" data-trade-action="alternateDate">درخواست تاریخ جایگزین</button><button class="button button-light" type="button" data-trade-action="closeModal">بازگشت</button></div>`);
}
function alternateDateForm() {
  openModal(`<div class="modal-kicker">ALTERNATE DATE · SIMULATION</div><h2 id="modalTitle">بازهٔ زمانی جایگزین پیشنهاد کنید.</h2><form id="alternateDateForm"><div class="form-grid"><div class="field"><label for="alternateDate">تاریخ پیشنهادی</label><input id="alternateDate" type="text" placeholder="مثلاً نیمهٔ اول بهمن ۱۴۰۵" required></div><div class="field"><label for="alternateDelivery">موعد تحویل مدنظر</label><input id="alternateDelivery" type="text" placeholder="مثلاً تا ۲۰ بهمن"></div><div class="field full"><label for="alternateReason">توضیح</label><textarea id="alternateReason" placeholder="چه زمانی برای شما مناسب است؟"></textarea></div></div><div class="modal-actions"><button class="button button-dark" type="submit">پیش‌نمایش درخواست تاریخ</button><button class="button button-light" type="button" data-trade-action="closeModal">انصراف</button></div></form>${sampleWarning()}`);
}
function deliveryAction(action) {
  const transitions = {
    invoice: ['پیش‌فاکتور نمونه آماده شد', 'خریدار', 'ثبت یا بررسی رسید پرداخت'],
    receipt: ['رسید پرداخت در نمونه ثبت شد؛ وجه جابه‌جا نشده', 'خریدار', 'هماهنگی ارسال با فروشنده'],
    dispatch: ['ارسال نمونه ثبت شد', 'فروشنده', 'تأیید دریافت یا اعلام مغایرت'],
    accept: ['دریافت موجودی نمونه تأیید شد', 'خریدار', 'پیگیری سفارش ساخت برای مقدار باقی‌مانده'],
    production: ['تولید در نمونه آغاز شد', 'کارخانه', 'ثبت نتیجهٔ تولید یا کنترل کیفیت'],
    ready: ['بخش ساخت در نمونه آمادهٔ ارسال شد', 'کارخانه', 'ثبت ارسال و مدرک تحویل'],
    factoryAccept: ['بخش ساخت نمونه پذیرفته شد', 'خریدار', 'تکمیل درخواست مادر'],
  };
  const state = transitions[action];
  if (!state) return;
  if (action === 'invoice') {
    scenario.readyStatus = state[0];
    addEvent(state[0], state[1], state[2]);
    renderTracker();
    return formPreview('پیش‌فاکتور نمونه', `<strong>${esc(scenario.readyRef)}</strong>${esc(state[0])}<br>فاکتور واقعی را فروشنده صادر می‌کند؛ هیچ مبلغ یا فایلی ثبت نشده است.`);
  }
  const labels = { receipt: 'رسید پرداخت یا شناسهٔ نمایشی', dispatch: 'شمارهٔ بارنامه یا اطلاعات ارسال', accept: 'تأیید دریافت و وضعیت بسته', production: 'یادداشت تولید یا کنترل کیفیت', ready: 'مدرک آماده‌بودن و تحویل به حمل', factoryAccept: 'نتیجهٔ بازرسی و پذیرش' };
  openModal(`<div class="modal-kicker">DELIVERY EVIDENCE · LOCAL DEMO</div><h2 id="modalTitle">ثبت پیش‌نمایش مدرک و وضعیت</h2><p class="modal-lede">${esc(state[0])}؛ شواهد در محصول واقعی باید توسط طرف مسئول ارائه و بررسی شود.</p>${sampleWarning('فقط نام فایل و متن محلی پیش‌نمایش می‌شود؛ فایل بارگذاری یا نگهداری نخواهد شد.')}<form id="deliveryEvidenceForm" data-action="${esc(action)}"><div class="form-grid"><div class="field full"><label for="deliveryEvidenceNote">${esc(labels[action] || 'توضیح')}</label><input id="deliveryEvidenceNote" required placeholder="شناسه یا شرح ساختگی"></div><div class="field full"><label for="deliveryEvidenceFile">فایل مدرک (اختیاری)</label><input id="deliveryEvidenceFile" type="file"><small>فایل واقعی یا محرمانه انتخاب نکنید؛ چیزی آپلود نمی‌شود.</small></div></div><div class="modal-actions"><button class="button button-dark" type="submit">پیش‌نمایش ثبت وضعیت</button><button class="button button-light" type="button" data-trade-action="closeModal">انصراف</button></div></form>`);
}
function completeDeliveryAction(action, note, fileName) {
  const transitions = {
    receipt: ['رسید پرداخت در نمونه ثبت شد؛ وجه جابه‌جا نشده', 'خریدار', 'هماهنگی ارسال با فروشنده'],
    dispatch: ['ارسال نمونه ثبت شد', 'فروشنده', 'تأیید دریافت یا اعلام مغایرت'],
    accept: ['دریافت موجودی نمونه تأیید شد', 'خریدار', 'پیگیری سفارش ساخت برای مقدار باقی‌مانده'],
    production: ['تولید در نمونه آغاز شد', 'کارخانه', 'ثبت نتیجهٔ تولید یا کنترل کیفیت'],
    ready: ['بخش ساخت در نمونه آمادهٔ ارسال شد', 'کارخانه', 'ثبت ارسال و مدرک تحویل'],
    factoryAccept: ['بخش ساخت نمونه پذیرفته شد', 'خریدار', 'تکمیل درخواست مادر'],
  };
  const state = transitions[action];
  if (!state) return;
  if (action === 'receipt' || action === 'dispatch' || action === 'accept') scenario.readyStatus = state[0];
  else scenario.factoryStatus = state[0];
  addEvent(state[0], state[1], state[2]);
  renderTracker();
  formPreview('مدرک و وضعیت در پیش‌نمایش ثبت شد.', `<strong>${esc(state[0])}</strong>توضیح: ${esc(note)}<br>فایل انتخابی: ${esc(fileName || 'انتخاب نشد')}<br>هیچ فایل یا وضعیت واقعی ثبت نشده است.`);
}
function orgJoinForm() {
  openModal(`<div class="modal-kicker">ORGANIZATION ACCESS · DEMO</div><h2 id="modalTitle">پیش‌نمایش عضویت سازمانی</h2><p class="modal-lede">یک سازمان می‌تواند خریدار، فروشنده و کارخانه باشد؛ این فرم حساب یا احراز واقعی ایجاد نمی‌کند.</p>${sampleWarning('شناسهٔ ملی، شماره تلفن، نام و فایل واقعی وارد نکنید. همهٔ فیلدها نمونه‌اند و ارسال نمی‌شوند.')}
    <form id="orgForm"><div class="form-grid"><div class="field"><label for="orgName">نام شرکت نمونه *</label><input id="orgName" required placeholder="شرکت فرضی سلامت"></div><div class="field"><label for="orgNationalId">شناسهٔ ملی سازمان (ساختگی) *</label><input id="orgNationalId" required placeholder="مثال ساختگی"></div><div class="field"><label for="orgContact">فرد رابط (نمونه)</label><input id="orgContact" placeholder="نام نمایشی"></div><div class="field"><label for="orgPhone">تلفن نمایشی</label><input id="orgPhone" placeholder="شمارهٔ ساختگی"></div><div class="field"><label for="orgRole">نقش فرد رابط</label><select id="orgRole"><option>نمایندهٔ مجاز</option><option>کارشناس خرید</option><option>مدیر کارخانه</option><option>مسئول فروش</option></select></div><div class="field"><label for="orgProof">مدرک اختیار / معرفی‌نامه</label><input id="orgProof" type="file"><small>در این نسخه انتخاب فایل به سرور ارسال نمی‌شود.</small></div><div class="field full"><span class="field-label">نقش‌های سازمان</span><label class="check-label"><input type="checkbox" checked> خریدار</label><label class="check-label"><input type="checkbox"> فروشندهٔ موجودی آماده</label><label class="check-label"><input type="checkbox"> کارخانه و تولیدکننده</label></div></div><div class="modal-actions"><button class="button button-dark" type="submit">پیش‌نمایش اطلاعات سازمان</button><button class="button button-light" type="button" data-trade-action="closeModal">انصراف</button></div></form>`);
}
function mismatchForm() {
  openModal(`<div class="modal-kicker">DELIVERY DISCREPANCY · SAMPLE</div><h2 id="modalTitle">اعلام مغایرت تحویل</h2><p class="modal-lede">نوع مسئله، توضیح و مدرک پیشنهادی را ثبت کنید تا مسیر رسیدگی نمایش داده شود.</p>${sampleWarning('فایل یا پیام به جایی ارسال نمی‌شود و هیچ اختلاف واقعی ثبت نمی‌شود.')}
    <form id="mismatchForm"><div class="form-grid"><div class="field"><label for="issueRef">شمارهٔ سفارش نمونه</label><input id="issueRef" value="${esc(scenario.readyQuantity ? scenario.readyRef : scenario.factoryRef)}"></div><div class="field"><label for="issueType">نوع مغایرت</label><select id="issueType"><option>مقدار کمتر از توافق</option><option>آسیب بسته‌بندی</option><option>تأخیر در تحویل</option><option>مشخصات فنی متفاوت</option><option>مدارک ناقص</option></select></div><div class="field full"><label for="issueText">شرح و اقدام درخواستی *</label><textarea id="issueText" required placeholder="مغایرت را دقیق بنویسید و اقدام بعدی را مشخص کنید."></textarea></div><div class="field full"><label for="issuePhoto">تصویر مدرک (اختیاری)</label><input id="issuePhoto" type="file" accept="image/*"><small>فقط انتخاب محلی؛ فایل بارگذاری نمی‌شود.</small></div></div><div class="modal-actions"><button class="button button-dark" type="submit">پیش‌نمایش گزارش مغایرت</button><button class="button button-light" type="button" data-trade-action="closeModal">انصراف</button></div></form>`);
}
function documentReturnForm() {
  openModal(`<div class="modal-kicker">ADMIN DOCUMENT REVIEW · SAMPLE</div><h2 id="modalTitle">مدرک را برای اصلاح برگردانید.</h2><p class="modal-lede">این اقدام فقط جریان بررسی مدیر بازارگاه را نمایش می‌دهد.</p><form id="docReturnForm"><div class="form-grid"><div class="field"><label for="docCompany">سازمان نمونه</label><input id="docCompany" value="شرکت پخش نمونهٔ سلامت" readonly></div><div class="field"><label for="docName">مدرک بررسی‌شده</label><input id="docName" value="مدرک اختیار فروش" readonly></div><div class="field full"><label for="docReason">علت بازگشت *</label><textarea id="docReason" required placeholder="مثلاً صفحهٔ امضا ناقص است؛ نسخهٔ کامل و خوانا را ارسال کنید."></textarea></div></div><div class="modal-actions"><button class="button button-dark" type="submit">بازگشت با ذکر دلیل</button><button class="button button-light" type="button" data-trade-action="closeModal">انصراف</button></div></form>${sampleWarning('هیچ مدرک یا پیام واقعی ارسال نمی‌شود.')}`);
}
function documentResubmissionForm() {
  openModal(`<div class="modal-kicker">DOCUMENT RESUBMISSION · SAMPLE</div><h2 id="modalTitle">اصلاح و ارسال مجدد</h2><p class="modal-lede">علت بازگشت ثبت‌شده را بررسی کنید و یک نسخهٔ فرضی را برای بازبینی دوباره پیش‌نمایش کنید.</p><div class="confirm-panel"><strong>علت بازگشت</strong>${esc(scenario.lastDocumentReason || 'مدرک انتخابی باید خوانا و کامل باشد.')}</div>${sampleWarning('از اطلاعات یا فایل واقعی استفاده نکنید؛ انتخاب فایل فقط در همین مرورگر می‌ماند.')}<form id="docResubmitForm"><div class="field"><label for="docReplacement">فایل اصلاح‌شده (اختیاری)</label><input id="docReplacement" type="file"><small>برای نمایش حالت اصلاح؛ فایلی بارگذاری یا ذخیره نمی‌شود.</small></div><div class="modal-actions"><button class="button button-dark" type="submit">پیش‌نمایش ارسال مجدد</button><button class="button button-light" type="button" data-trade-action="closeModal">انصراف</button></div></form>`);
}
function textGuide(type) {
  const buyer = type === 'buyer';
  openModal(`<div class="modal-kicker">${buyer ? 'BUYER GUIDE' : 'SUPPLIER / FACTORY GUIDE'}</div><h2 id="modalTitle">${buyer ? 'راهنمای خریدار' : 'راهنمای فروشنده و کارخانه'}</h2><ol class="guide-list">${buyer
    ? '<li>موجودی آماده را با مقدار، حداقل خرید، سری ساخت، انقضا، قیمت واحد و موعد بررسی کنید.</li><li>برای خرید قطعی، فروشنده پیش‌فاکتور صادر می‌کند و پرداخت مستقیم بین طرفین انجام می‌شود؛ این سایت پرداخت را پردازش نمی‌کند.</li><li>برای مقدار باقی‌مانده، مشخصات و تاریخ را در استعالم ساخت بازبینی کنید و پیشنهادها را مقایسه کنید.</li><li>هنگام تحویل، رسید را ثبت کنید یا مغایرت را با شرح و مدرک گزارش دهید.</li>'
    : '<li>شرکت، فرد رابط و اختیار فروش را معرفی کنید؛ در نسخهٔ واقعی احراز باید انجام شود.</li><li>برای موجودی آماده، قیمت قطعی یا حراج با کف محرمانه و مهلت مشخص کنید.</li><li>برای کارخانه، ظرفیت را به محصول و پنجرهٔ زمانی، حداقل سفارش، مواد، بسته‌بندی و کنترل کیفیت وصل کنید.</li><li>پیشنهاد، نمونه، زمان‌بندی، ارسال و پذیرش را بین طرفین روشن کنید؛ نمایش این نمونه تعهد واقعی ایجاد نمی‌کند.</li>'}</ol>${sampleWarning()}`);
}
function infoModal(kind) {
  const data = {
    terms: ['شرایط استفادهٔ نمونه', 'این prototype ابزار طراحی است، نه بازارگاه عملیاتی. آگهی‌ها، شرکت‌ها، قیمت‌ها، ظرفیت‌ها، تاریخ‌ها، رتبه‌ها و وضعیت‌ها ساختگی‌اند. هیچ خرید، فروش، قرارداد، پرداخت یا تعهد تولید واقعی ایجاد نمی‌شود.'],
    privacy: ['حریم خصوصی و محرمانگی', 'اطلاعات تایپ‌شده در این نمونه فقط تا زمان بسته‌شدن یا بازبارگذاری صفحه در حافظهٔ همین مرورگر می‌ماند و به سرور ارسال نمی‌شود. با این حال، چون کد سمت کاربر عمومی است، این نمونه برای نگهداری اطلاعات محرمانه، شناسهٔ واقعی، نقشه، فرمول یا مدرک سازمانی مناسب نیست.'],
  }[kind];
  openModal(`<div class="modal-kicker">PROTOTYPE NOTICE</div><h2 id="modalTitle">${esc(data[0])}</h2><p class="modal-lede">${esc(data[1])}</p>${sampleWarning()}<div class="modal-actions"><button class="button button-dark" type="button" data-trade-action="closeModal">متوجه شدم</button></div>`);
}
function aboutDashboardReturn() {
  openModal(`<div class="modal-kicker">DOCUMENT RETURN · SAMPLE</div><h2 id="modalTitle">مدرک با دلیل برای اصلاح برگشت.</h2><div class="confirm-panel"><strong>علت بازگشت</strong><span id="returnedReason"></span></div><div class="modal-actions"><button class="button button-dark" type="button" data-trade-action="resubmitDocument">اصلاح و ارسال مجدد</button><button class="button button-light" type="button" data-trade-action="closeModal">بعداً</button></div>`);
  $('#returnedReason').textContent = scenario.lastDocumentReason || 'مدرک انتخابی باید خوانا و کامل باشد.';
}

function updateBrand(value) {
  const brand = value === 'mianbar' ? { name: 'میان‌بر', latin: 'MIAANBOR' } : { name: 'جورچین', latin: 'JOORCHIN' };
  document.querySelectorAll('[data-brand-name]').forEach((node) => { node.textContent = brand.name; });
  document.querySelectorAll('[data-brand-latin]').forEach((node) => { node.textContent = brand.latin; });
  document.title = `${brand.name} | بازارگاه تأمین صنعتی`;
}
function formPreview(title, details, next = 'تمام اطلاعات فقط در این مرورگر نمایش داده می‌شود؛ هیچ فایل یا فرم به جایی ارسال نشده است.') {
  openModal(`<div class="modal-kicker">LOCAL PREVIEW · NOT SENT</div><h2 id="modalTitle">${esc(title)}</h2><div class="confirm-panel">${details}</div>${sampleWarning(next)}<div class="modal-actions"><button class="button button-dark" type="button" data-trade-action="closeModal">بستن</button></div>`);
}

function handleClick(event) {
  const scrollButton = event.target.closest('[data-trade-scroll]');
  if (scrollButton) {
    event.preventDefault();
    document.getElementById(scrollButton.dataset.tradeScroll)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const stockOpen = event.target.closest('[data-stock-open]');
  if (stockOpen) return stockDetails(stockOpen.dataset.stockOpen);
  const stockBuy = event.target.closest('[data-stock-buy]');
  if (stockBuy) return buyForm(stockBuy.dataset.stockBuy);
  const bid = event.target.closest('[data-auction-bid]');
  if (bid) return sealedBidForm(bid.dataset.auctionBid);
  if (event.target.closest('[data-auction-outcomes]')) return auctionOutcomes();
  const capacity = event.target.closest('[data-capacity-detail]');
  if (capacity) return capacityDetail(capacity.dataset.capacityDetail);
  const inquiry = event.target.closest('[data-capacity-inquire]');
  if (inquiry) return capacityInquiryForm(inquiry.dataset.capacityInquire);
  const quoteButton = event.target.closest('[data-select-quote]');
  if (quoteButton) return reservationPreview(quoteButton.dataset.selectQuote);
  const trackButton = event.target.closest('[data-track-action]');
  if (trackButton) return deliveryAction(trackButton.dataset.trackAction);
  const action = event.target.closest('[data-trade-action]')?.dataset.tradeAction;
  if (!action) return;
  const actions = {
    startSplit: () => { scenario.readyQuantity = 0; scenario.factoryQuantity = 0; scenario.readyStatus = 'در انتظار خرید موجودی آماده'; scenario.factoryStatus = 'هنوز استعالم ساخت ارسال نشده'; scenario.events = []; renderTracker(); buyForm('ch30-fixed'); },
    listStock: sellerListingForm,
    listCapacity: () => capacityListingForm(),
    rfqRemainder: () => capacityInquiryForm('window-ch30', { quantity: Math.max(scenario.total - scenario.readyQuantity, 0), product: 'ساکشن‌تیوب CH30 · طول ۲ متر', destination: 'تهران', deadline: 'نیمهٔ دوم دی ۱۴۰۵' }),
    compareQuotes,
    alternateDate: alternateDateForm,
    createTempReservation: () => {
      const quantity = scenario.factoryQuantity || Math.max(scenario.total - scenario.readyQuantity, 20000);
      const window = capacityWindows.find((item) => item.id === 'window-ch30');
      if (scenario.reservation) return showToast('یک رزرو نمونهٔ فعال وجود دارد؛ ابتدا آن را آزاد یا قطعی کنید.');
      if (!window || quantity > window.capacity) return showToast('مقدار نمونه از ظرفیت این بازه بیشتر است؛ تاریخ جایگزین را انتخاب کنید.');
      scenario.reservation = { windowId: window.id, quantity, status: 'temporary', expiresAt: Date.now() + 30000, quoteId: scenario.selectedOffer };
      scenario.factoryStatus = 'رزرو موقت ظرفیت · ۳۰ ثانیه · نمونه';
      scenario.factoryDue = window.delivery;
      addEvent(`رزرو موقت ${faNumber(quantity)} عدد ظرفیت آغاز شد`, 'خریدار و کارخانه', 'تأیید یا آزادکردن ظرفیت پیش از پایان شمارش');
      renderMarketplace();
      showToast('رزرو موقت ۳۰ ثانیه‌ای فقط در همین مرورگر آغاز شد.');
    },
    confirmCapacityReservation: () => {
      const reservation = activeReservation();
      if (!reservation) { renderTracker(); return showToast('رزرو موقت منقضی شده است؛ ظرفیت نمایشی آزاد شد.'); }
      reservation.status = 'confirmed';
      reservation.expiresAt = null;
      scenario.factoryStatus = 'رزرو قطعی ظرفیت در نمونه؛ توافق واقعی ثبت نشده';
      addEvent('رزرو قطعی نمایشی شد؛ ظرفیت آزاد کاهش یافت', 'خریدار و کارخانه', 'تأیید مشخصات، قرارداد و شرایط پیش‌پرداخت بین طرفین');
      renderMarketplace();
      showToast('ظرفیت فقط در این نمونه و تا پایان نشست کم شد.');
    },
    cancelReservation: () => {
      if (!scenario.reservation) return showToast('رزروی برای آزادکردن وجود ندارد.');
      scenario.reservation = null;
      scenario.factoryStatus = 'رزرو نمونه آزاد شد';
      addEvent('ظرفیت رزروشده در نمونه آزاد شد', 'خریدار', 'در صورت نیاز، بازهٔ دیگری انتخاب شود');
      renderMarketplace();
      showToast('ظرفیت نمایشی آزاد شد؛ هیچ ظرفیت واقعی تغییر نکرد.');
    },
    guideBuyer: () => textGuide('buyer'),
    guideSeller: () => textGuide('seller'),
    reportMismatch: mismatchForm,
    orgJoin: orgJoinForm,
    terms: () => infoModal('terms'),
    privacy: () => infoModal('privacy'),
    adminDocReview: documentReturnForm,
    resubmitDocument: documentResubmissionForm,
    closeModal,
    saveDraft: () => showToast('پیش‌نویس فقط در همین صفحه است و ذخیره نشده است.'),
  };
  actions[action]?.();
}

function capacityListingForm() {
  openModal(`<div class="modal-kicker">FACTORY CAPACITY WINDOW · SAMPLE</div><h2 id="modalTitle">ثبت بازهٔ ظرفیت تولید</h2><p class="modal-lede">هر ظرفیت باید به محصول، مقدار و بازهٔ زمانی مشخص وصل شود.</p>${sampleWarning('فرم محلی است؛ بازه یا کارخانهٔ واقعی ثبت نمی‌شود.')}
    <form id="capacityListingForm"><div class="form-grid"><div class="field"><label for="capacityProduct">محصول و مدل *</label><input id="capacityProduct" required placeholder="ساکشن‌تیوب CH30"></div><div class="field"><label for="capacityIndustry">صنعت</label><select id="capacityIndustry"><option>تجهیزات پزشکی</option><option>بسته‌بندی پلیمری</option><option>صنایع دیگر</option></select></div><div class="field"><label for="capacityCategory">گروه محصول</label><input id="capacityCategory" placeholder="مصرفی پزشکی / ظرف پلیمری"></div><div class="field"><label for="capacitySpec">مشخصات فنی</label><input id="capacitySpec" placeholder="طول، ماده، گرید، تلرانس..."></div><div class="field"><label for="capacityQty">ظرفیت آزاد + واحد *</label><input id="capacityQty" required placeholder="۲۰٬۰۰۰ عدد"></div><div class="field"><label for="capacityMin">حداقل سفارش</label><input id="capacityMin" placeholder="۱۰٬۰۰۰ عدد"></div><div class="field"><label for="capacityStart">شروع تولید *</label><input id="capacityStart" type="date" required></div><div class="field"><label for="capacityEnd">پایان بازهٔ تولید *</label><input id="capacityEnd" type="date" required></div><div class="field"><label for="capacityDelivery">موعد تحویل *</label><input id="capacityDelivery" type="text" required placeholder="اوایل بهمن ۱۴۰۵"></div><div class="field"><label for="capacityMaterial">مسئول تأمین مواد</label><select id="capacityMaterial"><option>مواد با خریدار</option><option>مواد با کارخانه</option><option>قابل مذاکره</option></select></div><div class="field"><label for="capacityPacking">بسته‌بندی</label><input id="capacityPacking" placeholder="بسته‌بندی تکی / کارتن"></div><div class="field"><label for="capacityQc">کنترل کیفیت</label><input id="capacityQc" placeholder="معیار نمونه و پذیرش"></div><div class="field"><label for="capacityBrand">برند قابل پذیرش</label><select id="capacityBrand"><option>برند کارخانه و برند سفارش‌دهنده</option><option>فقط برند کارخانه</option><option>فقط برند سفارش‌دهنده پس از بازبینی</option></select></div><div class="field"><label for="capacityConfirmDate">آخرین تاریخ تأیید ظرفیت</label><input id="capacityConfirmDate" type="text" placeholder="تاریخ شمسی"></div><div class="field full"><label for="capacityAuth">مدرک اختیار معرفی ظرفیت</label><input id="capacityAuth" type="file"><small>در این نمونه فایل بارگذاری نمی‌شود.</small></div><div class="field full"><label class="check-label"><input type="checkbox" required> این بازه، دادهٔ نمونه است و در محصول واقعی پیش از انتشار بازبینی می‌شود.</label></div></div><div class="modal-actions"><button class="button button-dark" type="submit">پیش‌نمایش بازه</button><button class="button button-light" type="button" data-trade-action="closeModal">انصراف</button></div></form>`);
}

function handleSubmit(event) {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (form.id === 'stockBuyForm') {
    event.preventDefault();
    const item = stockListings.find((entry) => entry.id === form.dataset.item);
    const quantity = Number($('#buyQuantity').value);
    if (!item || !Number.isFinite(quantity) || quantity < item.minimum || quantity > item.quantity) return showToast('مقدار باید بین حداقل خرید و موجودی اعلام‌شده باشد.');
    if (item.id === 'ch30-fixed') {
      scenario.readyQuantity = quantity;
      scenario.unitPrice = item.unitPrice;
      scenario.readyStatus = 'در انتظار پیش‌فاکتور فروشنده · نمونه';
      scenario.readyDue = item.due;
      scenario.factoryQuantity = 0;
      scenario.factoryStatus = 'هنوز استعالم ساخت ارسال نشده';
      scenario.events = [{ date: '۱۴۰۵/۱۰/۰۸ · نمونه', label: `درخواست خرید ${faNumber(quantity)} عدد موجودی آماده پیش‌نمایش شد`, actor: 'خریدار', next: 'بررسی فاکتور فروشنده و ثبت نیاز مانده' }];
      renderTracker();
    }
    const remainder = item.id === 'ch30-fixed' ? Math.max(scenario.total - quantity, 0) : 0;
    formPreview('پیش‌نمایش خرید آماده است.', `<strong>${esc(item.product)} · ${faNumber(quantity)} ${esc(item.unit)}</strong><br>قیمت واحد: ${formatMoney(item.unitPrice)}<br>مبلغ کل نمونه: ${formatMoney(quantity * item.unitPrice)}<br>فاکتور واقعی را فروشنده صادر می‌کند؛ این نمونه پرداخت را پردازش نمی‌کند.${remainder ? `<br><br>مانده از نیاز مادر: <b>${faNumber(remainder)} عدد</b><br><button class="button button-dark" type="button" data-trade-action="rfqRemainder">استعلام ساخت برای ماندهٔ ${faNumber(remainder)}</button>` : ''}`);
    if (item.id === 'ch30-fixed') $('#orderTracking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (form.id === 'sealedBidForm') {
    event.preventDefault();
    const item = stockListings.find((entry) => entry.id === form.dataset.item);
    const amount = Number($('#bidQty').value);
    const price = Number($('#bidPrice').value);
    if (!item || amount < item.minimum || amount > item.quantity || price <= 0) return showToast('مقدار یا قیمت پیشنهاد را بازبینی کنید.');
    scenario.myBid = `${faNumber(amount)} عدد · ${formatMoney(price)} / واحد`;
    formPreview('پیشنهاد شما آمادهٔ پیش‌نمایش است.', `<strong>فقط پیشنهاد همین خریدار</strong>${esc(scenario.myBid)}<br>زمان ثبت: ۱۴۰۵/۱۰/۰۸ · نمونه<br>مهلت: ${esc(item.due)}<br>هیچ پیشنهاد رقیب یا کف محرمانه‌ای در نمای خریدار نمایش داده نمی‌شود.`);
    return;
  }
  if (form.id === 'capacityRfqForm') {
    event.preventDefault();
    const quantityText = $('#rfqQuantity').value.trim();
    scenario.factoryQuantity = parseLocalizedInteger(quantityText) || Math.max(scenario.total - scenario.readyQuantity, 0);
    scenario.factoryStatus = 'استعلام ارسال شد؛ منتظر پیشنهاد نمونه';
    scenario.factoryName = 'چند کارخانهٔ نمونه';
    scenario.factoryDue = $('#rfqDeadline').value;
    scenario.factoryRef = `RFQ-CH30-${faNumber(String(scenario.factoryQuantity).slice(-5))}`;
    addEvent(`استعلام ساخت ${faNumber(scenario.factoryQuantity)} عدد برای بازبینی پیش‌نمایش شد`, 'خریدار', 'مقایسهٔ پیشنهاد کارخانه‌ها');
    const brand = $('#rfqBrand').value === 'buyer' ? 'برند سفارش‌دهنده؛ نیازمند بررسی مدارک و مسئولیت برچسب' : 'برند کارخانه';
    renderTracker();
    formPreview('استعلام ساخت در حالت نمونه آماده است.', `<strong>${esc($('#rfqProduct').value)}</strong>مقدار: ${esc(quantityText)}<br>موعد: ${esc($('#rfqDeadline').value)} · مقصد: ${esc($('#rfqDestination').value)}<br>برند: ${esc(brand)}<br>شناسهٔ فرعی: ${esc(scenario.factoryRef)}<br>این RFQ به هیچ کارخانه‌ای ارسال نشد.<br><button class="button button-dark" type="button" data-trade-action="compareQuotes">مقایسهٔ پیشنهادهای نمونه</button>`);
    $('#orderTracking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (form.id === 'stockListingForm') {
    event.preventDefault();
    const auction = $('#stockType').value === 'auction';
    const summary = `<strong>${esc($('#stockProduct').value)} · ${esc($('#stockModel').value)}</strong>صنعت: ${esc($('#stockIndustry').selectedOptions[0].text)} / گروه: ${esc($('#stockCategory').value)}<br>مقدار: ${esc($('#stockQty').value)} · حداقل: ${esc($('#stockMin').value)}<br>محل: ${esc($('#stockCity').value)} · موعد: ${esc($('#stockDelivery').value)}<br>روش: ${auction ? 'حراج محرمانه' : 'قیمت قطعی'}${auction ? `<br><b>کف محرمانهٔ فروشنده: ${formatMoney($('#stockReserve').value)}</b><br>پایان حراج: ${esc($('#stockDeadline').value)}` : `<br>قیمت هر واحد: ${formatMoney($('#stockUnitPrice').value)}`}<br>شرایط حمل و تسویه: ${esc($('#stockShipping').value || 'توافق طرفین')}`;
    formPreview('خلاصهٔ آگهی پیش از بررسی', `${summary}<br><br><b>وضعیت نمونه: در صف بررسی کارشناس</b>`, 'این آگهی فقط در همین preview ساخته شد؛ ذخیره، انتشار یا ارسال مدرک انجام نشد.');
    return;
  }
  if (form.id === 'capacityListingForm') {
    event.preventDefault();
    const details = `<strong>${esc($('#capacityProduct').value)}</strong>صنعت / گروه: ${esc($('#capacityIndustry').value)} / ${esc($('#capacityCategory').value)}<br>مشخصات: ${esc($('#capacitySpec').value)}<br>ظرفیت: ${esc($('#capacityQty').value)} · حداقل: ${esc($('#capacityMin').value)}<br>بازه: ${esc($('#capacityStart').value)} تا ${esc($('#capacityEnd').value)}<br>تحویل: ${esc($('#capacityDelivery').value)} · مواد: ${esc($('#capacityMaterial').value)}<br>بسته‌بندی: ${esc($('#capacityPacking').value)} · کنترل کیفیت: ${esc($('#capacityQc').value)}<br>برند: ${esc($('#capacityBrand').value)}<br>آخرین تأیید: ${esc($('#capacityConfirmDate').value)}<br><b>وضعیت: پیش‌نمایش؛ بررسی واقعی انجام نشده</b>`;
    formPreview('بازهٔ ظرفیت برای بازبینی آماده است.', details);
    return;
  }
  if (form.id === 'orgForm') {
    event.preventDefault();
    const checkedRoles = [...form.querySelectorAll('input[type="checkbox"]:checked')].map((input) => input.parentElement.textContent.trim()).join('، ') || 'نقشی انتخاب نشده';
    formPreview('پیش‌نمایش سازمان', `<strong>${esc($('#orgName').value)}</strong>شناسهٔ نمایشی: ${esc($('#orgNationalId').value)}<br>فرد رابط: ${esc($('#orgContact').value || 'ثبت نشده')} · نقش: ${esc($('#orgRole').value)}<br>نقش‌های سازمان: ${esc(checkedRoles)}<br>حساب یا احراز واقعی ایجاد نشد.`);
    return;
  }
  if (form.id === 'mismatchForm') {
    event.preventDefault();
    addEvent(`مغایرت نمونه گزارش شد: ${$('#issueType').value}`, 'خریدار', 'بررسی و پاسخ فروشنده / کارخانه');
    formPreview('گزارش مغایرت آمادهٔ پیش‌نمایش است.', `<strong>${esc($('#issueRef').value)} · ${esc($('#issueType').value)}</strong>${esc($('#issueText').value)}<br>مسئول بعدی در مسیر نمونه: تیم پشتیبانی؛ گزارش واقعی ارسال نشده است.`);
    return;
  }
  if (form.id === 'deliveryEvidenceForm') {
    event.preventDefault();
    completeDeliveryAction(form.dataset.action, $('#deliveryEvidenceNote').value, $('#deliveryEvidenceFile').files[0]?.name || '');
    return;
  }
  if (form.id === 'docResubmitForm') {
    event.preventDefault();
    const fileName = $('#docReplacement').files[0]?.name || 'فایل انتخاب نشد';
    scenario.documentStatus = 'اصلاح و ارسال مجدد برای بازبینی · نمونه';
    formPreview('اصلاح و ارسال مجدد پیش‌نمایش شد.', `<strong>${esc(scenario.documentStatus)}</strong>علت بازگشت: ${esc(scenario.lastDocumentReason || 'مدرک نیازمند تکمیل است.')}<br>فایل: ${esc(fileName)}<br>مدیر باید نسخهٔ تازه را دوباره بررسی کند؛ چیزی ارسال یا ذخیره نشد.`);
    return;
  }
  if (form.id === 'docReturnForm') {
    event.preventDefault();
    scenario.lastDocumentReason = $('#docReason').value;
    openModal(`<div class="modal-kicker">DOCUMENT RETURN · SAMPLE</div><h2 id="modalTitle">مدرک برای اصلاح برگشت.</h2><div class="confirm-panel"><strong>علت اعلام‌شده به سازمان</strong>${esc(scenario.lastDocumentReason)}<br>وضعیت: بازگشت برای اصلاح · نمونه</div><div class="modal-actions"><button class="button button-dark" type="button" data-trade-action="resubmitDocument">نمایش «اصلاح و ارسال مجدد»</button><button class="button button-light" type="button" data-trade-action="closeModal">بستن</button></div>${sampleWarning()}`);
    return;
  }
  if (form.id === 'auctionOutcomeForm') {
    event.preventDefault();
    const messages = {
      winner: 'پیشنهاد معتبر برابر یا بالاتر از کف پذیرفته می‌شود؛ خریدار برنده برای تأیید سفارش اقدام می‌کند.',
      'no-winner': 'هیچ پیشنهاد معتبری به کف محرمانه نرسید؛ حراج بدون برنده بسته می‌شود.',
      tie: 'در تساوی قیمت، پیشنهاد با زمان ثبت زودتر برنده است.',
      withdraw: 'خریدار برنده انصراف داده است؛ فروشنده طبق قواعد از پیش اعلام‌شده دربارهٔ پیشنهاد بعدی تصمیم می‌گیرد.',
    };
    $('#auctionOutcomeResult').innerHTML = `<div class="confirm-panel"><strong>نتیجهٔ حالت نمونه</strong>${esc(messages[$('#auctionOutcome').value])}</div>`;
    return;
  }
  if (form.id === 'alternateDateForm') {
    event.preventDefault();
    formPreview('درخواست تاریخ جایگزین آماده است.', `<strong>${esc($('#alternateDate').value)}</strong>موعد تحویل: ${esc($('#alternateDelivery').value)}<br>${esc($('#alternateReason').value)}<br>کارخانه در نسخهٔ واقعی باید بازه را تأیید کند.`);
  }
}

setInterval(() => {
  const hadReservation = Boolean(scenario.reservation);
  const reservation = activeReservation();
  if (hadReservation && !reservation) {
    renderTracker();
    renderMarketplace();
  } else if (reservation?.status === 'temporary') {
    const seconds = Math.max(0, Math.ceil((reservation.expiresAt - Date.now()) / 1000));
    document.querySelectorAll('[data-reservation-countdown]').forEach((node) => { node.textContent = `${faNumber(seconds)} ثانیه تا پایان`; });
  }
}, 1000);

$('#brandSwitch')?.addEventListener('change', (event) => updateBrand(event.target.value));
$('#marketSearch')?.addEventListener('input', renderMarketplace);
$('#marketSearchButton')?.addEventListener('click', () => {
  renderMarketplace();
  $('#readyMarket')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
['readyIndustryFilter', 'readyCategoryFilter', 'readyMethodFilter', 'readyModelFilter', 'readyProvinceFilter', 'readyQuantityFilter', 'readyShelfLifeFilter'].forEach((id) => $(`#${id}`)?.addEventListener('change', renderMarketplace));
const readyFilterPanel = $('#readyFilterPanel');
const mobileReadyFilters = window.matchMedia('(max-width: 700px)');
if (readyFilterPanel) {
  readyFilterPanel.open = !mobileReadyFilters.matches;
  mobileReadyFilters.addEventListener('change', (event) => { readyFilterPanel.open = !event.matches; });
}
$('#clearReadyFilters')?.addEventListener('click', () => {
  ['readyIndustryFilter', 'readyCategoryFilter', 'readyMethodFilter', 'readyModelFilter', 'readyProvinceFilter', 'readyQuantityFilter', 'readyShelfLifeFilter'].forEach((id) => { const control = $(`#${id}`); if (control) control.value = 'all'; });
  if ($('#marketSearch')) $('#marketSearch').value = '';
  renderMarketplace();
});
$('#offerCta')?.addEventListener('click', () => openModal(`<div class="modal-kicker">PUBLISH AN OFFER · SAMPLE</div><h2 id="modalTitle">چه چیزی برای عرضه دارید؟</h2><p class="modal-lede">یک مسیر را انتخاب کنید؛ هیچ عرضهٔ واقعی ثبت نمی‌شود.</p><div class="choice-grid"><button type="button" data-trade-action="listStock"><b>محمولهٔ آماده دارم</b><span>قیمت قطعی یا حراج محرمانه</span></button><button type="button" data-trade-action="listCapacity"><b>ظرفیت تولید دارم</b><span>تعریف محصول، مقدار و پنجرهٔ زمانی</span></button></div>${sampleWarning()}`));
$('#supplierJoin')?.addEventListener('click', orgJoinForm);
document.addEventListener('click', handleClick);
document.addEventListener('submit', handleSubmit);
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-trade-action="resubmitDocument"]');
  if (button) scenario.lastDocumentReason = scenario.lastDocumentReason || 'مدرک باید خوانا و کامل باشد.';
});
modalBackdrop?.addEventListener('click', (event) => { if (event.target === modalBackdrop) closeModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });

renderMarketplace();
renderTracker();
updateBrand('joorchin');
