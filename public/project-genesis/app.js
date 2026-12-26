const faDigits = "۰۱۲۳۴۵۶۷۸۹";
const fa = (value) => String(value).replace(/\d/g, (d) => faDigits[d]);
const money = (value) => fa(Number(value).toLocaleString("en-US"));
const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

const offers = [
  { id: "OF-A", supplier: "آبادیس مد", partner: true, product: "سرنگ استریل ۱۰ میلی‌لیتر", category: "syringe", stock: 50000, price: 4200, moq: 5000, lot: "AB-2411", expiry: "۱۴۰۶/۰۸", city: "تهران", lead: "۳ روز", license: "مجوز نمونه معتبر", storage: "۱۵ تا ۲۵ درجه" },
  { id: "OF-B", supplier: "تأمین‌کنندهٔ نمونهٔ ب", partner: false, product: "سرنگ استریل ۱۰ میلی‌لیتر", category: "syringe", stock: 120000, price: 3900, moq: 10000, lot: "B-2409", expiry: "۱۴۰۶/۰۴", city: "البرز", lead: "۵ روز", license: "مجوز نمونه معتبر", storage: "۱۵ تا ۲۵ درجه" },
  { id: "OF-C", supplier: "تأمین‌کنندهٔ نمونهٔ ج", partner: false, product: "سرنگ استریل ۱۰ میلی‌لیتر", category: "syringe", stock: 30000, price: 4050, moq: 3000, lot: "C-2410", expiry: "۱۴۰۶/۱۱", city: "اصفهان", lead: "۴ روز", license: "مجوز نمونه در صف بازبینی", storage: "۱۵ تا ۲۵ درجه" },
  { id: "OF-G", supplier: "تولیدکنندهٔ نمونهٔ دستکش", partner: false, product: "دستکش نیتریل معاینه", category: "glove", stock: 80000, price: 1850, moq: 2000, lot: "GL-118", expiry: "۱۴۰۷/۰۲", city: "تهران", lead: "۲ روز", license: "مجوز نمونه معتبر", storage: "خشک و دور از نور" },
  { id: "OF-Z", supplier: "کارخانهٔ نمونهٔ گاز", partner: false, product: "گاز استریل ۱۰×۱۰", category: "gauze", stock: 42000, price: 920, moq: 1000, lot: "GZ-77", expiry: "۱۴۰۶/۰۶", city: "البرز", lead: "۳ روز", license: "مجوز نمونه معتبر", storage: "استریل، بستهٔ سالم" },
];

const surplus = [
  { id: "SX-12", owner: "انبار نمونهٔ شمال", product: "سرنگ استریل ۵ میلی‌لیتر", lot: "SX-512", qty: 18000, expiry: "۱۴۰۵/۱۲", storage: "۱۵ تا ۲۵ درجه", price: 3100, city: "تهران", risk: "انقضای نزدیک‌تر؛ نیازمند تأیید کیفیت" },
  { id: "SX-18", owner: "پخش نمونهٔ البرز", product: "ست سرم", lot: "ST-204", qty: 6400, expiry: "۱۴۰۶/۰۹", storage: "دور از رطوبت", price: 7600, city: "البرز", risk: "بستهٔ سالم؛ مجوز فروش باید بازبینی شود" },
  { id: "SX-21", owner: "انبار نمونهٔ مرکزی", product: "دستکش لاتکس", lot: "LX-090", qty: 22000, expiry: "۱۴۰۶/۰۳", storage: "خشک", price: 1400, city: "اصفهان", risk: "مازاد اعلام‌شده؛ موجودی فیزیکی هنوز تطبیق نشده" },
];

const capacity = [
  { id: "CP-01", factory: "کارخانهٔ نمونهٔ تزریق", product: "سرنگ ۱۰ میلی‌لیتر", window: "نیمهٔ دوم دی ۱۴۰۵", total: 80000, reserved: 20000, free: 60000, material: "با کارخانه", qc: "نمونه و آزمون پذیرش" },
  { id: "CP-02", factory: "کارخانهٔ نمونهٔ بسته‌بندی", product: "ست پانسمان", window: "هفتهٔ اول بهمن ۱۴۰۵", total: 30000, reserved: 8000, free: 22000, material: "با خریدار", qc: "بازرسی بسته" },
  { id: "CP-03", factory: "کارخانهٔ نمونهٔ پلیمر", product: "رابط سرم", window: "نیمهٔ دوم بهمن ۱۴۰۵", total: 45000, reserved: 0, free: 45000, material: "در مذاکره", qc: "تأیید نمونهٔ اولیه" },
];

const openRequests = [
  { id: "RFQ-2401", product: "سرنگ استریل ۱۰ میلی‌لیتر", qty: "۶۰٬۰۰۰ عدد", due: "تا ۱۰ روز", city: "تهران", note: "خرید تکراری · مشخصات و مجوز الزامی" },
  { id: "RFQ-2394", product: "دستکش نیتریل معاینه", qty: "۲۰٬۰۰۰ عدد", due: "تا ۷ روز", city: "اصفهان", note: "سایز متوسط · تحویل یکجا" },
  { id: "RFQ-2388", product: "گاز استریل ۱۰×۱۰", qty: "۱۲٬۰۰۰ بسته", due: "تا ۱۴ روز", city: "البرز", note: "بستهٔ استریل · سری ساخت لازم" },
];

