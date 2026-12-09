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
        <div class="field"><label for="demoUser">نام کاربری</label><input id="demoUser" name="username" autocomplete="off" required /></div>
        <div class="field"><label for="demoPass">گذرواژه</label><input id="demoPass" name="password" type="password" autocomplete="off" required /></div>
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
    const user = document.querySelector('#demoUser').value.trim();
    const password = document.querySelector('#demoPass').value;
    const account = accounts.find((item) => item.user === user && item.password === password);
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
  const tasks = role.tasks.map(([title, desc, time]) => `<div class="dash-task-row"><span class="dash-task-mark"></span><span class="dash-task-copy"><b>${escapeHTML(title)}</b><small>${escapeHTML(desc)}</small></span><span class="dash-task-time">${escapeHTML(time)}</span></div>`).join('');
  return `
    <div class="dash-kpi-grid">${metrics}</div>
    <div class="dash-overview-grid">
      <section class="dash-panel dash-chart-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">ACTIVITY OVERVIEW</span><h2>روند فعالیت بازار</h2></div><button class="dash-select" type="button" data-demo-action="period">۳۰ روز گذشته⌄</button></div><div class="dash-chart-legend"><span><i></i> تعامل‌های ثبت‌شده در نمونه</span><b>+۱۸٪ <small>نسبت به دورهٔ قبل</small></b></div><div class="dash-chart">${bars}</div><div class="dash-chart-labels"><span>هفتهٔ ۱</span><span>هفتهٔ ۲</span><span>هفتهٔ ۳</span><span>هفتهٔ ۴</span></div></section>
      <section class="dash-panel dash-task-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">ACTION QUEUE</span><h2>نیازمند توجه</h2></div><span class="dash-task-total">${String(role.tasks.length).padStart(2, '0')}</span></div><div class="dash-task-list">${tasks}</div><button class="dash-text-action" type="button" data-dash-tab="${activeAccount.role === 'factory' ? 'opportunities' : 'orders'}">دیدن همهٔ موارد <span>←</span></button></section>
    </div>
    <section class="dash-panel dash-lower-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">RECENT ACTIVITY</span><h2>آخرین تغییرات</h2></div><button class="dash-text-action" type="button" data-demo-action="activity">مشاهدهٔ گزارش <span>←</span></button></div><div class="dash-activity-table"><div class="dash-activity-head"><span>موضوع</span><span>وضعیت</span><span>آخرین به‌روزرسانی</span><span>مسئول</span></div><div class="dash-activity-row"><b>سفارش نمونهٔ قطعهٔ پلیمری</b><span class="dash-status status-review">در حال بررسی</span><span>امروز، ۱۰:۴۰</span><span>${escapeHTML(role.userName)}</span></div><div class="dash-activity-row"><b>درخواست ساخت محفظهٔ تشخیصی</b><span class="dash-status status-open">پیشنهاد تازه</span><span>دیروز، ۱۵:۲۰</span><span>تیم جورچین</span></div><div class="dash-activity-row"><b>نمونهٔ بسته‌بندی دارویی</b><span class="dash-status status-done">نمونه تأیید شد</span><span>۲ روز پیش</span><span>پارس سلامت</span></div></div></section>`;
}

function renderDashboardTab(role, tab) {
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
  return `<div class="dash-rows"><div class="dash-row dash-row-head"><span>شناسه / عنوان</span><span>جزئیات</span><span>آخرین وضعیت</span><span>اقدام</span></div>${rows.map(([title, detail, state, time]) => `<div class="dash-row"><b>${escapeHTML(title)}</b><span>${escapeHTML(detail)}</span><span class="dash-status status-review">${escapeHTML(state)}</span><button type="button" class="dash-row-action" data-demo-action="row">بررسی <span>←</span></button></div>`).join('')}</div>`;
}

function renderInventoryDashboard() {
  return `<section class="dash-panel"><div class="dash-panel-heading"><div><span class="dash-panel-kicker">READY INVENTORY</span><h2>موجودی‌های قابل عرضه</h2><p>پیش‌نمایش مدیریتی موجودی‌ها؛ ثبت یا تغییر واقعی انجام نمی‌شود.</p></div><button class="button button-dark" data-demo-action="stock">＋ افزودن آگهی نمونه</button></div><div class="dash-rows"><div class="dash-row dash-row-head"><span>کالا</span><span>موجودی اعلام‌شده</span><span>حداقل سفارش</span><span>وضعیت</span></div>${inventory.map((item) => `<div class="dash-row"><b>${escapeHTML(item.name)}</b><span>${escapeHTML(item.stock)} ${escapeHTML(item.unit)}</span><span>${escapeHTML(item.minimum)}</span><span class="dash-status status-review">نمونه · ${escapeHTML(item.city)}</span></div>`).join('')}</div></section>`;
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

function handleDashboardClick(event) {
  const tabButton = event.target.closest('[data-dash-tab]');
  if (tabButton) {
    activeTab = tabButton.dataset.dashTab;
    renderDashboard();
    return;
  }
  const stockButton = event.target.closest('[data-stock]');
  if (stockButton) {
    const item = inventory.find((row) => row.id === stockButton.dataset.stock);
    if (item) showInventoryDetails(item);
    return;
  }
  const actionButton = event.target.closest('[data-demo-action]');
  if (actionButton) toast('این اقدام در نمونه شبیه‌سازی نشده و هیچ تغییری ثبت نشد.');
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
  dashboardApp.addEventListener('click', handleDashboardClick);
  document.querySelector('#dashThemeToggle').addEventListener('click', () => {
    document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'night' ? 'day' : 'night';
    updateDashboardTheme();
  });
  document.querySelector('#modalClose').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) closeModal();
  });
  document.addEventListener('click', (event) => {
    const stockButton = event.target.closest('[data-stock]');
    if (stockButton) {
      const item = inventory.find((row) => row.id === stockButton.dataset.stock);
      if (item) showInventoryDetails(item);
    }
  });
  renderInventory();
  updateDashboardTheme();
}

initDemoExperience();
