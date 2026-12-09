const ASSET_BASE = import.meta.env.BASE_URL;
const modalBackdrop = document.querySelector('#modalBackdrop');
const modalContent = document.querySelector('#modalContent');
const dashboardApp = document.querySelector('#dashboardApp');
const dashboardMain = document.querySelector('#dashMain');
const dashboardNavigation = document.querySelector('#dashNavigation');
const dashboardUserChip = document.querySelector('#dashUserChip');
const dashboardToast = document.querySelector('#toast');
let activeAccount = null;
let activeTab = 'overview';
let toastTimer;
const dashboardEventLog = [];

const accounts = [
  { role: 'factory', title: 'کارخانه و تولیدکننده', user: 'factory@joorchin.demo', password: 'Sana1405!' },
  { role: 'buyer', title: 'خریدار و صاحب برند', user: 'buyer@joorchin.demo', password: 'Kharidar1405!' },
  { role: 'coordinator', title: 'هماهنگ‌کنندهٔ سفارش', user: 'orders@joorchin.demo', password: 'Peygiri1405!' },
  { role: 'admin', title: 'مدیر پلتفرم', user: 'admin@joorchin.demo', password: 'JoorchinAdmin1405!' },
];

const navIcons = {
  overview: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>',
  orders: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h11M4 12h8M4 18h6"/><path d="m15 15 5 5m0-5-5 5"/></svg>',
  capacity: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V8l4 2V6l5 3V4h7v16z"/><path d="M8 14h2m3 0h2m-7 4h2m3 0h2"/></svg>',
  profile: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.8-3.3 3.3-5 7.5-5s6.7 1.7 7.5 5"/></svg>',
  requests: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10a2 2 0 0 1 2 2v14H5V6a2 2 0 0 1 2-2Z"/><path d="M9 4.5V3h6v1.5M8 10h8M8 14h8M8 18h5"/></svg>',
  offers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12"/><path d="M5 8v11h11"/></svg>',
  logistics: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="17.5" cy="19" r="1.5"/></svg>',
  inventory: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5zM3 8v9l9 5 9-5V8M12 13v9"/></svg>',
  support: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v12H9l-5 4z"/><path d="M8 9h8M8 13h5"/></svg>',
  factories: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21V9l6 3V8l6 4V5h6v16z"/><path d="M7 17h2m3 0h2m3 0h2"/></svg>',
  reports: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h5"/><path d="m15 3 4 4"/></svg>',
  security: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 20 6v5c0 5-3.3 8-8 10-4.7-2-8-5-8-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
};

const roles = {
  factory: {
    name: 'کارگاه آریا تجهیز', userName: 'سارا محمدی', roleName: 'مدیر کارخانه', avatar: 'س',
    nav: [['overview', 'نمای کلی', 'overview'], ['opportunities', 'درخواست‌های تولید', 'search'], ['orders', 'سفارش‌های فعال', 'orders'], ['capacity', 'ظرفیت و ماشین‌آلات', 'capacity'], ['settings', 'نمایهٔ کارخانه', 'profile']],
    metrics: [['ظرفیت آزاد', '۲۴٪', 'از ظرفیت ماهانه', '↑ ۴٪'], ['درخواست تازه', '۰۶', 'نیازمند بررسی', '۳ جدید'], ['پیشنهاد ارسال‌شده', '۱۲', 'در ۳۰ روز گذشته', '↑ ۲ مورد'], ['سفارش فعال', '۰۳', 'در جریان تولید', '۱ موعد نزدیک']],
    emphasis: 'دو درخواست پزشکی با ماشین‌آلات شما هم‌خوانی بالایی دارند.',
    tasks: [['پاسخ به درخواست تولید', 'سنجشگر پزشکی · ۲۴٬۰۰۰ قطعه', 'امروز'], ['به‌روزرسانی ظرفیت دستگاه تزریق', 'آخرین ثبت: ۱۸ روز پیش', 'نیازمند اقدام'], ['ارسال وضعیت نمونه', 'سفارش JC-204 · منتظر بررسی خریدار', 'فردا']],
  },
  buyer: {
    name: 'پارس زیست‌پژوه', userName: 'نیلوفر رضایی', roleName: 'خریدار و صاحب برند', avatar: 'ن',
    nav: [['overview', 'نمای کلی', 'overview'], ['requests', 'درخواست‌های من', 'requests'], ['offers', 'پیشنهادهای دریافتی', 'offers'], ['orders', 'سفارش‌ها و نمونه‌ها', 'orders'], ['settings', 'حساب کاربری', 'profile']],
    metrics: [['درخواست باز', '۰۴', 'در حال دریافت پیشنهاد', '۱ مورد تازه'], ['پیشنهاد دریافتی', '۰۹', 'از تولیدکنندگان', '۳ برای مقایسه'], ['سفارش فعال', '۰۲', 'نمونه و تولید', '۱ تحویل نزدیک'], ['نمونه در بررسی', '۰۱', 'نیازمند تأیید', 'تا ۲ روز']],
    emphasis: 'سه پیشنهاد تازه برای تولید محفظهٔ تشخیصی دریافت شده است.',
    tasks: [['مقایسهٔ پیشنهادها', 'محفظهٔ دستگاه تشخیصی · ۳ پیشنهاد', 'امروز'], ['بازبینی نمونه', 'قطعهٔ پلیمری · سفارش JC-204', 'در انتظار'], ['تکمیل مشخصات درخواست', 'بسته‌بندی دارویی · افزودن بازهٔ تحویل', 'نیازمند اقدام']],
  },
  coordinator: {
    name: 'میز عملیات جورچین', userName: 'فرید موسوی', roleName: 'هماهنگ‌کنندهٔ سفارش', avatar: 'ف',
    nav: [['overview', 'نمای عملیات', 'overview'], ['orders', 'جریان سفارش‌ها', 'orders'], ['logistics', 'هماهنگی تحویل', 'logistics'], ['inventory', 'کالای در انبار', 'inventory'], ['support', 'موارد پیگیری', 'support']],
    metrics: [['سفارش‌های فعال', '۱۸', 'در تمام مراحل', '↑ ۳ مورد'], ['نیازمند پیگیری', '۰۵', 'موعد یا پاسخ', '۲ فوری'], ['تحویل این هفته', '۰۷', 'برنامه‌ریزی‌شده', '۱ تأیید نشده'], ['گفت‌وگوی باز', '۱۱', 'خریدار و کارخانه', '۴ تازه']],
    emphasis: 'دو تحویل برنامه‌ریزی‌شده هنوز زمان دریافت نهایی ندارند.',
    tasks: [['تأیید بازهٔ تحویل', 'JC-204 · قطعهٔ پلیمری', 'امروز'], ['هماهنگی حمل بین‌شهری', 'JC-198 · تهران ← اصفهان', 'در انتظار'], ['پیگیری بسته‌بندی نمونه', 'JC-211 · نیازمند تأیید دریافت', 'فردا']],
  },
  admin: {
    name: 'کنسول جورچین', userName: 'مدیر دمو', roleName: 'مدیر پلتفرم', avatar: 'م',
    nav: [['overview', 'سلامت بازار', 'overview'], ['factories', 'بررسی کارخانه‌ها', 'factories'], ['reports', 'گزارش‌ها', 'reports'], ['orders', 'سفارش‌های پرریسک', 'orders'], ['security', 'اعتماد و دسترسی', 'security']],
    metrics: [['بازدید در انتظار', '۰۷', 'ثبت‌نام کارخانه', '۲ مورد امروز'], ['گزارش باز', '۰۳', 'نیازمند triage', '۱ فوری'], ['سفارش در پایش', '۲۸', 'نمونهٔ بازار', '۴ نیاز پیگیری'], ['پروفایل تکمیل‌شده', '۶۴٪', 'از کارخانه‌های نمونه', '↑ ۶٪']],
    emphasis: 'یک درخواست بازدید میدانی در صف بررسی است؛ نشان تأیید صادر نشده.',
    tasks: [['بازبینی مدارک کارخانه', 'تجهیزات پزشکی سپهر · مدارک ناقص', 'در انتظار'], ['رسیدگی به گزارش سفارش', 'JC-198 · اختلاف زمان‌بندی', 'نیازمند اقدام'], ['درخواست بازدید میدانی', 'صنایع پلیمری مهر · استان البرز', 'فردا']],
  },
};