const roles = {
  hospital: {
    name: "بیمارستان نمونهٔ تهران",
    user: "کارشناس خرید",
    title: "بیمارستان / خریدار",
    nav: [["overview", "نمای کلی"], ["requests", "درخواست‌ها"], ["quotes", "مقایسهٔ پیشنهاد"], ["approvals", "تأیید خرید"], ["orders", "سفارش و رسید"], ["ai", "پیشنهاد هوشمند"]],
  },
  supplier: {
    name: "کارخانهٔ نمونه",
    user: "مدیر فروش",
    title: "کارخانه / تأمین‌کننده",
    nav: [["overview", "نمای کلی"], ["catalog", "کاتالوگ و قیمت"], ["lots", "سری ساخت و انبار"], ["surplus", "موجودی مازاد"], ["capacity", "ظرفیت تولید"], ["rfqs", "استعلام و سفارش"], ["import", "ورود ERP / Excel"]],
  },
  admin: {
    name: "مدیریت سکو",
    user: "مدیر نمونه",
    title: "مدیر سکو",
    nav: [["overview", "سلامت بازار"], ["orgs", "سازمان‌ها"], ["compliance", "انطباق و مجوز"], ["orders", "سفارش‌های پرریسک"], ["access", "دسترسی و سابقه"]],
  },
  logistics: {
    name: "میز لجستیک",
    user: "هماهنگ‌کنندهٔ حمل",
    title: "لجستیک",
    nav: [["overview", "نمای حمل"], ["shipments", "محموله‌ها"], ["storage", "شرایط نگهداری"], ["exceptions", "مغایرت حمل"]],
  },
  finance: {
    name: "میز مالی",
    user: "کارشناس مالی",
    title: "مالی",
    nav: [["overview", "نمای مالی"], ["invoices", "فاکتور و مطالبات"], ["settlement", "تسویهٔ مستقیم"], ["savings", "هزینهٔ کل تأمین"]],
  },
  compliance: {
    name: "میز کیفیت",
    user: "بازبین مجوز",
    title: "انطباق و کیفیت",
    nav: [["overview", "صف کیفیت"], ["licenses", "مجوزها"], ["lots", "بچ و فراخوان"], ["returns", "مرجوعی"]],
  },
};

const state = {
  role: null,
  tab: "overview",
  journey: "idle",
  selectedQuote: null,
  approved: false,
  shipped: false,
  received: false,
  mismatch: false,
  importStage: "idle",
  publishedLots: false,
  licenseReturned: false,
  licenseResubmitted: false,
  aiDecision: null,
  query: "",
};

const $ = (sel) => document.querySelector(sel);

function toast(message) {
  const node = $("#toast");
  node.textContent = message;
  node.classList.remove("hidden");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => node.classList.add("hidden"), 2200);
}
function clearToast() {
  clearTimeout(toast.timer);
  $("#toast").classList.add("hidden");
}
function closeMenu() {
  $("#mainNav").classList.remove("open");
  $("#mobileMenu").setAttribute("aria-expanded", "false");
}

function openModal(html) {
  $("#modalContent").innerHTML = html;
  $("#modalBackdrop").classList.remove("hidden");
}
function closeModal() {
  $("#modalBackdrop").classList.add("hidden");
}

function offerCard(item) {
  return `<article class="card">
    <div class="card-art"><span>${esc(item.category === "syringe" ? "مصرفی پزشکی" : item.category === "glove" ? "حفاظت فردی" : "پانسمان")}</span><span>${esc(item.lot)}</span></div>
    <span class="sample">دادهٔ نمونه</span>
    <h3>${esc(item.product)}</h3>
    <p>${esc(item.supplier)}${item.partner ? " · شریک صنعتی پیشنهادی، بدون اولویت رتبه‌بندی" : ""}</p>
    <div class="facts">
      <span><small>موجودی</small><b>${money(item.stock)} عدد</b></span>
      <span><small>قیمت واحد</small><b>${money(item.price)} تومان</b></span>
      <span><small>سری / انقضا</small><b>${esc(item.lot)} · ${esc(item.expiry)}</b></span>
      <span><small>حداقل سفارش</small><b>${money(item.moq)}</b></span>
      <span><small>موعد</small><b>${esc(item.lead)}</b></span>
    </div>
    <div class="card-foot"><span class="tag">${esc(item.city)}</span><button class="button button-outline button-small" type="button" data-offer="${item.id}">جزئیات و استعلام</button></div>
  </article>`;
}

function renderOffers() {
  const category = $("#offerCategory").value;
  const city = $("#offerCity").value;
  const q = state.query.trim();
  const filtered = offers.filter((item) => {
    const text = `${item.product} ${item.supplier} ${item.lot} ${item.city}`;
    const queryOk = !q || text.includes(q) || (q.includes("سرنگ") && item.product.includes("سرنگ"));
    return queryOk && (category === "all" || item.category === category) && (city === "all" || item.city === city);
  });
  $("#offerGrid").innerHTML = filtered.length ? filtered.map(offerCard).join("") : `<p>موردی با این فیلتر پیدا نشد.</p>`;
}

function renderHomeLists() {
  renderOffers();
  $("#surplusGrid").innerHTML = surplus.map((item) => `<article class="card">
    <div class="card-art"><span>مازاد انبار</span><span>${esc(item.lot)}</span></div>
    <span class="sample">مازاد نمونه</span>
    <h3>${esc(item.product)}</h3>
    <p>${esc(item.owner)} · ${esc(item.city)}</p>
    <div class="facts">
      <span><small>مقدار</small><b>${money(item.qty)}</b></span>
      <span><small>قیمت واحد</small><b>${money(item.price)} تومان</b></span>
      <span><small>سری / انقضا</small><b>${esc(item.lot)} · ${esc(item.expiry)}</b></span>
      <span><small>نگهداری</small><b>${esc(item.storage)}</b></span>
    </div>
    <p>${esc(item.risk)}</p>
    <button class="button button-outline button-small" type="button" data-surplus="${item.id}">بررسی خرید مازاد</button>
  </article>`).join("");
  $("#capacityGrid").innerHTML = capacity.map((item) => `<article class="card">
    <div class="card-art"><span>ظرفیت تولید</span><span>${esc(item.id)}</span></div>
    <span class="sample">ظرفیت نمونه · اولویت سوم</span>
    <h3>${esc(item.product)}</h3>
    <p>${esc(item.factory)} · ${esc(item.window)}</p>
    <div class="facts">
      <span><small>کل</small><b>${money(item.total)}</b></span>
      <span><small>آزاد</small><b>${money(item.free)}</b></span>
      <span><small>مواد</small><b>${esc(item.material)}</b></span>
      <span><small>کنترل کیفیت</small><b>${esc(item.qc)}</b></span>
    </div>
    <button class="button button-outline button-small" type="button" data-capacity="${item.id}">استعلام ظرفیت</button>
  </article>`).join("");
  $("#requestGrid").innerHTML = openRequests.map((item) => `<article class="card">
    <div class="card-art"><span>نیاز بیمارستان</span><span>${esc(item.id)}</span></div>
    <span class="sample">${esc(item.id)}</span>
    <h3>${esc(item.product)}</h3>
    <p>خریدار تا تأیید سفارش پنهان است · ${esc(item.city)}</p>
    <div class="facts">
      <span><small>مقدار</small><b>${esc(item.qty)}</b></span>
      <span><small>موعد</small><b>${esc(item.due)}</b></span>
    </div>
    <p>${esc(item.note)}</p>
    <button class="button button-outline button-small" type="button" data-request="${item.id}">مشاهدهٔ درخواست</button>
  </article>`).join("");
  $("#roleGrid").innerHTML = Object.entries(roles).map(([key, role]) => `<article class="card">
    <span class="sample">ورود نمایشی</span>
    <h3>${esc(role.title)}</h3>
    <p>${esc(role.name)}</p>
    <button class="button button-dark button-small" type="button" data-role="${key}">باز کردن داشبورد</button>
  </article>`).join("");
}

function loginModal() {
  openModal(`<h2 id="modalTitle">ورود نمایشی به داشبورد</h2>
    <p class="note">این ورود احراز هویت نیست. رمز واقعی وجود ندارد و هیچ حسابی ساخته نمی‌شود. نقش را انتخاب کنید.</p>
    <div class="card-grid">${Object.entries(roles).map(([key, role]) => `<button class="card" type="button" data-role="${key}"><b>${esc(role.title)}</b><span>${esc(role.name)}</span></button>`).join("")}</div>`);
}

function rfqModal(prefill) {
  openModal(`<h2 id="modalTitle">ثبت نیاز بیمارستان</h2>
    <p class="note">فرم فقط در همین نشست می‌ماند و به تأمین‌کننده ارسال نمی‌شود.</p>
    <form id="rfqForm" class="form-grid">
      <div class="field full"><label for="rfqProduct">کالا و مشخصات</label><input id="rfqProduct" value="${esc(prefill || "سرنگ استریل ۱۰ میلی‌لیتر")}" required></div>
      <div class="field"><label for="rfqQty">مقدار</label><input id="rfqQty" value="۶۰۰۰۰" required></div>
      <div class="field"><label for="rfqDue">موعد</label><input id="rfqDue" value="۱۰ روز" required></div>
      <div class="field full"><label for="rfqNote">الزام کیفیت</label><textarea id="rfqNote">مجوز معتبر، سری ساخت، تاریخ انقضا و شرایط نگهداری</textarea></div>
      <div class="field full"><button class="button button-dark" type="submit">ثبت درخواست نمونه</button></div>
    </form>`);
}

function offerModal(id) {
  const item = offers.find((row) => row.id === id);
  openModal(`<h2 id="modalTitle">${esc(item.product)}</h2>
    <p>${esc(item.supplier)}</p>
    <div class="facts">
      <span><small>موجودی قابل عرضه</small><b>${money(item.stock)} عدد</b></span>
      <span><small>قیمت واحد نمونه</small><b>${money(item.price)} تومان</b></span>
      <span><small>سری ساخت</small><b>${esc(item.lot)}</b></span>
      <span><small>انقضا</small><b>${esc(item.expiry)}</b></span>
      <span><small>نگهداری</small><b>${esc(item.storage)}</b></span>
      <span><small>مجوز</small><b>${esc(item.license)}</b></span>
    </div>
    <p class="note">تطبیق پزشکی نیازمند مشخصات، مجوز، بچ، انقضا و تأیید انسانی است. جایگزین خودکار پیشنهاد نمی‌شود. تماس فروشنده تا تأیید سفارش پنهان است.</p>
    <div class="actions">
      <button class="button button-dark" type="button" data-open="rfq">استعلام برای این کالا</button>
      <button class="button button-outline" type="button" data-action="startJourney">دیدن مسیر مقایسه</button>
    </div>`);
}

function enterRole(role, tab) {
  state.role = role;
  state.tab = tab || "overview";
  closeModal();
  closeMenu();
  clearToast();
  document.body.classList.add("dash-mode");
  $("#dashboard").classList.remove("hidden");
  renderDashboard();
  window.scrollTo(0, 0);
}

function leaveRole() {
  state.role = null;
  clearToast();
  document.body.classList.remove("dash-mode");
  $("#dashboard").classList.add("hidden");
}

function kpi(items) {
  return `<div class="kpis">${items.map(([label, value, note]) => `<div class="kpi"><span>${label}</span><b>${value}</b><span>${note}</span></div>`).join("")}</div>`;
}