const inventory = [
  { id: 'stock-01', name: 'جعبهٔ مقوایی دارویی ساده', category: 'بسته‌بندی دارویی', stock: '۱۸٬۰۰۰', unit: 'عدد', minimum: '۳٬۰۰۰ عدد', city: 'تهران', seller: 'بسته‌بندی پارس سلامت', image: 'packaging.webp', note: 'بدون چاپ؛ مناسب برای بررسی ابعاد و مشخصات پیش از سفارش.' },
  { id: 'stock-02', name: 'بدنهٔ پلیمری تجهیزات تشخیصی', category: 'قطعهٔ پلیمری', stock: '۲٬۵۰۰', unit: 'قطعه', minimum: '۵۰۰ قطعه', city: 'کرج', seller: 'پلیمر دقیق البرز', image: 'plastic.webp', note: 'قطعهٔ نیمه‌ساخته؛ وضعیت مونتاژ و انطباق باید جداگانه بررسی شود.' },
  { id: 'stock-03', name: 'براکت فلزی دستگاه تشخیصی', category: 'ماشین‌کاری فلز', stock: '۴۲۰', unit: 'قطعه', minimum: '۵۰ قطعه', city: 'قزوین', seller: 'ماشین‌کاری آذرخش', image: 'equipment.webp', note: 'قطعهٔ نمونه برای نمایش؛ نقشه و تلرانس باید با خریدار تطبیق داده شود.' },
  { id: 'stock-04', name: 'کاور پارچه‌ای غیر استریل', category: 'منسوجات پزشکی', stock: '۹٬۰۰۰', unit: 'عدد', minimum: '۱٬۵۰۰ عدد', city: 'تهران', seller: 'منسوجات سپیدار', image: 'hero.webp', note: 'غیر استریل؛ هرگونه ادعای کاربری یا استاندارد نیازمند راستی‌آزمایی است.' },
];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function openModal() {
  modalBackdrop.classList.remove('hidden');
  modalBackdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalBackdrop.classList.add('hidden');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function toast(message) {
  dashboardToast.textContent = message;
  dashboardToast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => dashboardToast.classList.add('hidden'), 3200);
}

function showLoginError(message) {
  const error = document.querySelector('#demoLoginError');
  if (!error) return;
  error.textContent = message;
  error.classList.remove('hidden');
}

function normalizeDemoCredential(value) {
  return String(value).normalize('NFKC')
    .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (digit) => {
      const code = digit.charCodeAt(0);
      return String(code - (code <= 0x0669 ? 0x0660 : 0x06F0));
    })
    .trim();
}

function loginInfo() {
  const accountCards = accounts.map((account) => `
    <article class="demo-account-card">
      <div><span class="demo-account-role">${escapeHTML(account.title)}</span><span class="demo-account-credentials"><small>نام کاربری</small><code>${escapeHTML(account.user)}</code></span><span class="demo-account-credentials"><small>گذرواژه</small><code>${escapeHTML(account.password)}</code></span></div>
      <button class="button button-light demo-use-account" type="button" data-fill-account="${escapeHTML(account.role)}">استفاده از حساب</button>
    </article>`).join('');

  modalContent.innerHTML = `
    <div class="modal-kicker">JOORCHIN · DEMO ACCESS</div>
    <h2 id="modalTitle">ورود به فضای کاری</h2>
    <p class="modal-lede">برای دیدن پنل هر نقش، حساب نمایشی را انتخاب کنید. این ورود فقط در همین مرورگر شبیه‌سازی می‌شود.</p>
    <div class="login-demo-warning"><b>اطلاعات ورود نمایشی</b><span>این نام‌های کاربری و گذرواژه‌ها در کد صفحه قابل مشاهده‌اند؛ از آن‌ها یا گذرواژهٔ مشابه برای هیچ حساب واقعی استفاده نکنید.</span></div>
    <form id="demoLoginForm" class="demo-login-form">
      <div class="form-grid">
        <div class="field"><label for="demoUser">نام کاربری</label><input id="demoUser" name="username" autocomplete="off" autocapitalize="none" spellcheck="false" inputmode="email" required /></div>
        <div class="field"><label for="demoPass">گذرواژه</label><input id="demoPass" name="password" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" required /></div>
      </div>
      <p class="login-error hidden" id="demoLoginError" role="alert"></p>
      <div class="modal-actions"><button class="button button-dark" type="submit">ورود به پنل <span>←</span></button></div>
    </form>
    <h3 class="demo-credentials-title">حساب‌های دمو — نام کاربری و گذرواژه</h3>
    <div class="demo-account-grid">${accountCards}</div>
    <p class="login-footnote">نسخهٔ نمایشی بدون backend است؛ هیچ اطلاعاتی به سرور فرستاده یا ذخیره نمی‌شود.</p>`;
  openModal();

  document.querySelectorAll('[data-fill-account]').forEach((button) => {
    button.addEventListener('click', () => {
      const account = accounts.find((item) => item.role === button.dataset.fillAccount);
      if (!account) return;
      document.querySelector('#demoUser').value = account.user;
      document.querySelector('#demoPass').value = account.password;
      document.querySelector('#demoLoginError').classList.add('hidden');
      document.querySelector('#demoPass').focus();
    });
  });

  document.querySelector('#demoLoginForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const user = normalizeDemoCredential(document.querySelector('#demoUser').value).toLowerCase();
    const password = normalizeDemoCredential(document.querySelector('#demoPass').value);
    const account = accounts.find((item) => normalizeDemoCredential(item.user).toLowerCase() === user
      && normalizeDemoCredential(item.password) === password);
    if (!account) {
      showLoginError('نام کاربری یا گذرواژهٔ نمایشی درست نیست. از یکی از حساب‌های نمونه استفاده کنید.');
      return;
    }
    enterDashboard(account);
  });
}