function table(headers, rows) {
  return `<div class="table-wrap"><table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function quoteCards() {
  const qty = 60000;
  return `<div class="quote-grid">${offers.filter((item) => item.category === "syringe").map((item) => {
    const cover = Math.min(item.stock, qty);
    const total = cover * item.price;
    const short = qty - cover;
    return `<article class="card">
      <span class="sample">${esc(item.id)}</span>
      <h3>${esc(item.supplier)}</h3>
      <p>${item.partner ? "شریک پیشنهادی؛ در رتبه‌بندی ترجیح داده نمی‌شود." : "تأمین‌کنندهٔ نمونه"}</p>
      <div class="facts">
        <span><small>قیمت واحد</small><b>${money(item.price)}</b></span>
        <span><small>قابل تأمین از این سری</small><b>${money(cover)}</b></span>
        <span><small>مبلغ نمونه</small><b>${money(total)}</b></span>
        <span><small>کسری نسبت به ۶۰٬۰۰۰</small><b>${money(Math.max(short, 0))}</b></span>
        <span><small>سری / انقضا</small><b>${esc(item.lot)} · ${esc(item.expiry)}</b></span>
        <span><small>موعد</small><b>${esc(item.lead)}</b></span>
      </div>
      <button class="button button-outline button-small" type="button" data-quote="${item.id}">انتخاب برای تأیید انسانی</button>
    </article>`;
  }).join("")}</div>`;
}

function journeyBar() {
  const steps = [
    ["requested", "ثبت نیاز"],
    ["quoted", "مقایسه"],
    ["approved", "تأیید انسان"],
    ["fulfilled", "آمادگی ارسال"],
    ["shipped", "حمل"],
    ["received", "رسید"],
  ];
  const order = ["idle", "started", "requested", "quoted", "approved", "fulfilled", "shipped", "received"];
  const current = state.received ? "received" : state.shipped ? "shipped" : state.journey;
  const idx = Math.max(order.indexOf(current), 0);
  return `<div class="journey">${steps.map(([key, label]) => {
    const stepIdx = order.indexOf(key);
    const cls = stepIdx < idx || (key === "received" && state.received) ? "done" : stepIdx === idx ? "now" : "";
    return `<span class="${cls}">${label}</span>`;
  }).join("")}</div>`;
}

function hospitalView(tab) {
  if (tab === "requests") {
    return `<h1>درخواست‌های خرید</h1><p>گردش: ثبت نیاز، استعلام، مقایسه، تأیید، سفارش، تحویل.</p>
      ${table(["شناسه", "کالا", "مقدار", "وضعیت"], [
        ["RFQ-2401", "سرنگ استریل ۱۰ میلی‌لیتر", "۶۰٬۰۰۰", state.journey === "idle" ? "پیش‌نویس نمونه" : "در جریان نمونه"],
        ["RFQ-2394", "دستکش نیتریل", "۲۰٬۰۰۰", "منتظر پیشنهاد"],
      ])}
      <div class="actions"><button class="button button-dark" type="button" data-open="rfq">ثبت درخواست تازه</button><button class="button button-outline" type="button" data-tab="quotes">رفتن به مقایسه</button></div>`;
  }
  if (tab === "quotes") {
    return `<h1>مقایسهٔ پیشنهادها</h1>
      <p class="note">پیشنهاد هوشمند: تأمین‌کنندهٔ ب کمترین قیمت واحد را دارد و موجودی ۶۰٬۰۰۰ را پوشش می‌دهد. آبادیس با وجود شریک پیشنهادی بودن، اولویت رتبه‌بندی ندارد. این فقط پیشنهاد است.</p>
      ${quoteCards()}
      <p>انتخاب شما: ${state.selectedQuote ? esc(state.selectedQuote) : "هنوز انتخاب نشده"}</p>`;
  }
  if (tab === "approvals") {
    return `<h1>تأیید مسئول خرید</h1>
      <p>مسئول خرید یا مالی باید بودجه و انتخاب را مستند کند. بدون این تأیید، سفارش نمونه ساخته نمی‌شود.</p>
      ${table(["مرحله", "نقش", "خروجی"], [
        ["ثبت نیاز", "انبار / واحد درمانی", "کالا، مقدار، مشخصات، موعد"],
        ["استعلام", "کارشناس خرید", "پیشنهادهای قابل مقایسه"],
        ["تأیید", "مسئول خرید / مالی", state.approved ? "انتخاب مستند شد" : "در انتظار تصمیم انسان"],
        ["تحویل", "انبار بیمارستان", state.received ? "رسید ثبت شد" : "پس از ارسال"],
      ])}
      <div class="actions">
        <button class="button button-dark" type="button" data-action="approve" ${state.selectedQuote ? "" : "disabled"}>تأیید انسانی انتخاب</button>
        <button class="button button-outline" type="button" data-tab="quotes">بازگشت به مقایسه</button>
      </div>`;
  }
  if (tab === "orders") {
    return `<h1>سفارش و رسید انبار</h1>
      ${table(["سفارش", "وضعیت", "اقدام بعدی"], [
        ["PO-2401", state.approved ? (state.received ? "رسید ثبت شد" : state.shipped ? "در مسیر" : "تأیید شده · منتظر تأمین") : "هنوز تأیید نشده", state.received ? "بسته" : "پیگیری"],
      ])}
      <div class="actions">
        <button class="button button-dark" type="button" data-action="receive" ${state.shipped ? "" : "disabled"}>ثبت رسید و بچ</button>
        <button class="button button-outline" type="button" data-action="mismatch">اعلام مغایرت نمونه</button>
      </div>
      ${state.mismatch ? `<p class="note">مغایرت نمونه ثبت شد: مقدار یا سری ساخت نیاز به بررسی کیفیت دارد.</p>` : ""}`;
  }
  if (tab === "ai") {
    return `<h1>پیشنهاد هوشمند با تأیید انسان</h1>
      <p class="note">هوش مصنوعی نام کالا را به کاتالوگ استاندارد وصل می‌کند و تأمین‌کننده را بر اساس قیمت، موجودی، موعد و اعتبار مجوز رتبه‌بندی می‌کند. تصمیم نهایی با کارشناس خرید است.</p>
      ${table(["پیشنهاد", "اطمینان نمونه", "کنترل"], [
        ["نگاشت «سرنگ ۱۰ سی‌سی» به سرنگ استریل ۱۰ میلی‌لیتر", "بالا", "تأیید مشخصات پزشکی"],
        ["رتبهٔ اول هزینه: تأمین‌کنندهٔ ب", "متوسط", "بدون ترجیح آبادیس"],
        ["هشدار مجوز تأمین‌کنندهٔ ج", "نیازمند بازبینی", "انتشار خودکار ممنوع"],
      ])}
      <div class="actions">
        <button class="button button-dark" type="button" data-action="aiAccept">پذیرش پیشنهاد برای بررسی</button>
        <button class="button button-outline" type="button" data-action="aiReject">رد پیشنهاد</button>
      </div>
      <p>${state.aiDecision ? "تصمیم ثبت‌شده: " + esc(state.aiDecision) : "هنوز تصمیمی ثبت نشده است."}</p>`;
  }
  return `<h1>داشبورد خرید بیمارستان</h1>
    <p>اعداد نمایشی‌اند. صرفه‌جویی فرضی ۱۴٪ فقط برای آشنایی با شاخص است.</p>
    ${journeyBar()}
    ${kpi([["درخواست‌ها", "۲۴", "نمونه"], ["در انتظار تأیید", state.approved ? "۵" : "۶", "نیازمند انسان"], ["در مسیر", state.shipped && !state.received ? "۱۳" : "۱۲", "حمل نمونه"], ["صرفه‌جویی فرضی", "۱۴٪", "غیرقطعی"]])}
    <div class="task-list">
      <button type="button" data-tab="quotes"><b>مقایسهٔ پیشنهاد سرنگ ۱۰ میلی‌لیتر</b><small>۶۰٬۰۰۰ عدد · سه پیشنهاد نمونه · آبادیس اولویت رتبه‌بندی ندارد</small></button>
      <button type="button" data-tab="approvals"><b>تأیید مسئول خرید</b><small>${state.approved ? "انتخاب مستند شد" : "بدون تأیید انسان سفارشی ساخته نمی‌شود"}</small></button>
      <button type="button" data-tab="orders"><b>رسید انبار و کنترل بچ</b><small>${state.received ? "رسید ثبت شد" : "پس از ارسال، سری ساخت را ثبت کنید"}</small></button>
      <button type="button" data-tab="ai"><b>پیشنهاد هوشمند</b><small>فقط پیشنهاد؛ تصمیم با کارشناس خرید</small></button>
    </div>`;
}

function supplierView(tab) {
  if (tab === "catalog") {
    return `<h1>کاتالوگ و قیمت پلکانی</h1>${table(["کالا", "قیمت پایه", "پلکان نمونه", "حداقل"], offers.slice(0, 3).map((item) => [item.product + " · " + item.supplier, money(item.price), "بیش از ۵۰٬۰۰۰: ۲٪ کمتر، نمونه", money(item.moq)]))}`;
  }
  if (tab === "lots") {
    return `<h1>انبار، سری ساخت و انقضا</h1>
      <p>موجودی قابل عرضه = موجودی فیزیکی منهای رزرو. سری نزدیک به انقضا جدا نمایش داده می‌شود.</p>
      ${table(["سری", "کالا", "موجودی", "رزرو", "انقضا", "وضعیت"], [
        ["B-2409", "سرنگ ۱۰ میلی‌لیتر", "۱۲۰٬۰۰۰", state.approved && state.selectedQuote === "OF-B" ? "۶۰٬۰۰۰" : "۰", "۱۴۰۶/۰۴", "قابل عرضه"],
        ["AB-2411", "سرنگ ۱۰ میلی‌لیتر", "۵۰٬۰۰۰", "۰", "۱۴۰۶/۰۸", "قابل عرضه"],
        ["SX-512", "سرنگ ۵ میلی‌لیتر", "۱۸٬۰۰۰", "۰", "۱۴۰۵/۱۲", "نزدیک انقضا"],
        ...(state.publishedLots ? [["XL-901", "گاز استریل · ورود Excel", "۹٬۰۰۰", "۰", "۱۴۰۶/۱۰", "منتشرشده پس از تأیید"]] : []),
      ])}`;
  }
  if (tab === "surplus") {
    return `<h1>موجودی مازاد</h1>${table(["آگهی", "کالا", "مقدار", "شرط"], surplus.map((item) => [item.id, item.product, money(item.qty), item.risk]))}`;
  }
  if (tab === "capacity") {
    return `<h1>ظرفیت خالی تولید</h1><p>این مسیر پس از خرید مستقیم فعال می‌شود.</p>${table(["بازه", "محصول", "آزاد", "کنترل کیفیت"], capacity.map((item) => [item.window, item.product, money(item.free), item.qc]))}`;
  }
  if (tab === "rfqs") {
    return `<h1>استعلام و سفارش</h1>
      ${table(["شناسه", "نیاز", "وضعیت"], [["RFQ-2401", "سرنگ ۱۰ میلی‌لیتر · ۶۰٬۰۰۰", state.approved ? "سفارش نمونه ساخته شد" : "منتظر انتخاب خریدار"]])}
      <div class="actions"><button class="button button-dark" type="button" data-action="fulfill" ${state.approved ? "" : "disabled"}>اعلام آمادگی ارسال</button></div>`;
  }
  if (tab === "import") {
    const stage = state.importStage;
    return `<h1>ورود نمایشی ERP / Excel</h1>
      <p class="note">فایل واقعی خوانده نمی‌شود. ردیف‌های نمونه در صف موقت می‌مانند تا انسان انتشار را تأیید کند.</p>
      ${table(["ردیف", "نام فروشنده", "نگاشت پیشنهادی", "اعتبار"], [
        ["۱", "سرنگ ۱۰ سی سی استریل", "سرنگ استریل ۱۰ میلی‌لیتر", "قابل قبول"],
        ["۲", "گاز ۱۰ در ۱۰", "گاز استریل ۱۰×۱۰", "نیازمند تأیید مشخصات"],
        ["۳", "دستکش", "نامشخص", "قرنطینه · مشخصات ناقص"],
      ])}
      <p>وضعیت صف: ${esc(stage)}</p>
      <div class="actions">
        <button class="button button-outline" type="button" data-action="importLoad">بارگذاری فایل نمونه</button>
        <button class="button button-outline" type="button" data-action="importValidate">اعتبارسنجی</button>
        <button class="button button-dark" type="button" data-action="importPublish" ${state.importStage.includes("اعتبارسنجی") ? "" : "disabled"}>تأیید انسانی و انتشار</button>
      </div>`;
  }
  return `<h1>داشبورد کارخانه و تأمین‌کننده</h1>
    ${kpi([["موجودی قابل عرضه", "۲۰۰٬۰۰۰", "سه سری سرنگ نمونه"], ["استعلام باز", "۳", "بدون افشای هویت خریدار"], ["سفارش فعال", state.approved ? "۱" : "۰", "پس از تأیید خریدار"], ["ردیف قرنطینه", "۱", "ورود Excel"]])}
    <div class="task-list">
      <button type="button" data-tab="rfqs"><b>پاسخ به RFQ-2401</b><small>سرنگ استریل ۱۰ میلی‌لیتر · هویت خریدار پنهان</small></button>
      <button type="button" data-tab="lots"><b>به‌روزرسانی سری ساخت و انقضا</b><small>موجودی قابل عرضه پس از کسر رزرو</small></button>
      <button type="button" data-tab="import"><b>ورود Excel / ERP</b><small>صف موقت، قرنطینه، انتشار فقط با تأیید انسان</small></button>
      <button type="button" data-tab="capacity"><b>اعلام ظرفیت آزاد</b><small>اولویت سوم، پس از خرید مستقیم</small></button>
    </div>`;
}

function adminView(tab) {
  if (tab === "orgs") {
    return `<h1>سازمان‌ها</h1>${table(["سازمان", "نقش", "وضعیت"], [["بیمارستان نمونهٔ تهران", "خریدار", "ثبت پایه"], ["تأمین‌کنندهٔ نمونهٔ ب", "فروشنده", "مدارک در صف"], ["آبادیس مد", "شریک صنعتی پیشنهادی", "بدون دسترسی ترجیحی"]])}`;
  }
  if (tab === "compliance") {
    return `<h1>انطباق و مجوز</h1>
      <p>مدرک منقضی یا ناقص باید با دلیل برگردد. نشان تأیید واقعی صادر نمی‌شود.</p>
      ${table(["پرونده", "مدرک", "وضعیت"],       [["تأمین‌کنندهٔ نمونهٔ ج", "مجوز فروش", state.licenseResubmitted ? "ارسال مجدد · در صف" : state.licenseReturned ? "برگشت: صفحهٔ اعتبار مجوز خوانا نیست" : "نیازمند بازبینی"]])}
      ${state.licenseReturned ? `<p class="note">دلیل بازگشت نمونه: صفحهٔ اعتبار مجوز خوانا نیست و باید دوباره بارگذاری شود.</p>` : ""}
      <div class="actions">
        <button class="button button-outline" type="button" data-action="returnLicense">بازگشت با ذکر دلیل</button>
        <button class="button button-dark" type="button" data-action="resubmitLicense" ${state.licenseReturned ? "" : "disabled"}>نمایش اصلاح و ارسال مجدد</button>
      </div>`;
  }
  if (tab === "orders") {
    return `<h1>سفارش‌های پرریسک</h1>${table(["سفارش", "ریسک", "مسئول"], [["PO-2401", state.mismatch ? "مغایرت رسید" : "مجوز یک پیشنهاد در صف", "عملیات"], ["SX-12", "انقضای نزدیک مازاد", "کیفیت"]])}`;
  }
  if (tab === "access") {
    return `<h1>دسترسی و سابقه</h1>
      <p class="note">اعضا نباید قیمت محرمانه یا موجودی رقیب را ببینند. آبادیس مد به دادهٔ محرمانهٔ رقبا دسترسی ترجیحی ندارد. این نما کنترل واقعی اعمال نمی‌کند.</p>
      ${table(["رویداد", "نقش", "نتیجه"], [
        ["مشاهدهٔ پیشنهاد رقیب", "تأمین‌کننده", "در محصول واقعی مسدود"],
        ["تأیید خرید", "بیمارستان", state.approved ? "ثبت نمونه" : "انجام نشده"],
        ["انتشار ردیف Excel", "تأمین‌کننده", state.publishedLots ? "پس از تأیید انسان" : "منتشر نشده"],
      ])}`;
  }
  return `<h1>سلامت بازار نمونه</h1>${kpi([["پروندهٔ مجوز", "۳", "یک مورد نیازمند دلیل"], ["سفارش در پایش", "۴", "نمونه"], ["پیشنهاد هوشمند باز", state.aiDecision ? "۰" : "۱", "منتظر انسان"], ["دادهٔ واقعی", "۰", "همه نمونه"]])}
    <div class="task-list">
      <button type="button" data-tab="compliance"><b>بازبینی مجوز تأمین‌کنندهٔ ج</b><small>بازگشت باید با دلیل ثبت شود</small></button>
      <button type="button" data-tab="access"><b>کنترل دسترسی رقبا</b><small>آبادیس مد دسترسی ترجیحی به دادهٔ محرمانه ندارد</small></button>
      <button type="button" data-tab="orders"><b>سفارش‌های پرریسک</b><small>مجوز در صف و انقضای نزدیک مازاد</small></button>
    </div>`;
}

function logisticsView(tab) {
  if (tab === "shipments") {
    return `<h1>محموله‌ها</h1>
      ${table(["بارنامه", "مسیر", "وضعیت"], [["SH-501", "البرز به تهران", state.shipped ? (state.received ? "تحویل ثبت شد" : "در مسیر") : "منتظر آمادگی فروشنده"]])}
      <div class="actions"><button class="button button-dark" type="button" data-action="ship" ${state.approved ? "" : "disabled"}>ثبت ارسال نمونه</button></div>`;
  }
  if (tab === "storage") {
    return `<h1>شرایط نگهداری</h1>${table(["سری", "شرط", "وضعیت نمونه"], [["B-2409", "۱۵ تا ۲۵ درجه", "قابل حمل"], ["SX-512", "۱۵ تا ۲۵ درجه", "انقضای نزدیک"], ["ST-204", "دور از رطوبت", "بازبینی بسته"]])}`;
  }
  if (tab === "exceptions") {
    return `<h1>مغایرت حمل</h1><p>${state.mismatch ? "مغایرت رسید بیمارستان باز است و باید با سری ساخت تطبیق شود." : "مغایرت بازی در این نشست ثبت نشده است."}</p>`;
  }
  return `<h1>داشبورد لجستیک</h1>${kpi([["محمولهٔ فعال", state.shipped && !state.received ? "۱" : "۰", "نمونه"], ["تحویل امروز", state.received ? "۱" : "۰", "پس از رسید"], ["شرط نگهداری باز", "۲", "نیازمند کنترل"], ["وجه نزد سکو", "۰", "حمل جدا از پرداخت"]])}
    <div class="task-list">
      <button type="button" data-tab="shipments"><b>محمولهٔ SH-501</b><small>البرز به تهران · سری B-2409</small></button>
      <button type="button" data-tab="storage"><b>کنترل دمای حمل</b><small>۱۵ تا ۲۵ درجه برای سرنگ استریل</small></button>
      <button type="button" data-tab="exceptions"><b>مغایرت حمل</b><small>${state.mismatch ? "پرونده باز است" : "موردی باز نیست"}</small></button>
    </div>`;
}

function financeView(tab) {
  const chosen = offers.find((item) => item.id === state.selectedQuote);
  const amount = chosen ? Math.min(chosen.stock, 60000) * chosen.price : 0;
  if (tab === "invoices") {
    return `<h1>فاکتور و مطالبات</h1><p>فاکتور را فروشنده صادر می‌کند. پرداخت مستقیم بین طرفین است.</p>${table(["سند", "مبلغ نمونه", "وضعیت"], [["INV-2401", amount ? money(amount) + " تومان" : "پس از انتخاب", state.approved ? "قابل پیگیری" : "ساخته نشده"]])}`;
  }
  if (tab === "settlement") {
    return `<h1>تسویهٔ مستقیم</h1><p class="note">پلتفرم در شروع وجه را نگه نمی‌دارد و خرید اعتباری از منابع سکو انجام نمی‌شود.</p>${table(["طرف", "تعهد نمونه", "وضعیت"], [["بیمارستان", "پرداخت مستقیم به فروشنده", state.received ? "پس از رسید قابل بستن" : "باز"], ["فروشنده", "صدور فاکتور", state.approved ? "مجاز در نمونه" : "منتظر تأیید"]])}`;
  }
  if (tab === "savings") {
    return `<h1>هزینهٔ کل تأمین</h1><p>شاخص‌های آینده: زمان استعلام تا خرید، تحویل کامل، و نرخ خرید تکراری. رقم ۱۴٪ فرضی است.</p>${kpi([["کمترین پیشنهاد واحد", "۳٬۹۰۰", "تأمین‌کنندهٔ ب"], ["پیشنهاد آبادیس", "۴٬۲۰۰", "بدون اولویت"], ["اختلاف نمونه", "۳۰۰", "تومان در هر عدد"], ["تصمیم", state.approved ? "انسانی" : "باز", "هوش مصنوعی سفارش نمی‌سازد"]])}`;
  }
  return `<h1>داشبورد مالی</h1>${kpi([["مبلغ سفارش نمونه", amount ? money(amount) : "—", "تومان"], ["وجه نگهداری‌شده", "۰", "سکو صندوق نیست"], ["فاکتور باز", state.approved ? "۱" : "۰", "فروشنده صادر می‌کند"], ["مطالبات معوق", "۰", "نمونه"]])}
    <div class="task-list">
      <button type="button" data-tab="invoices"><b>فاکتور فروشنده</b><small>پرداخت مستقیم بین طرفین</small></button>
      <button type="button" data-tab="settlement"><b>تسویه بدون نگهداری وجه</b><small>پلتفرم در شروع صندوق نیست</small></button>
      <button type="button" data-tab="savings"><b>هزینهٔ کل تأمین</b><small>شاخص فرضی؛ تصمیم خرید با انسان است</small></button>
    </div>`;
}

function complianceView(tab) {
  if (tab === "licenses") return adminView("compliance");
  if (tab === "lots") {
    return `<h1>بچ و فراخوان</h1>${table(["سری", "کنترل", "اقدام"], [["C-2410", "مجوز در صف", "انتشار مشروط"], ["SX-512", "انقضای نزدیک", "فروش مازاد با تأیید کیفیت"], ["B-2409", "مجوز نمونه معتبر", "قابل بررسی خریدار"]])}`;
  }
  if (tab === "returns") {
    return `<h1>مرجوعی و مغایرت</h1><p>${state.mismatch ? "پروندهٔ مغایرت PO-2401 باز است." : "مرجوعی بازی ثبت نشده است."}</p>`;
  }
  return `<h1>داشبورد انطباق</h1>${kpi([["مجوز در صف", "۲", "نمونه"], ["سری نزدیک انقضا", "۱", "مازاد"], ["فراخوان واقعی", "۰", "موردی اعلام نشده"], ["تأیید خودکار", "۰", "همیشه انسان"]])}
    <div class="task-list">
      <button type="button" data-tab="licenses"><b>مجوز تأمین‌کنندهٔ ج</b><small>انتشار مشروط تا بازبینی</small></button>
      <button type="button" data-tab="lots"><b>سری SX-512</b><small>انقضای نزدیک · فروش مازاد نیازمند تأیید کیفیت</small></button>
      <button type="button" data-tab="returns"><b>مرجوعی و مغایرت</b><small>${state.mismatch ? "PO-2401 باز است" : "پروندهٔ بازی نیست"}</small></button>
    </div>`;
}

function renderDashboard() {
  const role = roles[state.role];
  $("#dashUser").textContent = `${role.user} · ${role.title}`;
  $("#dashNav").innerHTML = role.nav.map(([key, label]) => `<button type="button" data-tab="${key}" class="${state.tab === key ? "active" : ""}">${label}</button>`).join("");
  const views = { hospital: hospitalView, supplier: supplierView, admin: adminView, logistics: logisticsView, finance: financeView, compliance: complianceView };
  $("#dashMain").innerHTML = views[state.role](state.tab) + `<p class="sample">محیط نمایشی · بدون اتصال به سامانهٔ واقعی</p>`;
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("genesis-theme", theme);
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button, a");
  if (!target) return;
  if (target.dataset.scroll) document.getElementById(target.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
  if (target.dataset.open === "login") loginModal();
  if (target.dataset.open === "rfq") rfqModal();
  if (target.dataset.open === "privacy") openModal(`<h2 id="modalTitle">محرمانگی این پیش‌نمایش</h2><p>هیچ دادهٔ واقعی دریافت یا ارسال نمی‌شود. پیشنهادهای قیمت و موجودی نمونه‌اند. در محصول پیشنهادی، هر سازمان فقط دادهٔ مجاز خودش را می‌بیند و آبادیس مد دسترسی ترجیحی به دادهٔ محرمانهٔ رقبا ندارد.</p>`);
  if (target.dataset.role) enterRole(target.dataset.role);
  if (target.dataset.tab) { state.tab = target.dataset.tab; renderDashboard(); }
  if (target.dataset.offer) offerModal(target.dataset.offer);
  if (target.dataset.surplus) {
    const item = surplus.find((row) => row.id === target.dataset.surplus);
    openModal(`<h2 id="modalTitle">${esc(item.product)}</h2><p>${esc(item.owner)}</p><p class="note">${esc(item.risk)}. خرید مازاد فقط پس از کنترل سری، انقضا و نگهداری معنا دارد.</p><div class="actions"><button class="button button-dark" type="button" data-role="compliance">بررسی در داشبورد کیفیت</button></div>`);
  }
  if (target.dataset.capacity) {
    const item = capacity.find((row) => row.id === target.dataset.capacity);
    openModal(`<h2 id="modalTitle">${esc(item.product)}</h2><p>${esc(item.factory)} · ${esc(item.window)}</p><p>ظرفیت آزاد نمونه: ${money(item.free)}. این مسیر اولویت سوم است و رزرو واقعی ایجاد نمی‌کند.</p>`);
  }
  if (target.dataset.request) {
    const item = openRequests.find((row) => row.id === target.dataset.request);
    openModal(`<h2 id="modalTitle">${esc(item.id)}</h2><p>${esc(item.product)} · ${esc(item.qty)}</p><p class="note">هویت بیمارستان تا تأیید سفارش پنهان است.</p><div class="actions"><button class="button button-dark" type="button" data-role="supplier">پاسخ در داشبورد تأمین‌کننده</button></div>`);
  }
  if (target.dataset.quote) {
    state.selectedQuote = target.dataset.quote;
    state.journey = "quoted";
    toast("پیشنهاد برای تأیید انسانی کنار گذاشته شد. سفارشی ساخته نشد.");
    if (state.role === "hospital") { state.tab = "approvals"; renderDashboard(); }
  }
  if (target.dataset.action === "startJourney") {
    state.journey = "started";
    enterRole("hospital", "quotes");
  }
  if (target.dataset.action === "approve") {
    if (!state.selectedQuote) return toast("ابتدا یک پیشنهاد را انتخاب کنید.");
    state.approved = true;
    state.journey = "approved";
    toast("تأیید انسانی ثبت شد. این سفارش واقعی نیست.");
    renderDashboard();
  }
  if (target.dataset.action === "fulfill") {
    state.journey = "fulfilled";
    toast("آمادگی ارسال نمونه ثبت شد. حمل را از داشبورد لجستیک ادامه دهید.");
    renderDashboard();
  }
  if (target.dataset.action === "ship") {
    state.shipped = true;
    state.journey = "shipped";
    toast("ارسال نمونه ثبت شد.");
    renderDashboard();
  }
  if (target.dataset.action === "receive") {
    state.received = true;
    state.journey = "received";
    toast("رسید و سری ساخت در نمونه ثبت شد.");
    renderDashboard();
  }
  if (target.dataset.action === "mismatch") {
    state.mismatch = true;
    toast("مغایرت نمونه ثبت شد.");
    if (state.role) renderDashboard();
  }
  if (target.dataset.action === "aiAccept") { state.aiDecision = "پذیرفته برای بررسی انسانی"; toast("پیشنهاد پذیرفته شد؛ سفارش خودکار ساخته نشد."); renderDashboard(); }
  if (target.dataset.action === "aiReject") { state.aiDecision = "رد شد"; toast("پیشنهاد رد شد."); renderDashboard(); }
  if (target.dataset.action === "importLoad") { state.importStage = "بارگذاری نمونه"; toast("فایل نمونه در صف موقت قرار گرفت."); renderDashboard(); }
  if (target.dataset.action === "importValidate") { state.importStage = "اعتبارسنجی · یک ردیف قرنطینه"; toast("یک ردیف به‌خاطر مشخصات ناقص قرنطینه شد."); renderDashboard(); }
  if (target.dataset.action === "importPublish") {
    if (!state.importStage.includes("اعتبارسنجی")) return toast("ابتدا فایل نمونه را بارگذاری و اعتبارسنجی کنید.");
    state.publishedLots = true;
    state.importStage = "منتشرشده پس از تأیید انسان";
    toast("انتشار فقط پس از تأیید انسان انجام شد.");
    renderDashboard();
  }
  if (target.dataset.action === "returnLicense") { state.licenseReturned = true; toast("مدرک با دلیل نمونه برگشت خورد."); renderDashboard(); }
  if (target.dataset.action === "resubmitLicense") {
    if (!state.licenseReturned) return toast("ابتدا مدرک را با دلیل برگردانید.");
    state.licenseResubmitted = true;
    toast("ارسال مجدد نمونه در صف قرار گرفت.");
    renderDashboard();
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "searchForm") {
    event.preventDefault();
    state.query = $("#marketSearch").value.trim();
    renderOffers();
    $("#procurement").scrollIntoView({ behavior: "smooth" });
  }
  if (event.target.id === "rfqForm") {
    event.preventDefault();
    state.journey = "requested";
    closeModal();
    toast("درخواست نمونه در همین نشست ثبت شد.");
    enterRole("hospital", "requests");
  }
});

$("#offerCategory").addEventListener("change", renderOffers);
$("#offerCity").addEventListener("change", renderOffers);
$("#clearOfferFilters").addEventListener("click", () => {
  $("#offerCategory").value = "all";
  $("#offerCity").value = "all";
  state.query = "";
  $("#marketSearch").value = "";
  renderOffers();
});
$("#modalClose").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", (event) => { if (event.target.id === "modalBackdrop") closeModal(); });
$("#mobileMenu").addEventListener("click", () => {
  const nav = $("#mainNav");
  const open = nav.classList.toggle("open");
  $("#mobileMenu").setAttribute("aria-expanded", String(open));
});
$("#mainNav").addEventListener("click", () => closeMenu());
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});
$("#themeToggle").addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "night" ? "light" : "night"));
$("#dashThemeToggle").addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "night" ? "light" : "night"));
$("#dashLogout").addEventListener("click", leaveRole);
$("#leaveDash").addEventListener("click", leaveRole);

applyTheme(localStorage.getItem("genesis-theme") || "light");
renderHomeLists();