function enterDashboard(account) {
  activeAccount = account;
  activeTab = 'overview';
  dashboardUserChip.innerHTML = `<span class="dash-avatar">${escapeHTML(roles[account.role].avatar)}</span><span><b>${escapeHTML(roles[account.role].userName)}</b><small>${escapeHTML(roles[account.role].roleName)}</small></span>`;
  document.body.classList.add('dashboard-mode');
  dashboardApp.classList.remove('hidden');
  renderDashboard();
  closeModal();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function exitDashboard() {
  activeAccount = null;
  dashboardApp.classList.add('hidden');
  document.body.classList.remove('dashboard-mode');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDashboard() {
  if (!activeAccount) return;
  const role = roles[activeAccount.role];
  dashboardNavigation.innerHTML = role.nav.map(([key, label, icon]) => `
    <button class="dash-nav-item${activeTab === key ? ' active' : ''}" type="button" data-dash-tab="${key}" aria-current="${activeTab === key ? 'page' : 'false'}"><span class="dash-nav-icon">${navIcons[icon] || ''}</span>${label}${key === 'opportunities' && activeAccount.role === 'factory' ? '<i class="dash-nav-count">۶</i>' : ''}</button>`).join('');
  dashboardMain.innerHTML = `
    <div class="dash-page-heading"><div><span class="dash-eyebrow">${escapeHTML(role.roleName)} · فضای کاری نمایشی</span><h1>${escapeHTML(role.name)}</h1><p>${new Intl.DateTimeFormat('fa-IR', { dateStyle: 'full' }).format(new Date())} <span>·</span> داده‌های نمونه</p></div><button class="button button-dark" type="button" data-demo-action="quick">＋ اقدام سریع</button></div>
    ${activeTab === 'overview' ? renderOverview(role) : renderDashboardTab(role, activeTab)}
    <div class="dash-prototype-note"><span>i</span><span><b>پیش‌نمایش تعاملی</b>داده‌ها ساختگی‌اند و تغییرات، پیام‌ها، سفارش‌ها یا درخواست‌ها ذخیره یا ارسال نمی‌شوند.</span></div>`;
}

function renderOverview(role) {
  const metrics = role.metrics.map(([label, value, note, delta]) => `
    <article class="dash-kpi"><div class="dash-kpi-top"><span>${escapeHTML(label)}</span><i>↗</i></div><b class="dash-kpi-value">${escapeHTML(value)}</b><div class="dash-kpi-foot"><small>${escapeHTML(note)}</small><span>${escapeHTML(delta)}</span></div></article>`).join('');
  const heights = [28, 43, 34, 58, 49, 73, 62, 88, 67, 92, 78, 100];
  const bars = heights.map((height, index) => `<i class="dash-bar${index === 9 ? ' current' : ''}" style="--bar-height:${height}%"></i>`).join('');
  const tasks = role.tasks.map(([title, desc, time]) => `<button class="dash-task-row" type="button" data-demo-action="task" data-demo-title="${escapeHTML(title)}" data-demo-detail="${escapeHTML(desc)}" data-demo-state="${escapeHTML(time)}"><span class="dash-task-mark"></span><span class="dash-task-copy"><b>${escapeHTML(title)}</b><small>${escapeHTML(desc)}</small></span><span class="dash-task-time">${escapeHTML(time)}</span></button>`).join('');
  return `
    <div class="dash-kpi-grid">${metrics}</div>
    ${roleOverviewPanel(activeAccount.role)}
    <div class="dash-overview-grid">
      <section class="dash-panel dash-chart-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">ACTIVITY OVERVIEW</span><h2>روند فعالیت بازار</h2></div><span class="dash-select">۳۰ روز گذشته · دادهٔ نمونه</span></div><div class="dash-chart-legend"><span><i></i> تعامل‌های ثبت‌شده در نمونه</span><b>+۱۸٪ <small>نسبت به دورهٔ قبل</small></b></div><div class="dash-chart">${bars}</div><div class="dash-chart-labels"><span>هفتهٔ ۱</span><span>هفتهٔ ۲</span><span>هفتهٔ ۳</span><span>هفتهٔ ۴</span></div></section>
      <section class="dash-panel dash-task-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">ACTION QUEUE</span><h2>نیازمند توجه</h2></div><span class="dash-task-total">${String(role.tasks.length).padStart(2, '0')}</span></div><div class="dash-task-list">${tasks}</div><button class="dash-text-action" type="button" data-dash-tab="${activeAccount.role === 'factory' ? 'opportunities' : 'orders'}">دیدن همهٔ موارد <span>←</span></button></section>
    </div>
    <section class="dash-panel dash-lower-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">RECENT ACTIVITY</span><h2>آخرین تغییرات</h2></div><button class="dash-text-action" type="button" data-demo-action="activity">مشاهدهٔ گزارش <span>←</span></button></div><div class="dash-activity-table"><div class="dash-activity-head"><span>موضوع</span><span>وضعیت</span><span>آخرین به‌روزرسانی</span><span>مسئول</span></div><div class="dash-activity-row"><b>سفارش نمونهٔ قطعهٔ پلیمری</b><span class="dash-status status-review">در حال بررسی</span><span>امروز، ۱۰:۴۰</span><span>${escapeHTML(role.userName)}</span></div><div class="dash-activity-row"><b>درخواست ساخت محفظهٔ تشخیصی</b><span class="dash-status status-open">پیشنهاد تازه</span><span>دیروز، ۱۵:۲۰</span><span>تیم جورچین</span></div><div class="dash-activity-row"><b>نمونهٔ بسته‌بندی دارویی</b><span class="dash-status status-done">نمونه تأیید شد</span><span>۲ روز پیش</span><span>پارس سلامت</span></div></div></section>`;
}

function roleOverviewPanel(roleKey) {
  if (roleKey === 'buyer') return `<section class="dash-role-highlight buyer-highlight"><div><span class="dash-panel-kicker">COMBINED NEED · CH30 SAMPLE</span><h2>درخواست ۳۰٬۰۰۰ عددی</h2><p>۱۰٬۰۰۰ عدد از موجودی آمادهٔ نمونه؛ ۲۰٬۰۰۰ عدد باقی‌مانده برای استعلام تولید.</p></div><div class="dash-highlight-stats"><span><small>تأمین‌شده</small><b>۱۰٬۰۰۰</b></span><span><small>مانده</small><b>۲۰٬۰۰۰</b></span><span><small>موعد موجودی</small><b>این هفته</b></span></div><div class="dash-highlight-actions"><button type="button" class="button button-outline" data-dash-tab="offers">مقایسهٔ پیشنهادها</button><button type="button" class="button button-dark" data-dash-tab="orders">پیگیری دو بخش سفارش</button></div></section>`;
  if (roleKey === 'factory') return `<section class="dash-role-highlight"><div><span class="dash-panel-kicker">CAPACITY & COMMITMENTS</span><h2>نمای ظرفیت کارخانه</h2><p>پیش از پاسخ به RFQ، مقدار رزروشده و ظرفیت باقی‌مانده را برای هر بازه بررسی کنید.</p></div><div class="dash-highlight-stats"><span><small>ظرفیت اعلام‌شده</small><b>۵۰٬۰۰۰</b></span><span><small>رزروشدهٔ نمونه</small><b>۱۴٬۰۰۰</b></span><span><small>آزاد در بازه‌ها</small><b>۳۶٬۰۰۰</b></span></div><div class="dash-highlight-actions"><button type="button" class="button button-outline" data-dash-tab="capacity">تقویم ظرفیت</button><button type="button" class="button button-dark" data-demo-action="quick">اقدام برای درخواست تازه</button></div></section>`;
  if (roleKey === 'admin') return `<section class="dash-role-highlight admin-highlight"><div><span class="dash-panel-kicker">MARKETPLACE OPERATIONS</span><h2>صف بررسی و رسیدگی</h2><p>مدارک، درخواست بازدید، آگهی و مغایرت‌ها را با علت و مسئول اقدام بعدی پیگیری کنید.</p></div><div class="dash-highlight-stats"><span><small>سازمان/آگهی</small><b>۰۷</b></span><span><small>گزارش باز</small><b>۰۳</b></span><span><small>سفارش نیازمند پیگیری</small><b>۰۴</b></span></div><div class="dash-highlight-actions"><button type="button" class="button button-outline" data-dash-tab="factories">بررسی اسناد</button><button type="button" class="button button-dark" data-dash-tab="reports">رسیدگی به گزارش‌ها</button></div></section>`;
  return '';
}

const factoryCapacitySchedule = [
  { product: 'ساکشن‌تیوب CH30 · بسته‌بندی تکی', window: 'نیمهٔ دوم دی ۱۴۰۵', total: '۲۰٬۰۰۰', reserved: '۸٬۰۰۰', free: '۱۲٬۰۰۰', material: 'با خریدار', packing: 'بسته‌بندی تکی', qc: 'نمونه و آزمون پذیرش', brand: 'هر دو مسیر', last: '۱۴۰۵/۰۹/۲۵' },
  { product: 'کارتن حمل کیت تشخیصی BOX-DX', window: 'هفتهٔ اول بهمن ۱۴۰۵', total: '۱۸٬۰۰۰', reserved: '۶٬۰۰۰', free: '۱۲٬۰۰۰', material: 'با کارخانه', packing: 'پالت‌شده', qc: 'نمونهٔ ابعادی', brand: 'برند کارخانه / سفارش‌دهنده', last: '۱۴۰۵/۰۹/۲۲' },
  { product: 'قطعهٔ پلیمری PP-250', window: 'نیمهٔ دوم بهمن ۱۴۰۵', total: '۱۲٬۰۰۰', reserved: '۰', free: '۱۲٬۰۰۰', material: 'در مذاکره', packing: 'کارتن', qc: 'تأیید نمونهٔ اولیه', brand: 'برند کارخانه', last: '۱۴۰۵/۰۹/۲۴' },
];

function renderBuyerTab(tab) {
  if (tab === 'requests') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">BUYER · OPEN NEEDS</span><h2>درخواست‌های خرید و مقدار باقی‌مانده</h2><p>هر نیاز مادر، تأمین موجودی و استعلام تولید را جداگانه نگه می‌دارد.</p></div><button class="button button-dark" type="button" data-demo-action="quick">＋ درخواست نمونه</button></div><div class="dash-parent-need"><div><small>درخواست مادر · BR-CH30-01</small><b>ساکشن‌تیوب CH30 · ۳۰٬۰۰۰ عدد</b><span>موعد کل: طبق دو تأمین‌کننده · مقصد: تهران</span></div><div class="dash-need-split"><span><small>موجودی آماده</small><b>۱۰٬۰۰۰ عدد · درخواست خرید</b></span><span><small>مانده برای تولید</small><b>۲۰٬۰۰۰ عدد · استعلام باز</b></span></div><div class="dash-need-progress"><i style="width:33.33%"></i></div><div class="dash-highlight-actions"><button type="button" class="button button-outline" data-demo-action="task" data-demo-title="تکمیل درخواست مادر" data-demo-detail="مشخصات، مقصد و موعد دو بخش را بازبینی کنید." data-demo-state="ماندهٔ نیاز: ۲۰٬۰۰۰ عدد">بررسی مشخصات</button><button type="button" class="button button-dark" data-dash-tab="orders">پیگیری تأمین‌ها</button></div></div>${renderRows([['BR-CH30-01', '۱۰٬۰۰۰ عدد موجودی آماده + ۲۰٬۰۰۰ عدد استعلام ساخت', 'یک سفارش مادر · دو زیرمسیر', '۲۰٬۰۰۰ عدد مانده']])}</section>`;
  if (tab === 'offers') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">QUOTE COMPARISON · SAMPLE</span><h2>پیشنهادهای دریافتی</h2><p>قیمت واحد، مبلغ کل، نمونه، اعتبار، پرداخت و موعد را کنار هم مقایسه کنید.</p></div><span class="dash-status status-open">۳ پیشنهاد ساختگی</span></div><div class="dash-table-scroll"><table class="dash-brief-table"><thead><tr><th>کارخانه</th><th>قیمت واحد / کل · ۲۰٬۰۰۰ عدد</th><th>زمان تحویل</th><th>نمونه و اعتبار</th><th>پرداخت و کنترل کیفیت</th><th>اقدام</th></tr></thead><tbody><tr><th>کارخانهٔ فرضی سپهر</th><td>۳٬۱۵۰ / ۶۳٬۰۰۰٬۰۰۰ تومان</td><td>۲۸ روز کاری</td><td>نمونه: ۸ روز · معتبر تا ۱۸ دی</td><td>۳۰٪ پیش‌پرداخت نمونه · QC نیازمند توافق</td><td><button type="button" class="dash-row-action" data-demo-action="quote" data-demo-title="پیشنهاد کارخانهٔ فرضی سپهر" data-demo-detail="۳٬۱۵۰ تومان واحد؛ ۶۳٬۰۰۰٬۰۰۰ تومان جمع؛ ۲۸ روز کاری؛ نمونه در ۸ روز؛ اعتبار تا ۱۸ دی؛ ۳۰٪ پیش‌پرداخت طبق توافق.">جزئیات</button></td></tr><tr><th>تولیدکنندهٔ نمونهٔ البرز</th><td>۳٬۳۸۰ / ۶۷٬۶۰۰٬۰۰۰ تومان</td><td>۲۲ روز کاری</td><td>نمونه: ۶ روز · معتبر تا ۲۰ دی</td><td>قابل توافق · نمونه پیش از تولید</td><td><button type="button" class="dash-row-action" data-demo-action="quote" data-demo-title="پیشنهاد تولیدکنندهٔ نمونهٔ البرز" data-demo-detail="۳٬۳۸۰ تومان واحد؛ ۶۷٬۶۰۰٬۰۰۰ تومان جمع؛ ۲۲ روز کاری؛ نمونه در ۶ روز؛ اعتبار تا ۲۰ دی؛ پرداخت قابل توافق.">جزئیات</button></td></tr><tr><th>کارخانهٔ فرضی آریا</th><td>۲٬۹۹۰ / ۵۹٬۸۰۰٬۰۰۰ تومان</td><td>۳۵ روز کاری</td><td>هزینهٔ نمونه نیازمند مذاکره · معتبر تا ۱۶ دی</td><td>پیشنهاد مرحله‌ای · جزئیات آزمون در قرارداد</td><td><button type="button" class="dash-row-action" data-demo-action="quote" data-demo-title="پیشنهاد کارخانهٔ فرضی آریا" data-demo-detail="۲٬۹۹۰ تومان واحد؛ ۵۹٬۸۰۰٬۰۰۰ تومان جمع؛ ۳۵ روز کاری؛ هزینهٔ نمونه نیازمند مذاکره؛ اعتبار تا ۱۶ دی.">جزئیات</button></td></tr></tbody></table></div><div class="dash-panel-footnote">قیمت‌ها و نام کارخانه‌ها ساختگی‌اند. انتخاب یا پذیرش پیشنهاد، قرارداد یا پرداختی ایجاد نمی‌کند.</div><div class="dash-highlight-actions"><button type="button" class="button button-outline" data-demo-action="quoteForm">ثبت نظر خریدار روی پیشنهاد</button><button type="button" class="button button-dark" data-dash-tab="orders">مشاهدهٔ دو بخش سفارش</button></div></section>`;
  if (tab === 'orders') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">PARENT REQUEST · TWO CHILD ORDERS</span><h2>پیگیری مقدار، مبلغ و موعد هر بخش</h2><p>رسید، مسئول اقدام بعدی و مغایرت برای هر تأمین‌کننده مستقل نمایش داده می‌شود.</p></div><span class="dash-status status-review">۲۰٬۰۰۰ عدد مانده</span></div><div class="dash-order-pair"><article class="dash-child-order"><div class="dash-child-head"><span>زیرمسیر ۱ · موجودی آماده</span><b>STK-CH30-10000</b></div><h3>۱۰٬۰۰۰ عدد ساکشن‌تیوب CH30</h3><div class="dash-child-facts"><span><small>مبلغ نمونه</small><b>۳۸٬۰۰۰٬۰۰۰ تومان</b></span><span><small>موعد</small><b>این هفته</b></span><span><small>وضعیت</small><b>در انتظار پیش‌فاکتور فروشنده</b></span><span><small>مسئول بعدی</small><b>فروشنده · صدور فاکتور</b></span></div><div class="dash-action-row"><button type="button" data-demo-action="task" data-demo-title="پیش‌فاکتور زیرمسیر موجودی" data-demo-detail="فاکتور را فروشنده صادر می‌کند؛ پرداخت مستقیم بین طرفین است." data-demo-state="هیچ وجهی در این نمونه جابه‌جا نمی‌شود.">مشاهدهٔ پرداخت</button><button type="button" data-trade-action="reportMismatch">اعلام مغایرت</button></div></article><article class="dash-child-order"><div class="dash-child-head"><span>زیرمسیر ۲ · تولید</span><b>RFQ-CH30-REMAIN</b></div><h3>۲۰٬۰۰۰ عدد ساکشن‌تیوب CH30</h3><div class="dash-child-facts"><span><small>مبلغ نمونه</small><b>در انتظار انتخاب پیشنهاد</b></span><span><small>موعد</small><b>پس از تأیید کارخانه</b></span><span><small>وضعیت</small><b>۳ پیشنهاد برای مقایسه</b></span><span><small>مسئول بعدی</small><b>خریدار · انتخاب و نمونه</b></span></div><div class="dash-action-row"><button type="button" class="button button-outline" data-dash-tab="offers">مقایسهٔ پیشنهادها</button><button type="button" data-demo-action="task" data-demo-title="نمونهٔ پیش‌تولید" data-demo-detail="مشخصات نمونه، هزینه و معیار پذیرش را تأیید کنید." data-demo-state="پذیرش نمونهٔ واقعی در این prototype انجام نمی‌شود.">بررسی نمونه</button></div></article></div><div class="dash-panel-footnote">وضعیت‌ها نمونه‌اند. رسید و فایل‌ها نه ذخیره می‌شوند و نه برای طرف دیگر ارسال می‌شوند.</div></section>`;
  return null;
}

function renderFactoryTab(tab) {
  if (tab === 'opportunities') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">OPEN RFQS · FACTORY WORKSPACE</span><h2>درخواست‌های تولید مناسب کارخانه</h2><p>پیش از پیشنهاد، تیراژ، موعد، مقصد، نمونه و مسیر برند را مرور کنید.</p></div><span class="dash-status status-open">۶ درخواست نمونه</span></div>${renderRows([['RFQ-312', 'محفظهٔ دستگاه تشخیصی · ۲۴٬۰۰۰ قطعه · تهران · برند سفارش‌دهنده', 'در انتظار پیشنهاد قیمت، نمونه و زمان تحویل', 'امروز'], ['RFQ-308', 'جعبهٔ مقوایی دارویی · ۱۲٬۰۰۰ عدد · قزوین · نمونه لازم', 'مواد، چاپ، کنترل کیفیت و موعد در درخواست', 'تا ۱۸ دی'], ['RFQ-301', 'قطعهٔ پلیمری هولدر سرنگ · ۸٬۰۰۰ قطعه · البرز', 'حداقل سفارش و تأمین مواد قابل مذاکره', '۱ پیشنهاد']])}<div class="dash-action-row"><button type="button" class="button button-dark" data-demo-action="quoteForm">ساخت پیش‌نویس پیشنهاد</button><button type="button" class="button button-outline" data-demo-action="task" data-demo-title="بررسی درخواست محرمانه" data-demo-detail="فایل‌های فنی ساختگی را فقط در رابط نمونه مشاهده کنید؛ کد هیچ حفاظت واقعی ندارد." data-demo-state="مدرک محرمانهٔ واقعی بارگذاری نکنید.">بررسی پیش‌نیازها</button></div></section>`;
  if (tab === 'orders') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">PRODUCTION → ACCEPTANCE</span><h2>سفارش‌های فعال، تولید و تحویل</h2><p>هر تغییر وضعیت باید تاریخ، مسئول اقدام بعدی و مدرک مرتبط داشته باشد.</p></div><span class="dash-status status-review">۳ سفارش نمونه</span></div>${renderRows([['JC-204', 'قطعهٔ پلیمری · نمونه تأییدشده · تولید', 'در حال تولید · QC پیش از بسته‌بندی', 'کارخانه · ثبت گزارش'], ['JC-198', 'براکت فلزی · ۴۲۰ قطعه · اصفهان', 'آمادهٔ ارسال · بارنامه ثبت نشده', 'فروشنده · ثبت ارسال'], ['JC-211', 'بسته‌بندی دارویی · نمونه', 'تحویل‌شده · پذیرش خریدار معوق', 'خریدار · پذیرش یا مغایرت']])}<div class="dash-action-row"><button type="button" class="button button-outline" data-demo-action="task" data-demo-title="ثبت رویداد سفارش" data-demo-detail="در محصول واقعی وضعیت، زمان، مسئول اقدام بعدی و مدرک باید ثبت و برای سازمان مجاز قابل پیگیری باشد." data-demo-state="در این نسخه رویداد فقط محلی و نمایشی است.">ثبت رویداد نمایشی</button></div></section>`;
  if (tab === 'capacity') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">CAPACITY CALENDAR · SAMPLE</span><h2>پنجره‌های تولید و ظرفیت آزاد</h2><p>ظرفیت کل، رزروشده و آزاد را همراه مواد، بسته‌بندی، QC، مسیر برند و آخرین تأیید ببینید.</p></div><button type="button" class="button button-dark" data-trade-action="listCapacity">＋ تعریف بازهٔ ظرفیت</button></div><div class="dash-capacity-calendar">${factoryCapacitySchedule.map((row) => `<article class="dash-capacity-window"><div class="dash-window-title"><div><b>${escapeHTML(row.product)}</b><small>${escapeHTML(row.window)} · آخرین تأیید: ${escapeHTML(row.last)}</small></div><span class="dash-status status-open">بازهٔ نمونه</span></div><div class="dash-capacity-numbers"><span><small>کل</small><b>${escapeHTML(row.total)}</b></span><span><small>رزروشده</small><b>${escapeHTML(row.reserved)}</b></span><span><small>آزاد</small><b>${escapeHTML(row.free)}</b></span></div><div class="dash-capacity-meter"><i style="width:${Math.round(Number(row.reserved.replaceAll('٬','')) / Number(row.total.replaceAll('٬','')) * 100)}%"></i></div><div class="dash-window-meta"><span>مواد: ${escapeHTML(row.material)}</span><span>بسته‌بندی: ${escapeHTML(row.packing)}</span><span>کنترل کیفیت: ${escapeHTML(row.qc)}</span><span>برند: ${escapeHTML(row.brand)}</span></div><button type="button" class="dash-row-action" data-demo-action="task" data-demo-title="${escapeHTML(row.product)}" data-demo-detail="ظرفیت کل ${escapeHTML(row.total)}؛ رزروشده ${escapeHTML(row.reserved)}؛ آزاد ${escapeHTML(row.free)}. ${escapeHTML(row.material)}؛ ${escapeHTML(row.packing)}؛ کنترل کیفیت: ${escapeHTML(row.qc)}؛ مسیر برند: ${escapeHTML(row.brand)}." data-demo-state="آخرین تأیید ${escapeHTML(row.last)}">جزئیات و اقدام بعدی</button></article>`).join('')}</div><div class="dash-panel-footnote">اعداد ظرفیت صرفاً نمونه‌اند. رزرو در این داشبورد به ظرفیت واقعی یا صفحهٔ خریدار متصل نیست.</div></section>`;
  return null;
}

function renderAdminTab(tab) {
  if (tab === 'factories') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">ORGANIZATION & LISTING REVIEW</span><h2>صف احراز سازمان و بررسی آگهی</h2><p>ثبت پایه را از بازدید میدانی جدا کنید؛ نشان Verified فقط پس از بازدید واقعی صادر می‌شود.</p></div><span class="dash-status status-review">۷ پروندهٔ نمونه</span></div>${renderRows([['شرکت تجهیزات پزشکی سپهر', 'شناسهٔ سازمان و اختیار امضا · بازدید درخواست نشده', 'مدرک ناقص · علت باید ثبت شود', 'صف بررسی'], ['صنایع پلیمری مهر', '۳ خط تولید اعلام‌شده · استان البرز', 'درخواست بازدید میدانی', 'هماهنگی بازدید'], ['بسته‌بندی پارس سلامت', 'محمولهٔ CH30 · مدارک کالا و اختیار فروش', 'مدرک نیازمند اصلاح', 'منتظر بازبینی مجدد']])}<div class="admin-document-review"><div><b>مدرک اختیار فروش · شرکت نمونه</b><p>بررسی خوانایی، کامل‌بودن و اختیار امضاکننده؛ بازگشت باید با علت روشن ثبت شود.</p></div><div class="admin-document-actions"><button class="button button-outline" type="button" data-trade-action="adminDocReview">بازگشت با ذکر دلیل</button><button class="button button-light" type="button" data-trade-action="resubmitDocument">نمایش اصلاح و ارسال مجدد</button></div><small>مدرک واقعی در دسترس نیست؛ این دو اقدام فقط فرم‌های نمایشی را باز می‌کنند.</small></div><div class="dash-panel-footnote">سطح‌ها: ثبت پایه بدون نشان؛ بررسی اسناد؛ Verified پس از بازدید حضوری. هیچ نشان واقعی صادر نمی‌شود.</div></section>`;
  if (tab === 'reports') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">DISPUTE & SUPPORT QUEUE</span><h2>گزارش‌ها و اختلاف‌های سفارش</h2><p>موضوع، شواهد، مسئول پاسخ و موعد رسیدگی را در یک صف ببینید.</p></div><span class="dash-status status-review">۳ مورد باز</span></div>${renderRows([['CASE-198', 'تأخیر در ارسال · براکت فلزی · گزارش خریدار', 'بارنامهٔ نمونه غایب · پاسخ فروشنده لازم است', 'مسئول: عملیات'], ['CASE-204', 'نمونهٔ پلیمری · اختلاف مشخصات', 'گزارش QC و تأیید خریدار لازم است', 'مسئول: کارخانه'], ['CASE-211', 'بسته‌بندی آسیب‌دیده · تصویر نمونه', 'خریدار اقدام اصلاحی درخواست کرده', 'مسئول: پشتیبانی']])}<div class="dash-action-row"><button type="button" class="button button-outline" data-demo-action="task" data-demo-title="ثبت یادداشت رسیدگی" data-demo-detail="در رسیدگی واقعی، مستندات و پاسخ هر طرف باید همراه با تاریخ و مسئول بعدی ثبت شوند." data-demo-state="یادداشت فقط در نشست مرورگر می‌ماند.">ثبت یادداشت نمایشی</button></div></section>`;
  if (tab === 'orders') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">ORDER RISK MONITOR</span><h2>سفارش‌های نیازمند پیگیری</h2><p>رزرو، موعد، وضعیت تولید و پذیرش را برای عملیات بازارگاه پایش کنید.</p></div><span class="dash-status status-open">۴ سفارش در نمونه</span></div>${renderRows([['JC-204', 'نمونه تأیید شده · موعد تولید نزدیک', 'کارخانه باید وضعیت تولید/QC را ثبت کند', 'فوری'], ['JC-198', 'آماده ارسال · زمان دریافت تأیید نشده', 'هماهنگی حمل بین‌شهری', 'امروز'], ['JC-211', 'تحویل نمونه · پذیرش خریدار در انتظار', 'پاسخ یا مغایرت لازم است', '۲ روز'], ['BR-CH30-01', 'درخواست ترکیبی · ۲ زیرمسیر', 'مانده ۲۰٬۰۰۰ عدد برای تولید', 'باز']])}</section>`;
  if (tab === 'security') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">ACCESS & AUDIT</span><h2>اعتماد، دسترسی و سابقهٔ تغییر</h2><p>نمایش دادهٔ حساس باید بر پایهٔ نقش و مجوز باشد؛ اعضا نباید پیشنهاد یا کف محرمانهٔ رقبا را ببینند.</p></div><span class="dash-status status-review">بدون احراز واقعی</span></div><div class="dash-access-grid"><article><b>مدارک خصوصی</b><p>فقط بررسی‌کنندهٔ مجاز؛ اعضای دیگر دسترسی ندارند.</p></article><article><b>کف حراج محرمانه</b><p>فقط مالک مجاز و نقش‌های عملیاتی تعیین‌شده در محصول واقعی.</p></article><article><b>پیشنهاد رقیب</b><p>هر خریدار فقط پیشنهاد خودش را می‌بیند؛ نمونهٔ حاضر دادهٔ امن ندارد.</p></article><article><b>تغییر وضعیت</b><p>باید زمان، نقش، دلیل و مسئول اقدام بعدی در تاریخچه ثبت شود.</p></article></div><h3 class="dash-audit-title">رویدادهای نمونه در این نشست</h3>${dashboardEventLog.length ? `<ol class="dash-audit-list">${dashboardEventLog.slice(0,6).map((event) => `<li><span>${escapeHTML(event.time)}</span><b>${escapeHTML(event.label)}</b><small>${escapeHTML(event.role)} · محلی و موقت</small></li>`).join('')}</ol>` : '<p class="dash-panel-footnote">هنوز اقدام نمایشی در این نشست انجام نشده است. تاریخچه پس از انتخاب یک اقدام ظاهر می‌شود.</p>'}<div class="dash-panel-footnote">این نمای مدیریتی نمونه است و کنترل دسترسی را اعمال نمی‌کند؛ نقش‌های فرانت‌اند قابل جعل‌اند.</div></section>`;
  return null;
}

function renderDashboardTab(role, tab) {
  if (activeAccount?.role === 'buyer') return renderBuyerTab(tab) || `<section class="dash-panel">این نمای خریدار هنوز در نمونه تعریف نشده است.</section>`;
  if (activeAccount?.role === 'factory') return renderFactoryTab(tab) || `<section class="dash-panel">این نمای کارخانه هنوز در نمونه تعریف نشده است.</section>`;
  if (activeAccount?.role === 'admin') return renderAdminTab(tab) || `<section class="dash-panel">این نمای مدیریت بازار هنوز در نمونه تعریف نشده است.</section>`;
  if (tab === 'settings') return `<section class="dash-panel dash-settings"><span class="dash-panel-kicker">ACCOUNT PROFILE</span><h2>اطلاعات فضای کاری</h2><div class="dash-setting-grid"><div><small>نام مجموعه</small><b>${escapeHTML(role.name)}</b></div><div><small>نام کاربری</small><b>${escapeHTML(activeAccount.user)}</b></div><div><small>نوع دسترسی</small><b>${escapeHTML(role.roleName)}</b></div><div><small>وضعیت احراز</small><b>حساب نمایشی — تأییدنشده</b></div></div><button class="button button-outline" data-demo-action="profile">ویرایش نمایشی</button></section>`;
  if (tab === 'capacity') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">CAPACITY PLANNING</span><h2>ظرفیت و ماشین‌آلات</h2><p>اطلاعات نمونه؛ برای تصمیم تولید باید بازدید و راستی‌آزمایی شود.</p></div><button class="button button-outline" data-demo-action="capacity">به‌روزرسانی ظرفیت</button></div><div class="dash-capacity-list"><div><span><b>دستگاه تزریق پلاستیک</b><small>قطعات پلیمری تجهیزات پزشکی · شیفت ۲</small></span><b>۲۴٪ آزاد <i style="--capacity:24%"></i></b></div><div><span><b>مرکز ماشین‌کاری CNC</b><small>براکت و قطعات فلزی دقیق · شیفت ۱</small></span><b>۱۸٪ آزاد <i style="--capacity:18%"></i></b></div><div><span><b>خط بسته‌بندی ثانویه</b><small>جعبه و کارتن دارویی · ظرفیت نمونه</small></span><b>۳۱٪ آزاد <i style="--capacity:31%"></i></b></div></div></section>`;
  if (tab === 'inventory') return renderInventoryDashboard();
  if (tab === 'logistics') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">DELIVERY COORDINATION</span><h2>هماهنگی تحویل</h2><p>پیشنهاد مسیر و زمان‌بندی نمایشی؛ حمل واقعی توسط طرفین هماهنگ می‌شود.</p></div></div>${renderRows([['JC-204', 'قطعهٔ پلیمری · کرج به تهران', 'زمان بارگیری دریافت نشده', 'نیازمند پاسخ'], ['JC-198', 'نمونهٔ تشخیصی · تهران به اصفهان', 'بازهٔ تحویل ۲ تا ۴ روز', 'برنامه‌ریزی'], ['JC-211', 'بسته‌بندی دارویی · قزوین به تهران', 'تحویل نمونه ثبت شد', 'تکمیل‌شده']])}</section>`;
  if (tab === 'support') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">FOLLOW-UP QUEUE</span><h2>موارد پیگیری</h2></div><button class="button button-dark" data-demo-action="ticket">＋ ثبت پیگیری نمونه</button></div>${renderRows([['پیگیری موعد تحویل', 'JC-204 · قطعهٔ پلیمری', 'امروز، ۱۲:۰۰', 'در انتظار'], ['بازبینی درخواست بازدید', 'صنایع پلیمری مهر', 'فردا، ۰۹:۰۰', 'در صف'], ['تأیید دریافت نمونه', 'JC-211 · بسته‌بندی دارویی', '۲ روز پیش', 'بسته‌شده']])}</section>`;
  if (tab === 'factories') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">FACTORY REVIEW</span><h2>بررسی کارخانه‌ها و اسناد عرضه</h2><p>نشان تأیید فقط پس از بازدید واقعی صادر می‌شود؛ سند ناقص باید با دلیل روشن برگشت بخورد.</p></div><button class="dash-select" data-demo-action="filters">فیلتر وضعیت⌄</button></div>${renderRows([['تجهیزات پزشکی سپهر', 'مدارک تکمیلی درخواست شده', 'تهران · ثبت پایه', 'در انتظار'], ['صنایع پلیمری مهر', 'درخواست بازدید میدانی', 'البرز · ۳ خط تولید اعلام‌شده', 'بازبینی'], ['بسته‌بندی پارس سلامت', 'مدرک اختیار فروش · ناقص', 'محمولهٔ CH30 · نمونه', 'نیازمند اصلاح']])}<div class="admin-document-review"><div><b>مدرک اختیار فروش · شرکت پخش نمونهٔ سلامت</b><p>مدرک نمونه نیازمند بررسی خوانایی و صفحهٔ امضا است. تیم مدیریت باید علت بازگشت را ثبت کند.</p></div><div class="admin-document-actions"><button class="button button-outline" type="button" data-trade-action="adminDocReview">بازگشت با ذکر دلیل</button><button class="button button-light" type="button" data-trade-action="resubmitDocument">اصلاح و ارسال مجدد</button></div><small>فقط نمونه؛ هیچ مدرک واقعی قابل مشاهده نیست.</small></div></section>`;
  if (tab === 'reports' || tab === 'security') return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">PLATFORM TRUST</span><h2>${tab === 'reports' ? 'گزارش‌ها و موارد بررسی' : 'اعتماد و دسترسی'}</h2><p>فقط داده‌های دمو؛ هیچ تخلف یا تأیید واقعی ثبت نشده است.</p></div><button class="button button-outline" data-demo-action="filters">نمایش گزینه‌ها</button></div>${renderRows([['گزارش اطلاعات ناقص', 'پروفایل کارخانهٔ نمونه', 'امروز، ۰۹:۱۵', 'باز'], ['بررسی ادعای ظرفیت', 'کارخانهٔ نمونهٔ شمارهٔ ۰۳', 'دیروز، ۱۶:۲۰', 'در صف'], ['بازبینی محتوای آگهی', 'کالای در انبار · نمونه', '۲ روز پیش', 'بسته‌شده']])}</section>`;
  const label = role.nav.find(([key]) => key === tab)?.[1] || 'درخواست‌ها و پیشنهادها';
  const rows = tab === 'orders'
    ? [['JC-204', 'قطعهٔ پلیمری برای تجهیزات تشخیصی', 'نمونه در بررسی خریدار', '۲ روز تا موعد'], ['JC-198', 'براکت فلزی ماشین‌کاری‌شده', 'در حال تولید', '۶ روز تا موعد'], ['JC-211', 'جعبهٔ بسته‌بندی دارویی', 'تأیید نمونه', 'منتظر اقدام']]
    : [['RFQ-312', 'ساخت محفظهٔ دستگاه تشخیصی', '۲۴٬۰۰۰ قطعه · تهران', '۳ پیشنهاد'], ['RFQ-308', 'جعبهٔ مقوایی دارویی', '۱۲٬۰۰۰ عدد · قزوین', '۲ پیشنهاد'], ['RFQ-301', 'قطعهٔ پلیمری هولدر سرنگ', '۸٬۰۰۰ قطعه · البرز', '۱ پیشنهاد']];
  return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">${tab.toUpperCase()} · SAMPLE DATA</span><h2>${escapeHTML(label)}</h2><p>جزئیات و وضعیت‌ها صرفاً برای نمایش نمونه‌ هستند.</p></div><button class="button button-dark" data-demo-action="create">＋ مورد نمایشی جدید</button></div>${renderRows(rows)}</section>`;
}

function renderRows(rows) {
  return `<div class="dash-rows"><div class="dash-row dash-row-head"><span>شناسه / عنوان</span><span>جزئیات</span><span>آخرین وضعیت</span><span>اقدام</span></div>${rows.map(([title, detail, state, time]) => `<div class="dash-row"><b>${escapeHTML(title)}</b><span>${escapeHTML(detail)}</span><span class="dash-status status-review">${escapeHTML(state)}</span><button type="button" class="dash-row-action" data-demo-action="row" data-demo-title="${escapeHTML(title)}" data-demo-detail="${escapeHTML(detail)}" data-demo-state="${escapeHTML(state)} · ${escapeHTML(time)}">جزئیات <span>←</span></button></div>`).join('')}</div>`;
}

function renderInventoryDashboard() {
  return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">READY INVENTORY</span><h2>موجودی‌های قابل عرضه</h2><p>پیش‌نمایش مدیریتی موجودی‌ها؛ ثبت یا تغییر واقعی انجام نمی‌شود.</p></div><button class="button button-dark" data-trade-action="listStock">＋ افزودن آگهی نمونه</button></div><div class="dash-rows"><div class="dash-row dash-row-head"><span>کالا</span><span>موجودی اعلام‌شده</span><span>حداقل سفارش</span><span>وضعیت</span></div>${inventory.map((item) => `<div class="dash-row"><b>${escapeHTML(item.name)}</b><span>${escapeHTML(item.stock)} ${escapeHTML(item.unit)}</span><span>${escapeHTML(item.minimum)}</span><span class="dash-status status-review">نمونه · ${escapeHTML(item.city)}</span></div>`).join('')}</div></section>`;
}

function renderInventory() {
  const grid = document.querySelector('#inventoryGrid');
  if (!grid) return;
  grid.innerHTML = inventory.map((item, index) => `
    <article class="inventory-card">
      <div class="inventory-art"><img src="${ASSET_BASE}images/${escapeHTML(item.image)}" alt="تصویر محیط تولید؛ نه تصویر دقیق کالا" loading="lazy" /><span class="stock-art-index">موجودی · ۰${index + 1}</span><span class="stock-ready"><i></i> اعلام‌شده برای فروش</span><small class="stock-image-note">تصویر محیط تولید</small></div>
      <div class="inventory-card-body"><div class="inventory-card-meta"><span>${escapeHTML(item.category)}</span><span>${escapeHTML(item.city)}</span></div><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.note)}</p><div class="inventory-facts"><span><small>موجودی اعلام‌شده</small><b>${escapeHTML(item.stock)} ${escapeHTML(item.unit)}</b></span><span><small>حداقل سفارش</small><b>${escapeHTML(item.minimum)}</b></span></div><div class="inventory-card-foot"><span><b>${escapeHTML(item.seller)}</b><small>فروشندهٔ نمونه · راستی‌آزمایی نشده</small></span><button class="button button-outline" type="button" data-stock="${escapeHTML(item.id)}">درخواست خرید</button></div></div>
    </article>`).join('');
}

function showInventoryDetails(item) {
  modalContent.innerHTML = `
    <div class="modal-kicker">READY INVENTORY · SAMPLE LISTING</div><h2 id="modalTitle">${escapeHTML(item.name)}</h2>
    <p class="modal-lede">آگهی ساختگی برای نمایش تجربهٔ خرید کالای آماده؛ موجودی یا امکان فروش واقعی تأیید نشده است.</p>
    <div class="modal-detail-grid"><div class="detail-item"><small>گروه کالا</small><b>${escapeHTML(item.category)}</b></div><div class="detail-item"><small>محدوده</small><b>${escapeHTML(item.city)}</b></div><div class="detail-item"><small>موجودی اعلام‌شده</small><b>${escapeHTML(item.stock)} ${escapeHTML(item.unit)}</b></div><div class="detail-item"><small>حداقل سفارش</small><b>${escapeHTML(item.minimum)}</b></div><div class="detail-item"><small>قیمت</small><b>نیازمند استعلام از فروشنده</b></div><div class="detail-item"><small>فروشنده</small><b>${escapeHTML(item.seller)}</b></div></div>
    <div class="contact-locked"><span>i</span><span><b>پیش‌نمایش درخواست خرید</b>در نسخهٔ واقعی باید موجودی، قیمت، مجوز و مشخصات محصول بررسی شود. این دکمه هیچ سفارشی ثبت نمی‌کند.</span></div>
    <div class="modal-actions"><button class="button button-dark" type="button" id="stockInterest">ثبت پیش‌نمایش درخواست خرید <span>←</span></button><button class="button button-light" type="button" id="stockClose">بستن</button></div>`;
  openModal();
  document.querySelector('#stockClose').addEventListener('click', closeModal);
  document.querySelector('#stockInterest').addEventListener('click', () => {
    modalContent.innerHTML = `<div class="modal-kicker">REQUEST PREVIEW · NOT SENT</div><h2 id="modalTitle">پیش‌نمایش درخواست خرید آماده است.</h2><div class="confirm-panel"><strong>${escapeHTML(item.name)}</strong>فروشنده: ${escapeHTML(item.seller)}<br />درخواست فقط روی همین صفحه نمایش داده می‌شود و برای فروشنده ارسال نشده است.</div><div class="modal-actions"><button class="button button-dark" type="button" id="stockClose">متوجه شدم</button></div>`;
    document.querySelector('#stockClose').addEventListener('click', closeModal);
  });
}

function showDashboardAction(button) {
  const action = button.dataset.demoAction;
  const title = button.dataset.demoTitle || 'جزئیات اقدام';
  const detail = button.dataset.demoDetail || 'این پیش‌نمایش فقط برای نمایش مسیر کاربری است.';
  const state = button.dataset.demoState || 'هیچ تغییری در سامانهٔ واقعی انجام نمی‌شود.';
  if (action === 'quick') {
    const options = activeAccount.role === 'factory'
      ? [['opportunities','پاسخ به درخواست تولید'],['capacity','تقویم ظرفیت'],['settings','نمایهٔ کارخانه']]
      : activeAccount.role === 'buyer'
        ? [['requests','درخواست خرید'],['offers','مقایسهٔ پیشنهادها'],['orders','پیگیری سفارش‌ها']]
        : activeAccount.role === 'admin'
          ? [['factories','بررسی کارخانه و آگهی'],['reports','رسیدگی به گزارش'],['security','سابقهٔ دسترسی']]
          : [['logistics','هماهنگی تحویل'],['inventory','کالای در انبار'],['support','موارد پیگیری']];
    modalContent.innerHTML=`<div class="modal-kicker">ROLE SHORTCUTS · DEMO</div><h2 id="modalTitle">اقدام متناسب با نقش</h2><p class="modal-lede">انتخاب کنید کدام فضای کاری را باز کنید؛ مسیرها دادهٔ نمونه دارند.</p><div class="dash-quick-grid">${options.map(([tab,label])=>`<button class="dash-quick-choice" type="button" data-dash-tab="${tab}"><b>${label}</b><small>بازکردن بخش مربوطه</small></button>`).join('')}</div><div class="dash-panel-footnote">نمایشی و محلی؛ بدون ارسال، پرداخت یا ذخیره‌سازی.</div>`;
  } else if (action === 'quoteForm') {
    modalContent.innerHTML=`<div class="modal-kicker">QUOTE DRAFT · LOCAL PREVIEW</div><h2 id="modalTitle">پیش‌نویس پیشنهاد</h2><p class="modal-lede">اطلاعات ساختگی وارد کنید تا فقط پیش‌نمایش قیمت و شرایط نمایش داده شود.</p><form id="dashQuoteForm"><div class="form-grid"><div class="field"><label for="qItem">درخواست</label><select id="qItem"><option>RFQ-312 · محفظهٔ تشخیصی</option><option>RFQ-308 · جعبهٔ دارویی</option></select></div><div class="field"><label for="qUnit">قیمت هر واحد (تومان)</label><input id="qUnit" type="number" min="1" required></div><div class="field"><label for="qLead">زمان تحویل</label><input id="qLead" required placeholder="مثلاً ۲۸ روز کاری"></div><div class="field"><label for="qSample">نمونه و هزینه</label><input id="qSample" required placeholder="مثلاً ۸ روز · ۱٬۸۰۰٬۰۰۰ تومان"></div><div class="field full"><label for="qTerms">پرداخت و کنترل کیفیت</label><textarea id="qTerms" required placeholder="شرایط مرحله‌ای، نمونه و آزمون پذیرش"></textarea></div></div><div class="modal-actions"><button class="button button-dark" type="submit">نمایش پیش‌نویس</button></div></form><div class="dash-panel-footnote">پیشنهاد برای خریدار ارسال یا ذخیره نمی‌شود.</div>`;
  } else {
    const canLog = activeAccount.role === 'admin' || action === 'task' || action === 'activity';
    modalContent.innerHTML=`<div class="modal-kicker">${activeAccount.role==='admin'?'REVIEW / AUDIT SAMPLE':'WORK ITEM · SAMPLE'}</div><h2 id="modalTitle">${escapeHTML(title)}</h2><div class="confirm-panel"><strong>جزئیات</strong>${escapeHTML(detail)}<br><br><b>وضعیت / موعد:</b> ${escapeHTML(state)}</div><p class="modal-lede">در نسخهٔ واقعی، اقدام باید با مسئول، زمان و مدرک در تاریخچهٔ سازمان ثبت شود. این پیش‌نمایش چیزی را برای طرف دیگر ارسال نمی‌کند.</p><div class="modal-actions">${canLog?'<button class="button button-dark" type="button" data-demo-commit="'+escapeHTML(title)+'">ثبت اقدام نمایشی</button>':''}<button class="button button-light" type="button" data-trade-action="closeModal">بستن</button></div><div class="dash-panel-footnote">هر ثبت فقط در حافظهٔ همین نشست مرورگر می‌ماند.</div>`;
  }
  openModal();
}
function handleDashboardSubmit(event) {
  if (event.target?.id !== 'dashQuoteForm') return;
  event.preventDefault();
  const item=document.querySelector('#qItem').value, unit=document.querySelector('#qUnit').value, lead=document.querySelector('#qLead').value, sample=document.querySelector('#qSample').value, terms=document.querySelector('#qTerms').value;
  modalContent.innerHTML=`<div class="modal-kicker">QUOTE PREVIEW · NOT SENT</div><h2 id="modalTitle">پیش‌نویس آمادهٔ بازبینی</h2><div class="confirm-panel"><strong>${escapeHTML(item)}</strong>قیمت هر واحد: ${escapeHTML(unit)} تومان<br>تحویل: ${escapeHTML(lead)}<br>نمونه: ${escapeHTML(sample)}<br>پرداخت / QC: ${escapeHTML(terms)}</div><p class="dash-panel-footnote">این پیش‌نویس در نشست مرورگر باقی می‌ماند و به خریدار ارسال نمی‌شود.</p><div class="modal-actions"><button class="button button-dark" type="button" data-trade-action="closeModal">بستن</button></div>`;
}
function handleDashboardClick(event) {
  const tab=event.target.closest('[data-dash-tab]');
  if(tab && activeAccount){activeTab=tab.dataset.dashTab;closeModal();renderDashboard();return;}
  const stock=event.target.closest('[data-stock]');
  if(stock){const item=inventory.find(row=>row.id===stock.dataset.stock);if(item)showInventoryDetails(item);return;}
  const commit=event.target.closest('[data-demo-commit]');
  if(commit && activeAccount){dashboardEventLog.unshift({time:new Intl.DateTimeFormat('fa-IR',{hour:'2-digit',minute:'2-digit'}).format(new Date()),label:commit.dataset.demoCommit,role:roles[activeAccount.role].roleName});closeModal();renderDashboard();toast('اقدام نمونه در تاریخچهٔ محلی همین نشست ثبت شد.');return;}
  const action=event.target.closest('[data-demo-action]');
  if(action && activeAccount)showDashboardAction(action);
}

function updateDashboardTheme() {
  const toggle = document.querySelector('#dashThemeToggle');
  const isNight = document.documentElement.dataset.theme === 'night';
  toggle.setAttribute('aria-pressed', String(isNight));
  toggle.setAttribute('aria-label', isNight ? 'تغییر به حالت روز' : 'تغییر به حالت شب');
}

function initDemoExperience() {
  document.querySelector('#loginCta').onclick = loginInfo;
  document.querySelector('#dashboardLogout').addEventListener('click', exitDashboard);
  document.addEventListener('click', handleDashboardClick);
  document.addEventListener('submit', handleDashboardSubmit);
  document.querySelector('#dashThemeToggle').addEventListener('click', () => {
    document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'night' ? 'day' : 'night';
    updateDashboardTheme();
  });
  document.querySelector('#modalClose').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) closeModal();
  });
  renderInventory();
  updateDashboardTheme();
}

initDemoExperience();
