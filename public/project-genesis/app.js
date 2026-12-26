const faDigits = "۰۱۲۳۴۵۶۷۸۹";
const fa = (value) => String(value).replace(/\d/g, (d) => faDigits[d]);
const money = (value) => fa(Number(value || 0).toLocaleString("en-US"));
const toman = (value) => `${money(value)} تومان`;
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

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
const genesisCapacity = [
  { id: "CP-01", factory: "کارخانهٔ نمونهٔ تزریق", product: "سرنگ ۱۰ میلی‌لیتر", window: "نیمهٔ دوم دی ۱۴۰۵", total: 80000, reserved: 20000, free: 60000, material: "با کارخانه", qc: "نمونه و آزمون پذیرش" },
  { id: "CP-02", factory: "کارخانهٔ نمونهٔ بسته‌بندی", product: "ست پانسمان", window: "هفتهٔ اول بهمن ۱۴۰۵", total: 30000, reserved: 8000, free: 22000, material: "با خریدار", qc: "بازرسی بسته" },
  { id: "CP-03", factory: "کارخانهٔ نمونهٔ پلیمر", product: "رابط سرم", window: "نیمهٔ دوم بهمن ۱۴۰۵", total: 45000, reserved: 0, free: 45000, material: "در مذاکره", qc: "تأیید نمونهٔ اولیه" },
];
const hospitalRequests = [
  { id: "RFQ-2401", product: "سرنگ استریل ۱۰ میلی‌لیتر", qty: "۶۰٬۰۰۰ عدد", due: "تا ۱۰ روز", city: "تهران", note: "خرید تکراری · مشخصات و مجوز الزامی" },
  { id: "RFQ-2394", product: "دستکش نیتریل معاینه", qty: "۲۰٬۰۰۰ عدد", due: "تا ۷ روز", city: "اصفهان", note: "سایز متوسط · تحویل یکجا" },
  { id: "RFQ-2388", product: "گاز استریل ۱۰×۱۰", qty: "۱۲٬۰۰۰ بسته", due: "تا ۱۴ روز", city: "البرز", note: "بستهٔ استریل · سری ساخت لازم" },
];
const stockListings = [
  { id: "ch30-fixed", industry: "medical", category: "medical-consumable", industryLabel: "تجهیزات پزشکی", categoryLabel: "مصرفی پزشکی", product: "ساکشن‌تیوب CH30", model: "CH30", spec: "طول ۲ متر · بسته‌بندی پلمب", quantity: 10000, unit: "عدد", minimum: 1000, city: "تهران", province: "tehran", shelfLifeMonths: 25, due: "تحویل این هفته", method: "fixed", unitPrice: 3800, batch: "CH30-T-1405-04", expiry: "۱۴۰۷/۱۰", seller: "شرکت پخش نمونهٔ سلامت", sellerStatus: "فروشندهٔ نمونه · احراز نشده", image: "packaging.webp", packaging: "کارتن پلمب، ۵۰ عدد در هر بستهٔ داخلی", docs: "فهرست سری ساخت و برگهٔ مشخصات نمایشی؛ مدرک واقعی در نمونه وجود ندارد.", shipping: "حمل از انبار با هماهنگی خریدار و فروشنده", settlement: "فاکتور فروشنده؛ پرداخت مستقیم به فروشنده در محصول واقعی" },
  { id: "ch30-sealed", industry: "medical", category: "medical-consumable", industryLabel: "تجهیزات پزشکی", categoryLabel: "مصرفی پزشکی", product: "ساکشن‌تیوب CH30", model: "CH30", spec: "طول ۲ متر · کارتن پلمب · سری ساخت نمونه", quantity: 5000, unit: "عدد", minimum: 1000, city: "البرز", province: "alborz", shelfLifeMonths: 24, due: "پایان مهلت: ۱۸ دی", method: "auction", unitPrice: 0, reserveFloor: 3500, batch: "CH30-A-1405-03", expiry: "۱۴۰۷/۰۹", seller: "عرضه‌کنندهٔ فرضی پزشکی", sellerStatus: "فروشندهٔ نمونه · احراز نشده", image: "plastic.webp", packaging: "کارتن پلمب؛ وضعیت و سلامت بسته باید پیش از معامله تأیید شود.", docs: "مدارک ساختگی برای نشان‌دادن سطح دسترسی سند.", shipping: "شرط حمل ثابت در پیشنهاد فروشنده: هماهنگی باربری با خریدار", settlement: "تسویهٔ مستقیم با فروشنده پس از توافق" },
  { id: "polymer-pack", industry: "polymer", category: "polymer-packaging", industryLabel: "بسته‌بندی پلیمری", categoryLabel: "ظرف و بسته‌بندی", product: "ظرف پلی‌پروپیلن دردار ۲۵۰ میلی‌لیتری", model: "PP-250", spec: "ظرف نمونهٔ خالی · بدون ادعای مصرف پزشکی", quantity: 4200, unit: "عدد", minimum: 500, city: "قزوین", province: "qazvin", shelfLifeMonths: null, due: "قابل تحویل پس از بازبینی", method: "fixed", unitPrice: 2100, batch: "PP-250-1405-02", expiry: "—", seller: "تأمین‌کنندهٔ فرضی پلیمری", sellerStatus: "فروشندهٔ نمونه · احراز نشده", image: "plastic.webp", packaging: "کارتن معمولی؛ وضعیت بسته‌بندی نیازمند بررسی است.", docs: "مدرک واقعی در این آگهی نمونه ارائه نشده است.", shipping: "هزینه و مسئولیت حمل در پیش‌فاکتور فروشنده درج شود", settlement: "فاکتور فروشنده؛ بدون پردازش پرداخت در این نسخه" },
];
const capacityWindows = [
  { id: "window-ch30", industryLabel: "تجهیزات پزشکی", categoryLabel: "مصرفی پزشکی", product: "ساکشن‌تیوب CH30", model: "CH30", spec: "طول ۲ متر · بسته‌بندی تکی", capacity: 20000, unit: "عدد", minimum: 10000, city: "تهران", window: "نیمهٔ دوم دی", start: "۱۴۰۵/۱۰/۱۵", end: "۱۴۰۵/۱۰/۳۰", delivery: "اوایل بهمن ۱۴۰۵", material: "تأمین مواد اولیه با خریدار؛ باید در پیشنهاد نهایی تأیید شود", packaging: "بسته‌بندی تکی", qc: "معیارهای آزمون و پذیرش باید پیش از قرارداد توافق شوند", brands: "با برند کارخانه، با برند سفارش‌دهنده", lastConfirmed: "۱۴۰۵/۰۹/۲۵", factory: "کارخانهٔ نمونهٔ تولید پزشکی", image: "equipment.webp" },
  { id: "window-pack", industryLabel: "تجهیزات پزشکی", categoryLabel: "بسته‌بندی پزشکی", product: "کارتن حمل کیت تشخیصی", model: "BOX-DX", spec: "مقوای چندلایه · چاپ تک‌رنگ", capacity: 18000, unit: "عدد", minimum: 3000, city: "تهران", window: "هفتهٔ اول بهمن", start: "۱۴۰۵/۱۱/۰۱", end: "۱۴۰۵/۱۱/۰۸", delivery: "تا ۲۰ بهمن ۱۴۰۵", material: "مقوا با مشخصات مورد تأیید خریدار", packaging: "بسته‌بندی پالت‌شده", qc: "نمونهٔ ابعادی و آزمون استحکام پیش از تولید", brands: "با برند کارخانه، با برند سفارش‌دهنده", lastConfirmed: "۱۴۰۵/۰۹/۲۲", factory: "واحد نمونهٔ چاپ و بسته‌بندی", image: "packaging.webp" },
  { id: "window-polymer", industryLabel: "بسته‌بندی پلیمری", categoryLabel: "ظرف و بسته‌بندی", product: "ظرف PP دردار ۲۵۰ میلی‌لیتری", model: "PP-250", spec: "تزریق پلاستیک · مشخصات گرید باید نهایی شود", capacity: 12000, unit: "عدد", minimum: 5000, city: "قزوین", window: "نیمهٔ دوم بهمن", start: "۱۴۰۵/۱۱/۱۵", end: "۱۴۰۵/۱۱/۲۸", delivery: "تا ۱۰ اسفند ۱۴۰۵", material: "مسئولیت مواد و گرید در استعلام تعیین شود", packaging: "کارتن یا بسته‌بندی مورد توافق", qc: "نمونهٔ اولیه و ابعاد پیش از تولید تأیید شود", brands: "با برند کارخانه، با برند سفارش‌دهنده", lastConfirmed: "۱۴۰۵/۰۹/۲۴", factory: "واحد نمونهٔ تزریق پلیمری", image: "plastic.webp" },
];
const warehouse = [
  { id: "stock-01", name: "جعبهٔ مقوایی دارویی ساده", category: "بسته‌بندی دارویی", stock: "۱۸٬۰۰۰", unit: "عدد", minimum: "۳٬۰۰۰ عدد", city: "تهران", seller: "بسته‌بندی پارس سلامت", image: "packaging.webp", note: "بدون چاپ؛ مناسب برای بررسی ابعاد و مشخصات پیش از سفارش." },
  { id: "stock-02", name: "بدنهٔ پلیمری تجهیزات تشخیصی", category: "قطعهٔ پلیمری", stock: "۲٬۵۰۰", unit: "قطعه", minimum: "۵۰۰ قطعه", city: "کرج", seller: "پلیمر دقیق البرز", image: "plastic.webp", note: "قطعهٔ نیمه‌ساخته؛ وضعیت مونتاژ و انطباق باید جداگانه بررسی شود." },
  { id: "stock-03", name: "براکت فلزی دستگاه تشخیصی", category: "ماشین‌کاری فلز", stock: "۴۲۰", unit: "قطعه", minimum: "۵۰ قطعه", city: "قزوین", seller: "ماشین‌کاری آذرخش", image: "equipment.webp", note: "قطعهٔ نمونه برای نمایش؛ نقشه و تلرانس باید با خریدار تطبیق داده شود." },
  { id: "stock-04", name: "کاور پارچه‌ای غیر استریل", category: "منسوجات پزشکی", stock: "۹٬۰۰۰", unit: "عدد", minimum: "۱٬۵۰۰ عدد", city: "تهران", seller: "منسوجات سپیدار", image: "hero.webp", note: "غیر استریل؛ هرگونه ادعای کاربری یا استاندارد نیازمند راستی‌آزمایی است." },
];
const factories = [
  { id: "fc-01", name: "واحد نمونهٔ بسته‌بندی ۰۱", industry: "pharma", industryLabel: "بسته‌بندی دارویی", productFamily: "جعبهٔ ثانویه و بروشور قرص", materials: "مقوا و کاغذ چاپی", qualityDocs: "مدارک/مجوز: در نمونه اعلام نشده", sample: "نمونهٔ چاپی", city: "تهران", area: "شمس‌آباد", capacity: "۱۸۰٬۰۰۰", capacityUnit: "جعبه / ماه", min: 5000, minLabel: "۵٬۰۰۰ جعبه", process: "چاپ، دایکات و ساخت جعبهٔ بیرونی", tags: "چاپ افست، جعبهٔ ثانویه، بروشور", lead: "۱۲ تا ۱۸ روز", description: "نمونهٔ نمایشی برای بسته‌بندی ثانویهٔ اقلام دارویی؛ ظرفیت واقعی، مجوزهای لازم، سازگاری فایل و روش کنترل چاپ باید مستند و بررسی شود.", machines: "چاپ افست ۵ رنگ، دایکات تخت، لمینیتور رول", image: "packaging.webp" },
  { id: "fc-02", name: "واحد نمونهٔ قطعات پلیمری ۰۲", industry: "polymer", industryLabel: "قطعات پلیمری پزشکی", productFamily: "اجزای پلیمری سرنگ", materials: "PP / PE؛ گرید باید مشخص شود", qualityDocs: "مدارک/مجوز: در نمونه اعلام نشده", sample: "نمونهٔ ابعادی", city: "اصفهان", area: "شهرک صنعتی جی", capacity: "۳۲", capacityUnit: "تن / ماه", min: 2000, minLabel: "۲٬۰۰۰ کیلوگرم", process: "تزریق قطعات پلیمری بر پایهٔ نقشه", tags: "تزریق پلاستیک، PP / PE، قالب‌سازی", lead: "۲۰ تا ۳۰ روز", description: "نمونهٔ نمایشی برای قطعاتی مانند بدنه یا اجزای سرنگ. گرید مواد، تلرانس، الزامات مصرف و هرگونه فرایند استریل باید جداگانه بررسی شود؛ هیچ تأییدیه‌ای مفروض نیست.", machines: "دستگاه تزریق ۱۸۰ تن، دستگاه تزریق ۳۵۰ تن، آسیاب و خشک‌کن", image: "plastic.webp" },
  { id: "fc-03", name: "واحد نمونهٔ قطعات فلزی تجهیزات پزشکی ۰۳", industry: "metal", industryLabel: "ماشین‌کاری تجهیزات پزشکی", productFamily: "براکت نگهدارندهٔ حسگر دستگاه تشخیصی پزشکی", materials: "استیل ۳۰۴ یا آلومینیوم طبق نقشهٔ فنی", qualityDocs: "مدارک/مجوز: در نمونه اعلام نشده", sample: "نمونهٔ ابعادی / اولیه", city: "البرز", area: "اشتهارد", capacity: "۴٬۰۰۰", capacityUnit: "ساعت ماشین / ماه", min: 25, minLabel: "۲۵ قطعه", process: "ماشین‌کاری CNC براکت دستگاه تشخیصی", tags: "قطعات دستگاه تشخیصی، ماشین‌کاری CNC، نمونه‌سازی", lead: "۷ تا ۱۴ روز", description: "نمونهٔ نمایشی برای براکت نگهدارندهٔ حسگر در دستگاه تشخیصی پزشکی. نقشه، جنس، تلرانس، پرداخت سطح و معیار بازرسی باید پیش از سفارش مشخص شوند؛ هیچ گواهی یا مجوزی مفروض نیست.", machines: "مرکز CNC سه‌محور، تراش CNC، CMM اندازه‌گیری", image: "equipment.webp" },
  { id: "fc-04", name: "واحد نمونهٔ منسوجات ۰۴", industry: "textile", industryLabel: "منسوجات پزشکی", productFamily: "رول منسوج نبافته برای گان", materials: "PP SMS؛ مشخصات مصرف باید تأیید شود", qualityDocs: "مدارک/مجوز: در نمونه اعلام نشده", sample: "نمونهٔ پارچه", city: "اصفهان", area: "خمینی‌شهر", capacity: "۲۴٬۰۰۰", capacityUnit: "متر / ماه", min: 1000, minLabel: "۱٬۰۰۰ متر", process: "تولید و تکمیل منسوج نبافته", tags: "منسوج نبافته، PP SMS، نمونه‌گیری", lead: "۱۵ تا ۲۵ روز", description: "نمونهٔ نمایشی برای مواد اولیهٔ پوشش و گان. گرماژ، لایه‌بندی، خواص موردنیاز و تناسب با کاربرد باید پیش از سفارش بررسی شود؛ این کارت ادعای پزشکی یا استریلیتی ندارد.", machines: "خط تولید منسوج، خط تکمیل، کنترل گرماژ", image: "hero.webp" },
  { id: "fc-05", name: "واحد نمونهٔ کارتن پزشکی ۰۵", industry: "pharma", industryLabel: "بسته‌بندی تجهیزات پزشکی", productFamily: "کارتن حمل کیت تشخیصی", materials: "مقوای چندلایه و کاغذ چاپی", qualityDocs: "مدارک/مجوز: در نمونه اعلام نشده", sample: "نمونهٔ چاپ و استحکام", city: "قزوین", area: "شهرک صنعتی لیا", capacity: "۹۰٬۰۰۰", capacityUnit: "کارتن / ماه", min: 800, minLabel: "۸۰۰ کارتن", process: "چاپ و تبدیل کارتن حمل", tags: "فلکسو، کارتن حمل، چاپ تک‌رنگ", lead: "۱۰ تا ۱۶ روز", description: "نمونهٔ نمایشی برای بسته‌بندی ثانویه و حمل کیت‌های تشخیصی، نه بسته‌بندی اولیه یا استریل. ابعاد، استحکام و روش آزمون نمونه باید با خریدار توافق شود.", machines: "چاپ فلکسو دو رنگ، چاک‌زن، لب‌چسب", image: "packaging.webp" },
  { id: "fc-06", name: "واحد نمونهٔ قطعات فلزی ۰۶", industry: "metal", industryLabel: "قطعات تجهیزات پزشکی", productFamily: "بدنه و پایهٔ دستگاه تشخیصی", materials: "استیل ۳۰۴ یا آلومینیوم؛ طبق سفارش", qualityDocs: "مدارک/مجوز: در نمونه اعلام نشده", sample: "نمونهٔ مونتاژی", city: "تهران", area: "چهاردانگه", capacity: "۱۲۰", capacityUnit: "قطعه / ماه", min: 10, minLabel: "۱۰ قطعه", process: "برش لیزر، خم‌کاری و مونتاژ ورق", tags: "لیزر فایبر، خم CNC، نمونه‌سازی", lead: "۸ تا ۱۲ روز", description: "نمونهٔ نمایشی برای بدنه و پایهٔ تجهیزات تشخیصی براساس فایل فنی. جنس نهایی، لبه‌زدایی، پوشش سطح و معیار پذیرش باید در قرارداد تعریف شود.", machines: "لیزر فایبر ۳ کیلووات، پرس برک CNC، جوش CO2", image: "equipment.webp" },
];
const productionRequests = [
  { id: "rq-01", sector: "بسته‌بندی دارویی", buyer: "برند دارویی نمونه", buyerKind: "تولیدکنندهٔ دارو", age: "امروز", title: "چاپ جعبه و بروشور برای قرص", description: "جعبهٔ بیرونی با چاپ چندرنگ و بروشور تاخورده. فایل آماده است؛ نمونهٔ چاپی و تأیید خوانایی پیش از تیراژ لازم است. بسته‌بندی اولیهٔ دارو موضوع این درخواست نیست.", quantity: "۲۰٬۰۰۰ جعبه", deadline: "تا ۳ هفتهٔ آینده", location: "تهران یا البرز", sample: "نمونهٔ چاپی لازم است", qualityDocs: "مدارک چاپ/مجوز: برای بررسی", responses: 3 },
  { id: "rq-02", sector: "قطعات پلیمری پزشکی", buyer: "سازندهٔ تجهیزات پزشکی نمونه", buyerKind: "تولیدکنندهٔ تجهیزات", age: "امروز", title: "تزریق اجزای پلیمری سرنگ", description: "قطعات بر پایهٔ نقشه با مادهٔ پیشنهادی PP یا PE؛ گرید دقیق باید از سوی خریدار تأیید شود. نمونهٔ ابعادی، ردیابی مواد و توضیح فرایندهای در دسترس درخواست شده؛ استریل‌بودن مفروض نیست.", quantity: "۲۵٬۰۰۰ قطعه", deadline: "ماه آینده", location: "تهران، البرز یا اصفهان", sample: "نمونهٔ ابعادی لازم است", qualityDocs: "مستندات مواد و فرایند: درخواست شده", responses: 2 },
  { id: "rq-03", sector: "قطعات فلزی تجهیزات پزشکی", buyer: "تیم طراحی ابزار تشخیصی", buyerKind: "شرکت مهندسی", age: "دیروز", title: "ساخت براکت استیل از روی نقشه", description: "ماشین‌کاری CNC، تلرانس هدف ±۰٫۱ میلی‌متر و گواهی جنس در صورت دسترس. نقشه و معیار بازرسی پس از گفتگوی اولیه ارائه می‌شود؛ نمونهٔ اولیه لازم است.", quantity: "۳۵۰ قطعه", deadline: "۱۰ روز کاری", location: "تهران، قزوین یا البرز", sample: "نمونهٔ اولیه لازم است", qualityDocs: "ردیابی جنس و بازرسی: اعلام شود", responses: 4 },
  { id: "rq-04", sector: "منسوجات پزشکی", buyer: "تأمین‌کنندهٔ پوشش درمانی نمونه", buyerKind: "تأمین‌کنندهٔ محصولات درمانی", age: "۲ روز پیش", title: "تولید رول منسوج نبافته برای گان", description: "رول PP SMS با گرماژ هدف ۳۵ گرم بر مترمربع؛ ساختار لایه‌ها و خواص موردنیاز باید پیش از قیمت نهایی تأیید شود. هیچ ادعای انطباق یا استریلیتی مفروض نیست.", quantity: "۲٬۵۰۰ متر", deadline: "۶ هفتهٔ آینده", location: "اصفهان یا تهران", sample: "نمونهٔ پارچه لازم است", qualityDocs: "مشخصات فنی و آزمون‌ها: درخواست شود", responses: 1 },
  { id: "rq-05", sector: "بسته‌بندی تجهیزات پزشکی", buyer: "تولیدکنندهٔ کیت تشخیصی نمونه", buyerKind: "تولیدکنندهٔ تجهیزات", age: "۳ روز پیش", title: "کارتن حمل برای کیت تشخیصی", description: "کارتن چندلایه با چاپ تک‌رنگ برای حمل محصول؛ نمونهٔ ابعادی و بررسی استحکام پیش از سفارش لازم است. درخواست دربارهٔ بسته‌بندی حمل است، نه بسته‌بندی استریل.", quantity: "۱٬۲۰۰ کارتن", deadline: "۲ هفته", location: "قزوین یا تهران", sample: "نمونهٔ ابعادی لازم است", qualityDocs: "نتیجهٔ آزمون نمونه: ثبت شود", responses: 2 },
  { id: "rq-06", sector: "قطعات فلزی تجهیزات پزشکی", buyer: "سازندهٔ دستگاه آزمایشگاهی نمونه", buyerKind: "تولیدکنندهٔ تجهیزات", age: "۴ روز پیش", title: "برش و خم پایهٔ استیل دستگاه", description: "ورق استیل با ضخامت هدف ۱٫۵ میلی‌متر؛ فایل برش موجود است. لبه‌زدایی، پرداخت و کنترل ابعادی باید در پیشنهاد مشخص شود.", quantity: "۹۰ ست", deadline: "۳ هفته", location: "تهران و اطراف", sample: "یک ست نمونه در صورت امکان", qualityDocs: "گزارش کنترل ابعاد: مطلوب", responses: 3 },
  { id: "rq-07", sector: "ظرف و بسته‌بندی دارویی", buyer: "شرکت محصولات دارویی نمونه", buyerKind: "تولیدکنندهٔ دارو", age: "امروز", title: "تولید ظرف دردار PP برای قرص", description: "ظرف ۲۵۰ میلی‌لیتری پلی‌پروپیلن با درب پیچی، رنگ طبیعی یا سفید. گرید ماده، ابعاد، نمونهٔ اولیه و آزمون سازگاری باید پیش از تولید اصلی بررسی شود؛ کاربرد و الزامات نهایی را خریدار تأیید می‌کند.", quantity: "۱۲٬۰۰۰ ظرف", deadline: "تحویل تا ۳۰ روز آینده", location: "تهران یا البرز", sample: "نمونهٔ اولیه لازم است", qualityDocs: "مدارک مواد/کاربرد: درخواست شود", responses: 0 },
];
const ch30Quotes = [
  { id: "q-1", factory: "کارخانهٔ فرضی سپهر", unitPrice: 3150, lead: "۲۸ روز کاری", sample: "نمونه در ۸ روز · ۱٬۸۰۰٬۰۰۰ تومان", valid: "تا ۱۸ دی", pay: "۳۰٪ پیش‌پرداخت · طبق توافق", qc: "طرح کنترل کیفیت نیازمند توافق" },
  { id: "q-2", factory: "تولیدکنندهٔ نمونهٔ البرز", unitPrice: 3380, lead: "۲۲ روز کاری", sample: "نمونه در ۶ روز · ۲٬۲۰۰٬۰۰۰ تومان", valid: "تا ۲۰ دی", pay: "قابل توافق بین طرفین", qc: "ارائهٔ نمونه پیش از تولید" },
  { id: "q-3", factory: "کارخانهٔ فرضی آریا", unitPrice: 2990, lead: "۳۵ روز کاری", sample: "هزینهٔ نمونه نیازمند مذاکره", valid: "تا ۱۶ دی", pay: "پیشنهاد مرحله‌ای", qc: "جزئیات آزمون در قرارداد مشخص شود" },
];
const factorySchedule = [
  { product: "ساکشن‌تیوب CH30 · بسته‌بندی تکی", window: "نیمهٔ دوم دی ۱۴۰۵", total: "۲۰٬۰۰۰", reserved: "۸٬۰۰۰", free: "۱۲٬۰۰۰", material: "با خریدار", packing: "بسته‌بندی تکی", qc: "نمونه و آزمون پذیرش", brand: "هر دو مسیر", last: "۱۴۰۵/۰۹/۲۵" },
  { product: "کارتن حمل کیت تشخیصی BOX-DX", window: "هفتهٔ اول بهمن ۱۴۰۵", total: "۱۸٬۰۰۰", reserved: "۶٬۰۰۰", free: "۱۲٬۰۰۰", material: "با کارخانه", packing: "پالت‌شده", qc: "نمونهٔ ابعادی", brand: "برند کارخانه / سفارش‌دهنده", last: "۱۴۰۵/۰۹/۲۲" },
  { product: "قطعهٔ پلیمری PP-250", window: "نیمهٔ دوم بهمن ۱۴۰۵", total: "۱۲٬۰۰۰", reserved: "۰", free: "۱۲٬۰۰۰", material: "در مذاکره", packing: "کارتن", qc: "تأیید نمونهٔ اولیه", brand: "برند کارخانه", last: "۱۴۰۵/۰۹/۲۴" },
];

const accounts = [
  { role: "hospital", title: "بیمارستان / خریدار", user: "buyer@joorchin.demo", password: "Kharidar1405!" },
  { role: "supplier", title: "کارخانه / تأمین‌کننده", user: "factory@joorchin.demo", password: "Sana1405!" },
  { role: "logistics", title: "لجستیک و هماهنگی سفارش", user: "orders@joorchin.demo", password: "Peygiri1405!" },
  { role: "admin", title: "مدیر سکو", user: "admin@joorchin.demo", password: "JoorchinAdmin1405!" },
  { role: "finance", title: "مالی", user: "finance@genesis.demo", password: "Mali1405!" },
  { role: "compliance", title: "انطباق و کیفیت", user: "quality@genesis.demo", password: "Keyfiat1405!" },
];

const roles = {
  hospital: { name: "بیمارستان نمونهٔ تهران", user: "کارشناس خرید", title: "بیمارستان / خریدار", nav: [["overview", "نمای کلی"], ["requests", "درخواست‌ها"], ["quotes", "پیشنهادها"], ["approvals", "تأیید خرید"], ["orders", "سفارش‌ها"], ["ai", "پیشنهاد هوشمند"], ["settings", "حساب کاربری"]] },
  supplier: { name: "کارگاه آریا تجهیز", user: "مدیر کارخانه", title: "کارخانه / تأمین‌کننده", nav: [["overview", "نمای کلی"], ["opportunities", "درخواست‌های تولید"], ["orders", "سفارش‌های فعال"], ["capacity", "ظرفیت و ماشین‌آلات"], ["catalog", "کاتالوگ و قیمت"], ["lots", "سری ساخت و انبار"], ["surplus", "موجودی مازاد"], ["import", "ورود ERP / Excel"], ["settings", "نمایهٔ کارخانه"]] },
  logistics: { name: "میز عملیات", user: "هماهنگ‌کننده", title: "لجستیک و هماهنگی سفارش", nav: [["overview", "نمای عملیات"], ["orders", "جریان سفارش‌ها"], ["shipments", "محموله‌ها و تحویل"], ["inventory", "کالای در انبار"], ["storage", "شرایط نگهداری"], ["support", "موارد پیگیری"], ["exceptions", "مغایرت حمل"]] },
  admin: { name: "مدیریت سکو", user: "مدیر نمونه", title: "مدیر سکو", nav: [["overview", "سلامت بازار"], ["factories", "بررسی کارخانه‌ها"], ["reports", "گزارش‌ها"], ["orders", "سفارش‌های پرریسک"], ["compliance", "انطباق و مجوز"], ["access", "دسترسی و سابقه"]] },
  finance: { name: "میز مالی", user: "کارشناس مالی", title: "مالی", nav: [["overview", "نمای مالی"], ["invoices", "فاکتور و مطالبات"], ["settlement", "تسویهٔ مستقیم"], ["savings", "هزینهٔ کل تأمین"]] },
  compliance: { name: "میز کیفیت", user: "بازبین مجوز", title: "انطباق و کیفیت", nav: [["overview", "صف کیفیت"], ["licenses", "مجوزها"], ["lots", "بچ و فراخوان"], ["returns", "مرجوعی"]] },
};

const defaultOrders = () => ({
  readyQty: 10000,
  readyStatus: "در انتظار پیش‌فاکتور فروشنده",
  readyNext: "فروشنده · صدور فاکتور",
  readyDue: "این هفته",
  factoryQty: 20000,
  factoryStatus: "۳ پیشنهاد برای مقایسه",
  factoryNext: "خریدار · انتخاب و تأیید انسانی",
  factoryName: "در انتظار انتخاب کارخانه",
  factoryDue: "پس از تأیید کارخانه",
  selectedQuote: "",
  humanApproved: false,
  reservation: null,
  jc204: "در حال تولید · QC پیش از بسته‌بندی",
  jc204Next: "کارخانه · ثبت گزارش",
  jc198: "آمادهٔ ارسال · بارنامه ثبت نشده",
  jc198Next: "فروشنده · ثبت ارسال",
  jc211: "تحویل‌شده · پذیرش خریدار معوق",
  jc211Next: "خریدار · پذیرش یا مغایرت",
  syringeQuote: "",
  syringeApproved: false,
  syringeFulfilled: false,
  syringeShipped: false,
  syringeReceived: false,
  mismatch: "",
  events: [{ date: "۱۴۰۵/۱۰/۰۸ · نمونه", label: "خرید ۱۰٬۰۰۰ عدد موجودی آماده در نمونه ثبت شد", actor: "خریدار", next: "صدور پیش‌فاکتور فروشنده" }],
  audit: [],
});

const state = {
  role: null,
  tab: "overview",
  query: "",
  view: "factories",
  importStage: "idle",
  publishedLots: false,
  licenseReturned: false,
  licenseResubmitted: false,
  aiDecision: null,
  documentReason: "",
  orders: loadOrders(),
};

function loadOrders() {
  try {
    const saved = sessionStorage.getItem("genesis-shared-orders");
    return saved ? { ...defaultOrders(), ...JSON.parse(saved) } : defaultOrders();
  } catch {
    return defaultOrders();
  }
}
function saveOrders() {
  sessionStorage.setItem("genesis-shared-orders", JSON.stringify(state.orders));
}
function addEvent(label, actor, next) {
  state.orders.events.push({ date: "۱۴۰۵/۱۰/۰۸ · نمونه", label, actor, next });
  state.orders.audit.unshift({ time: new Intl.DateTimeFormat("fa-IR", { hour: "2-digit", minute: "2-digit" }).format(new Date()), label, role: actor });
  saveOrders();
  renderTracker();
  if (state.role) renderDashboard();
}

function toast(message) {
  const node = $("#toast");
  node.textContent = message;
  node.classList.remove("hidden");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => node.classList.add("hidden"), 2800);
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
function note(text) {
  return `<p class="note">${esc(text)}</p>`;
}
function facts(pairs) {
  return `<div class="facts">${pairs.map(([label, value]) => `<span><small>${esc(label)}</small><b>${value}</b></span>`).join("")}</div>`;
}
function table(headers, rows) {
  return `<div class="table-wrap"><table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function kpi(items) {
  return `<div class="kpis">${items.map(([label, value, noteText]) => `<div class="kpi"><span>${label}</span><b>${value}</b><span>${noteText}</span></div>`).join("")}</div>`;
}

function offerCard(item) {
  return `<article class="card"><div class="card-art"><span>${esc(item.category === "syringe" ? "مصرفی پزشکی" : item.category === "glove" ? "حفاظت فردی" : "پانسمان")}</span><span>${esc(item.lot)}</span></div><span class="sample">دادهٔ نمونه</span><h3>${esc(item.product)}</h3><p>${esc(item.supplier)}${item.partner ? " · شریک صنعتی پیشنهادی، بدون اولویت رتبه‌بندی" : ""}</p>${facts([["موجودی", `${money(item.stock)} عدد`], ["قیمت واحد", `${money(item.price)} تومان`], ["سری / انقضا", `${esc(item.lot)} · ${esc(item.expiry)}`], ["حداقل سفارش", money(item.moq)], ["موعد", esc(item.lead)]])}<div class="card-foot"><span class="tag">${esc(item.city)}</span><button class="button button-outline button-small" type="button" data-offer="${item.id}">جزئیات و استعلام</button></div></article>`;
}
function stockCard(item) {
  const price = item.method === "fixed" ? `<p><b>${toman(item.unitPrice)}</b> · قیمت قطعی نمونه</p>` : `<p><b>${esc(item.due)}</b> · حراج محرمانه</p>`;
  const action = item.method === "fixed"
    ? `<button class="button button-dark button-small" type="button" data-stock-buy="${item.id}">خرید با قیمت قطعی</button>`
    : `<button class="button button-dark button-small" type="button" data-auction-bid="${item.id}">ثبت پیشنهاد محرمانه</button>`;
  return `<article class="card trade-card"><img class="listing-photo" src="images/${item.image}" alt="تصویر نمونه از بسته‌بندی یا محیط تولید؛ نه تصویر دقیق کالا"><span class="sample">${item.method === "fixed" ? "قیمت قطعی" : "حراج محرمانه"} · نمونه</span><h3>${esc(item.product)}${item.product.includes(item.model) ? "" : " " + esc(item.model)}</h3><p>${esc(item.spec)} · ${esc(item.industryLabel)} / ${esc(item.categoryLabel)}</p>${facts([["موجودی", `${fa(item.quantity)} ${item.unit}`], ["حداقل خرید", `${fa(item.minimum)} ${item.unit}`], ["محل انبار", esc(item.city)], ["موعد", esc(item.due)], ["سری / انقضا", `${esc(item.batch)} · ${esc(item.expiry)}`]])}${price}<div class="card-foot"><span>${esc(item.sellerStatus)}</span><button class="button button-outline button-small" type="button" data-stock-open="${item.id}">جزئیات</button></div><div class="actions">${action}</div></article>`;
}
function capacityWindowCard(item) {
  const held = state.orders.reservation?.windowId === item.id ? state.orders.reservation.quantity : 0;
  const free = Math.max(item.capacity - held, 0);
  return `<article class="card"><img class="listing-photo" src="images/${item.image}" alt="تصویر نمونه از کارخانه؛ ظرفیت واقعی را تأیید نمی‌کند"><span class="sample">بازهٔ نمونه · ${esc(item.window)}</span><h3>${esc(item.product)} ${esc(item.model)}</h3><p>${esc(item.spec)} · ${esc(item.factory)}</p>${facts([["ظرفیت قابل سفارش", `${fa(free)} ${item.unit}`], ["حداقل سفارش", `${fa(item.minimum)} ${item.unit}`], ["بازهٔ تولید", `${esc(item.start)} تا ${esc(item.end)}`], ["موعد تحویل", esc(item.delivery)]])}<p class="dash-note">آخرین تأیید ظرفیت: ${esc(item.lastConfirmed)}</p><button class="button button-dark button-small" type="button" data-capacity-detail="${item.id}">مشاهده و استعلام ساخت</button></article>`;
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
function renderReady() {
  const query = ($("#marketSearch")?.value || "").trim();
  const industry = $("#readyIndustryFilter").value;
  const category = $("#readyCategoryFilter").value;
  const method = $("#readyMethodFilter").value;
  const model = $("#readyModelFilter").value;
  const province = $("#readyProvinceFilter").value;
  const minQuantity = $("#readyQuantityFilter").value === "all" ? 0 : Number($("#readyQuantityFilter").value);
  const shelfLife = $("#readyShelfLifeFilter").value;
  const matches = stockListings.filter((item) => {
    const hay = `${item.product} ${item.model} ${item.spec} ${item.seller}`;
    return (!query || hay.includes(query) || query.includes("CH30") && item.model === "CH30")
      && (industry === "all" || item.industry === industry)
      && (category === "all" || item.category === category)
      && (model === "all" || item.model === model)
      && (method === "all" || item.method === method)
      && (province === "all" || item.province === province)
      && item.quantity >= minQuantity
      && (shelfLife === "all" || (shelfLife === "none" ? item.shelfLifeMonths == null : item.shelfLifeMonths != null && item.shelfLifeMonths >= Number(shelfLife)));
  });
  $("#readyListingGrid").innerHTML = matches.map(stockCard).join("") || `<p>موجودی منطبق پیدا نشد. فیلترها را تغییر دهید یا درخواست خرید ثبت کنید.</p>`;
  const applied = ["readyIndustryFilter", "readyCategoryFilter", "readyMethodFilter", "readyModelFilter", "readyProvinceFilter", "readyQuantityFilter", "readyShelfLifeFilter"].filter((id) => $(`#${id}`).value !== "all").length;
  $("#readyFilterState").textContent = applied ? `${fa(applied)} فیلتر فعال · ${fa(matches.length)} نتیجه` : `همهٔ آگهی‌ها · ${fa(matches.length)} نتیجه`;
}
function renderFactories() {
  const q = $("#factorySearch").value.trim();
  const industry = $("#industryFilter").value;
  const location = $("#locationFilter").value;
  const min = $("#minOrderFilter").value;
  const filtered = factories.filter((item) => {
    const text = `${item.name} ${item.industryLabel} ${item.city} ${item.area} ${item.process} ${item.tags}`;
    return (!q || text.includes(q)) && (industry === "all" || item.industry === industry) && (location === "all" || item.city === location) && (min === "all" || (min === "small" ? item.min <= 1000 : item.min <= 10000));
  });
  $("#factoryGrid").innerHTML = filtered.map((item) => `<article class="card factory-card"><img class="listing-photo" src="images/${item.image}" alt="تصویر نمونه از محیط تولید"><span class="sample">بازدیدنشده · نمونه</span><h3>${esc(item.name)}</h3><p>${esc(item.city)}، ${esc(item.area)} · ${esc(item.industryLabel)}</p>${facts([["گروه محصول", esc(item.productFamily)], ["ظرفیت آزاد", `${esc(item.capacity)} ${esc(item.capacityUnit)}`], ["حداقل سفارش", esc(item.minLabel)], ["زمان معمول", esc(item.lead)]])}<p>${esc(item.process)}</p><button class="button button-outline button-small" type="button" data-factory="${item.id}">نمایه</button></article>`).join("");
  $("#factoryResultCount").textContent = `${fa(filtered.length)} ظرفیت`;
  $("#emptyFactories").classList.toggle("hidden", filtered.length > 0);
  $("#factoryGrid").classList.toggle("hidden", filtered.length === 0);
}
function requestCard(item, featured) {
  return `<article class="card"><span class="sample">${esc(item.id.toUpperCase())} · ${esc(item.age)}</span><h3>${esc(item.title)}</h3><p>${esc(item.buyer)} · ${esc(item.buyerKind)} · هویت تماس پنهان</p><p>${esc(item.description)}</p>${facts([["تعداد", esc(item.quantity)], ["زمان", esc(item.deadline)], ["محدوده", esc(item.location)], ["پیشنهاد", item.responses ? `${fa(item.responses)} پیشنهاد نمونه` : "آمادهٔ دریافت پیشنهاد"]])}<p class="dash-note">نمونه: ${esc(item.sample)} · ${esc(item.qualityDocs)}</p><button class="button button-outline button-small" type="button" data-prod-request="${item.id}">${featured ? "جزئیات و پیشنهاد" : "مشاهده و پیشنهاد"}</button></article>`;
}
function renderHomeLists() {
  renderOffers();
  renderReady();
  renderFactories();
  $("#surplusGrid").innerHTML = surplus.map((item) => `<article class="card"><div class="card-art"><span>مازاد انبار</span><span>${esc(item.lot)}</span></div><span class="sample">مازاد نمونه</span><h3>${esc(item.product)}</h3><p>${esc(item.owner)} · ${esc(item.city)}</p>${facts([["مقدار", money(item.qty)], ["قیمت واحد", `${money(item.price)} تومان`], ["سری / انقضا", `${esc(item.lot)} · ${esc(item.expiry)}`], ["نگهداری", esc(item.storage)]])}<p>${esc(item.risk)}</p><button class="button button-outline button-small" type="button" data-surplus="${item.id}">بررسی خرید مازاد</button></article>`).join("");
  $("#inventoryGrid").innerHTML = warehouse.map((item) => `<article class="card"><img class="listing-photo" src="images/${item.image}" alt="تصویر محیط تولید؛ نه تصویر دقیق کالا"><span class="sample">اعلام‌شده برای فروش · نمونه</span><h3>${esc(item.name)}</h3><p>${esc(item.category)} · ${esc(item.city)}</p><p>${esc(item.note)}</p>${facts([["موجودی", `${esc(item.stock)} ${esc(item.unit)}`], ["حداقل سفارش", esc(item.minimum)], ["فروشنده", esc(item.seller)]])}<button class="button button-outline button-small" type="button" data-warehouse="${item.id}">درخواست خرید</button></article>`).join("");
  $("#capacityGrid").innerHTML = genesisCapacity.map((item) => `<article class="card"><div class="card-art"><span>ظرفیت تولید</span><span>${esc(item.id)}</span></div><span class="sample">ظرفیت نمونه · اولویت سوم</span><h3>${esc(item.product)}</h3><p>${esc(item.factory)} · ${esc(item.window)}</p>${facts([["کل", money(item.total)], ["آزاد", money(item.free)], ["مواد", esc(item.material)], ["کنترل کیفیت", esc(item.qc)]])}<button class="button button-outline button-small" type="button" data-capacity="${item.id}">استعلام ظرفیت</button></article>`).join("");
  $("#capacityWindowGrid").innerHTML = capacityWindows.map(capacityWindowCard).join("");
  $("#buyerGrid").innerHTML = ["rq-07", "rq-01", "rq-02"].map((id) => requestCard(productionRequests.find((item) => item.id === id), true)).join("");
  $("#openRequestGrid").innerHTML = productionRequests.map((item) => requestCard(item, false)).join("");
  $("#requestGrid").innerHTML = hospitalRequests.map((item) => `<article class="card"><div class="card-art"><span>نیاز بیمارستان</span><span>${esc(item.id)}</span></div><span class="sample">${esc(item.id)}</span><h3>${esc(item.product)}</h3><p>خریدار تا تأیید سفارش پنهان است · ${esc(item.city)}</p>${facts([["مقدار", esc(item.qty)], ["موعد", esc(item.due)]])}<p>${esc(item.note)}</p><button class="button button-outline button-small" type="button" data-request="${item.id}">مشاهدهٔ درخواست</button></article>`).join("");
  $("#roleGrid").innerHTML = Object.entries(roles).map(([key, role]) => `<article class="card"><span class="sample">ورود نمایشی</span><h3>${esc(role.title)}</h3><p>${esc(role.name)}</p><button class="button button-dark button-small" type="button" data-role="${key}">باز کردن داشبورد</button></article>`).join("");
  renderTracker();
}

function activeReservation() {
  const reservation = state.orders.reservation;
  if (reservation?.status === "temporary" && reservation.expiresAt <= Date.now()) {
    state.orders.reservation = null;
    state.orders.factoryStatus = "رزرو موقت منقضی شد · نمونه";
    state.orders.factoryNext = "ارسال درخواست تازه یا انتخاب بازهٔ دیگر";
    addEvent("رزرو موقت ظرفیت منقضی شد؛ ظرفیت نمایشی آزاد شد", "سامانهٔ نمایشی", "انتخاب بازهٔ دیگر");
    return null;
  }
  return reservation;
}
function renderTracker() {
  const o = state.orders;
  const pending = Math.max(30000 - o.readyQty, 0);
  const reservation = activeReservation();
  const events = o.events.slice(-4).reverse().map((event) => `<li><span>${esc(event.date)}</span><b>${esc(event.label)}</b><small>${esc(event.actor)} · اقدام بعدی: ${esc(event.next)}</small></li>`).join("");
  const reservationPanel = reservation ? `<aside class="reservation-card"><div><b>${reservation.status === "temporary" ? "رزرو موقت ظرفیت" : "رزرو قطعیِ نمایشی"}</b><span>${fa(reservation.quantity)} عدد · ${esc(o.factoryName)}</span></div>${reservation.status === "temporary" ? `<span data-reservation-countdown>۳۰ ثانیه</span><button type="button" data-action="confirmCapacityReservation">تأیید قطعی نمایشی</button>` : `<span>بدون انقضا · فقط در این نشست</span>`}<button type="button" data-action="cancelReservation">آزادکردن ظرفیت</button></aside>` : "";
  $("#splitOrderTracker").innerHTML = `<div class="parent-summary"><div><small>نیاز کل</small><b>${fa(30000)} عدد CH30</b><p>خریداری‌شده از موجودی آماده: ${fa(o.readyQty)} · باقی‌مانده: ${fa(pending)}</p></div><div><small>روش تأمین</small><b>موجودی آماده + ساخت</b></div></div>
    <div class="child-grid order-pair">
      <article class="child-order"><span class="sample">زیرمسیر ۱ · موجودی آماده · STK-CH30-10000</span><h3>ساکشن‌تیوب CH30 · موجودی نمونه</h3>${facts([["خریداری‌شده", `${fa(o.readyQty)} / ۱۰٬۰۰۰ عدد`], ["مبلغ نمونه", toman(o.readyQty * 3800)], ["موعد", esc(o.readyDue)], ["وضعیت", esc(o.readyStatus)], ["مسئول بعدی", esc(o.readyNext)]])}<div class="track-actions"><button type="button" data-order-action="invoice">پیش‌فاکتور فروشنده</button><button type="button" data-order-action="receipt">ثبت رسید پرداخت</button><button type="button" data-order-action="dispatch">ثبت ارسال</button><button type="button" data-order-action="accept">تأیید تحویل</button><button type="button" data-action="reportMismatch">اعلام مغایرت</button></div></article>
      <article class="child-order"><span class="sample">زیرمسیر ۲ · ظرفیت تولید · RFQ-CH30-REMAIN</span><h3>ساکشن‌تیوب CH30 · استعلام کارخانه</h3>${facts([["مقدار", `${fa(o.factoryQty || pending)} عدد`], ["کارخانه", esc(o.factoryName)], ["موعد", esc(o.factoryDue)], ["وضعیت", esc(o.factoryStatus)], ["مسئول بعدی", esc(o.factoryNext)]])}<div class="track-actions"><button type="button" data-action="compareQuotes">مقایسهٔ پیشنهادها</button><button type="button" data-action="approveCh30" ${o.selectedQuote ? "" : "disabled"}>تأیید انسانی پیشنهاد</button><button type="button" data-order-action="production" ${o.humanApproved ? "" : "disabled"}>شروع تولید</button><button type="button" data-order-action="ready">آمادهٔ ارسال</button><button type="button" data-order-action="factoryShip">ثبت ارسال ساخت</button><button type="button" data-order-action="factoryAccept">تأیید پذیرش</button></div></article>
    </div>
    <div class="split-callout"><div><h3>آخرین رویدادها</h3><ol class="event-list">${events}</ol></div><div><button class="button button-outline" type="button" data-action="rfqRemainder">استعلام ساخت برای مانده</button><p class="dash-note">هر زیرمسیر رسید، مبلغ و موعد مستقل دارد. هیچ پرداخت یا درخواست واقعی ثبت نمی‌شود. تولید ساخت فقط پس از تأیید انسانی شروع می‌شود.</p></div></div>${reservationPanel}`;
}

function loginModal() {
  openModal(`<h2 id="modalTitle">ورود به فضای کاری</h2><p class="note">برای دیدن پنل هر نقش، حساب نمایشی را انتخاب کنید. این ورود فقط در همین مرورگر شبیه‌سازی می‌شود و احراز هویت واقعی نیست.</p><div class="note"><b>اطلاعات ورود نمایشی</b><span> این نام‌های کاربری و گذرواژه‌ها در کد صفحه قابل مشاهده‌اند؛ از آن‌ها برای هیچ حساب واقعی استفاده نکنید.</span></div>
    <form id="demoLoginForm" class="form-grid"><div class="field"><label for="demoUser">نام کاربری</label><input id="demoUser" autocomplete="off" required></div><div class="field"><label for="demoPass">گذرواژه</label><input id="demoPass" type="password" autocomplete="off" required></div><p class="login-error hidden" id="demoLoginError"></p><div class="field full"><button class="button button-dark" type="submit">ورود به پنل</button></div></form>
    <div class="login-grid">${accounts.map((account) => `<article class="login-card"><b>${esc(account.title)}</b><code>${esc(account.user)}</code><code>${esc(account.password)}</code><button class="button button-outline button-small" type="button" data-fill-account="${account.role}">استفاده از حساب</button></article>`).join("")}</div>`);
}
function normalizeCredential(value) {
  return String(value).normalize("NFKC").replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (digit) => String(digit.charCodeAt(0) - (digit.charCodeAt(0) <= 0x0669 ? 0x0660 : 0x06F0))).trim();
}

function stockDetails(id) {
  const item = stockListings.find((entry) => entry.id === id);
  const price = item.method === "auction" ? "قیمت پیشنهادی را خریدار وارد می‌کند؛ کف محرمانه در رابط خریدار نمایش داده نمی‌شود." : `${toman(item.unitPrice)} / ${item.unit}`;
  openModal(`<h2 id="modalTitle">${esc(item.product)} ${esc(item.model)}</h2><p>${esc(item.spec)} · ${esc(item.city)} · ${esc(item.sellerStatus)}</p>${note("تصاویر و مدارک واقعی نیستند. کف حراج در نمای خریدار نمایش داده نمی‌شود.")}<div class="detail-grid"><div><small>مقدار قابل خرید</small><b>${fa(item.quantity)} ${esc(item.unit)}</b></div><div><small>حداقل خرید</small><b>${fa(item.minimum)} ${esc(item.unit)}</b></div><div><small>قیمت / نوع فروش</small><b>${esc(price)}</b></div><div><small>موعد</small><b>${esc(item.due)}</b></div><div><small>سری ساخت</small><b>${esc(item.batch)}</b></div><div><small>انقضا</small><b>${esc(item.expiry)}</b></div><div><small>بسته‌بندی</small><b>${esc(item.packaging)}</b></div><div><small>مدارک</small><b>${esc(item.docs)}</b></div><div><small>حمل</small><b>${esc(item.shipping)}</b></div><div><small>تسویه</small><b>${esc(item.settlement)}</b></div></div><div class="actions">${item.method === "auction" ? `<button class="button button-dark" type="button" data-auction-bid="${item.id}">ثبت پیشنهاد محرمانه</button><button class="button button-outline" type="button" data-action="auctionOutcomes">پیش‌نمایش پایان حراج</button>` : `<button class="button button-dark" type="button" data-stock-buy="${item.id}">خرید با قیمت قطعی</button>`}<button class="button button-outline" type="button" data-action="startSplit">نیاز ۳۰٬۰۰۰ عددی CH30</button></div>`);
}
function buyForm(id) {
  const item = stockListings.find((entry) => entry.id === id);
  if (!item || item.method !== "fixed") return;
  const initial = item.id === "ch30-fixed" ? 10000 : item.minimum;
  openModal(`<h2 id="modalTitle">درخواست خرید از موجودی آماده</h2>${note("قیمت قطعی نمونه است؛ قرارداد، فاکتور و تسویهٔ واقعی وجود ندارد.")}<form id="stockBuyForm" data-item="${item.id}" class="form-grid"><div class="field full"><label>کالا</label><input value="${esc(item.product)} · ${esc(item.spec)}" readonly></div><div class="field"><label for="buyQuantity">مقدار خرید</label><input id="buyQuantity" type="number" min="${item.minimum}" max="${item.quantity}" value="${initial}" required></div><div class="field"><label>قیمت هر واحد</label><input value="${toman(item.unitPrice)}" readonly></div><div class="field full"><label class="check-label"><input type="checkbox" required> شرایط محموله و غیرواقعی‌بودن خرید نمایشی را می‌پذیرم.</label></div><div class="field full"><button class="button button-dark" type="submit">پیش‌نمایش خرید</button></div></form>`);
}
function sealedBidForm(id) {
  const item = stockListings.find((entry) => entry.id === id);
  openModal(`<h2 id="modalTitle">پیشنهاد خود را ثبت کنید.</h2><p>مقدار قابل خرید: ${fa(item.quantity)} عدد · مهلت: ${esc(item.due)} · کف فروشنده به خریدار نشان داده نمی‌شود.</p><form id="sealedBidForm" class="form-grid"><div class="field"><label for="bidQty">مقدار پیشنهادی</label><input id="bidQty" type="number" min="${item.minimum}" max="${item.quantity}" value="2000" required></div><div class="field"><label for="bidPrice">پیشنهاد هر واحد (تومان)</label><input id="bidPrice" type="number" min="1" required></div><div class="field full"><label class="check-label"><input type="checkbox" required> قواعد حراج و زمان انقضای پیشنهاد را می‌پذیرم.</label></div><div class="field full"><button class="button button-dark" type="submit">نمایش پیشنهاد خودم</button></div></form>`);
}
function sellerListingForm() {
  openModal(`<h2 id="modalTitle">ثبت محمولهٔ آماده</h2>${note("پیوست انتخابی بارگذاری یا ذخیره نمی‌شود.")}<form id="stockListingForm" class="form-grid"><div class="field"><label for="stockProduct">محصول و مدل</label><input id="stockProduct" required placeholder="ساکشن‌تیوب CH30"></div><div class="field"><label for="stockQty">مقدار و واحد</label><input id="stockQty" required placeholder="۱۰٬۰۰۰ عدد"></div><div class="field"><label for="stockType">روش فروش</label><select id="stockType"><option value="fixed">قیمت قطعی</option><option value="auction">حراج محرمانه</option></select></div><div class="field" id="fixedPriceField"><label for="stockUnitPrice">قیمت هر واحد</label><input id="stockUnitPrice" type="number" min="1"></div><div class="field hidden" id="reserveFloorField"><label for="stockReserve">کف محرمانهٔ فروشنده</label><input id="stockReserve" type="number" min="1"></div><div class="field full"><label class="check-label"><input type="checkbox" required> من مالک کالا یا فرد دارای اختیار فروش هستم؛ آگهی نمونه است.</label></div><div class="field full"><button class="button button-outline" type="button" data-action="saveDraft">ذخیرهٔ پیش‌نویس محلی</button> <button class="button button-dark" type="submit">پیش‌نمایش و ارسال برای بررسی</button></div></form>`);
  $("#stockType").addEventListener("change", () => {
    const auction = $("#stockType").value === "auction";
    $("#fixedPriceField").classList.toggle("hidden", auction);
    $("#reserveFloorField").classList.toggle("hidden", !auction);
  });
}
function capacityDetail(id) {
  const item = capacityWindows.find((entry) => entry.id === id);
  openModal(`<h2 id="modalTitle">${esc(item.product)} ${esc(item.model)}</h2><p>${esc(item.factory)}</p><div class="detail-grid"><div><small>مشخصات</small><b>${esc(item.spec)}</b></div><div><small>ظرفیت / حداقل</small><b>${fa(item.capacity)} / ${fa(item.minimum)}</b></div><div><small>شروع و پایان</small><b>${esc(item.start)} تا ${esc(item.end)}</b></div><div><small>موعد تحویل</small><b>${esc(item.delivery)}</b></div><div><small>تأمین مواد</small><b>${esc(item.material)}</b></div><div><small>بسته‌بندی</small><b>${esc(item.packaging)}</b></div><div><small>کنترل کیفیت</small><b>${esc(item.qc)}</b></div><div><small>مسیرهای برند</small><b>${esc(item.brands)}</b></div><div><small>آخرین تأیید</small><b>${esc(item.lastConfirmed)}</b></div></div><div class="actions"><button class="button button-dark" type="button" data-capacity-inquire="${item.id}">استعلام ساخت</button></div>`);
}
function capacityInquiryForm(id) {
  const item = capacityWindows.find((entry) => entry.id === id) || capacityWindows[0];
  openModal(`<h2 id="modalTitle">استعلام ساخت برای کارخانه</h2><form id="capacityRfqForm" class="form-grid"><div class="field"><label for="rfqProduct">محصول و مدل</label><input id="rfqProduct" value="${esc(item.product)} ${esc(item.model)}" required></div><div class="field"><label for="rfqQuantity">تیراژ موردنیاز</label><input id="rfqQuantity" value="${fa(state.orders.factoryQty || 20000)} ${esc(item.unit)}" required></div><div class="field"><label for="rfqDeadline">موعد تحویل</label><input id="rfqDeadline" value="${esc(item.delivery)}" required></div><div class="field"><label for="rfqDestination">مقصد تحویل</label><input id="rfqDestination" value="تهران" required></div><div class="field"><label for="rfqBrand">برند کالا</label><select id="rfqBrand"><option value="factory">با برند کارخانه</option><option value="buyer">با برند سفارش‌دهنده</option></select></div><div class="field full hidden" id="privateLabelDocs"><label>مدارک برند / مسئولیت برچسب</label><input type="file"><small>فقط نمایشی؛ فایل واقعی انتخاب نکنید.</small></div><div class="field full"><button class="button button-dark" type="submit">بازبینی و ارسال استعلام نمونه</button></div></form>`);
  $("#rfqBrand").addEventListener("change", () => $("#privateLabelDocs").classList.toggle("hidden", $("#rfqBrand").value !== "buyer"));
}
function compareQuotes() {
  const quantity = state.orders.factoryQty || 20000;
  openModal(`<h2 id="modalTitle">پیشنهادهای نمونه را مقایسه کنید.</h2><p>مقدار: ${fa(quantity)} عدد. انتخاب پیشنهاد به‌تنهایی سفارش نمی‌سازد؛ تأیید انسانی لازم است.</p><div class="table-wrap"><table class="quote-table"><thead><tr><th>کارخانه</th><th>قیمت واحد</th><th>قیمت کل</th><th>تحویل</th><th>نمونه</th><th>اعتبار</th><th>اقدام</th></tr></thead><tbody>${ch30Quotes.map((quote) => `<tr><th>${esc(quote.factory)}</th><td>${toman(quote.unitPrice)}</td><td>${toman(quote.unitPrice * quantity)}</td><td>${esc(quote.lead)}</td><td>${esc(quote.sample)}</td><td>${esc(quote.valid)}</td><td><button type="button" class="table-action" data-select-quote="${quote.id}">انتخاب برای تأیید انسانی</button></td></tr>`).join("")}</tbody></table></div><div class="actions"><button class="button button-outline" type="button" data-action="alternateDate">درخواست تاریخ جایگزین</button></div>`);
}
function reservationPreview(id) {
  const quote = ch30Quotes.find((entry) => entry.id === id);
  state.orders.selectedQuote = id;
  state.orders.factoryName = quote.factory;
  state.orders.factoryStatus = "پیشنهاد انتخاب شد · منتظر تأیید انسانی";
  state.orders.factoryNext = "خریدار · تأیید انسانی";
  saveOrders();
  renderTracker();
  openModal(`<h2 id="modalTitle">رزرو موقت ظرفیت؟</h2><p>${esc(quote.factory)} · ${esc(quote.lead)} · ${esc(quote.valid)}</p><p><b>${toman(quote.unitPrice)}</b> برای هر عدد · ${toman(quote.unitPrice * (state.orders.factoryQty || 20000))} جمع نمونه</p>${note("رزرو موقت ۳۰ ثانیه فعال می‌ماند. تولید تا تأیید انسانی شروع نمی‌شود و قرارداد ایجاد نمی‌شود.")}<div class="actions"><button class="button button-dark" type="button" data-action="createTempReservation">ایجاد رزرو موقت ۳۰ ثانیه‌ای</button><button class="button button-outline" type="button" data-action="approveCh30">تأیید انسانی پیشنهاد</button><button class="button button-outline" type="button" data-action="alternateDate">درخواست تاریخ جایگزین</button></div>`);
}
function orderAction(action) {
  const o = state.orders;
  if (action === "production" && !o.humanApproved) return toast("تولید ساخت فقط پس از تأیید انسانی پیشنهاد شروع می‌شود.");
  if (action === "invoice") {
    o.readyStatus = "پیش‌فاکتور نمونه آماده شد";
    o.readyNext = "خریدار · ثبت یا بررسی رسید پرداخت";
    addEvent(o.readyStatus, "فروشنده", o.readyNext);
    return openModal(`<h2 id="modalTitle">پیش‌فاکتور نمونه</h2><p>STK-CH30-10000 · ${toman(o.readyQty * 3800)}</p>${note("فاکتور واقعی را فروشنده صادر می‌کند؛ هیچ مبلغ یا فایلی ثبت نشده است.")}`);
  }
  const map = {
    receipt: ["رسید پرداخت در نمونه ثبت شد؛ وجه جابه‌جا نشده", "خریدار", "هماهنگی ارسال با فروشنده", "ready"],
    dispatch: ["ارسال نمونه ثبت شد", "فروشنده", "تأیید دریافت یا اعلام مغایرت", "ready"],
    accept: ["دریافت موجودی نمونه تأیید شد", "خریدار", "پیگیری سفارش ساخت برای مقدار باقی‌مانده", "ready"],
    production: ["تولید در نمونه آغاز شد", "کارخانه", "ثبت نتیجهٔ تولید یا کنترل کیفیت", "factory"],
    ready: ["بخش ساخت در نمونه آمادهٔ ارسال شد", "کارخانه", "ثبت ارسال و مدرک تحویل", "factory"],
    factoryShip: ["ارسال بخش ساخت در نمونه ثبت شد", "کارخانه", "پذیرش یا مغایرت خریدار", "factory"],
    factoryAccept: ["بخش ساخت نمونه پذیرفته شد", "خریدار", "تکمیل درخواست مادر", "factory"],
  };
  const step = map[action];
  if (!step) return;
  openModal(`<h2 id="modalTitle">ثبت پیش‌نمایش مدرک و وضعیت</h2><p>${esc(step[0])}</p><form id="deliveryEvidenceForm" data-action="${action}" class="form-grid"><div class="field full"><label for="deliveryEvidenceNote">شناسه یا شرح ساختگی</label><input id="deliveryEvidenceNote" required></div><div class="field full"><label for="deliveryEvidenceFile">فایل مدرک (اختیاری)</label><input id="deliveryEvidenceFile" type="file"><small>فایل واقعی انتخاب نکنید؛ چیزی آپلود نمی‌شود.</small></div><div class="field full"><button class="button button-dark" type="submit">پیش‌نمایش ثبت وضعیت</button></div></form>`);
}
function applyOrderAction(action, noteText) {
  const o = state.orders;
  const map = {
    receipt: ["رسید پرداخت در نمونه ثبت شد؛ وجه جابه‌جا نشده", "خریدار", "هماهنگی ارسال با فروشنده", "ready"],
    dispatch: ["ارسال نمونه ثبت شد", "فروشنده", "تأیید دریافت یا اعلام مغایرت", "ready"],
    accept: ["دریافت موجودی نمونه تأیید شد", "خریدار", "پیگیری سفارش ساخت برای مقدار باقی‌مانده", "ready"],
    production: ["تولید در نمونه آغاز شد", "کارخانه", "ثبت نتیجهٔ تولید یا کنترل کیفیت", "factory"],
    ready: ["بخش ساخت در نمونه آمادهٔ ارسال شد", "کارخانه", "ثبت ارسال و مدرک تحویل", "factory"],
    factoryShip: ["ارسال بخش ساخت در نمونه ثبت شد", "کارخانه", "پذیرش یا مغایرت خریدار", "factory"],
    factoryAccept: ["بخش ساخت نمونه پذیرفته شد", "خریدار", "تکمیل درخواست مادر", "factory"],
  };
  const step = map[action];
  if (!step) return;
  if (step[3] === "ready") {
    o.readyStatus = step[0];
    o.readyNext = step[2];
  } else {
    o.factoryStatus = step[0];
    o.factoryNext = step[2];
  }
  addEvent(`${step[0]}${noteText ? " · " + noteText : ""}`, step[1], step[2]);
  closeModal();
  toast("وضعیت نمونه برای هر دو نقش به‌روز شد.");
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

function buyerOrders() {
  const o = state.orders;
  return `<h1>سفارش‌ها و پیگیری تأمین</h1><p>خرید موجودی آماده و سفارش ساخت جدا پیگیری می‌شوند. وضعیت از همان دادهٔ مشترک کارخانه خوانده می‌شود.</p>
    <div class="order-pair">
      <article class="order-card"><span class="sample">زیرمسیر ۱ · موجودی آماده</span><h3>STK-CH30-10000 · ${fa(o.readyQty)} عدد</h3>${facts([["مبلغ نمونه", toman(o.readyQty * 3800)], ["موعد", esc(o.readyDue)], ["وضعیت", esc(o.readyStatus)], ["مسئول بعدی", esc(o.readyNext)]])}<div class="row-actions"><button type="button" data-order-action="receipt">ثبت رسید پرداخت</button><button type="button" data-order-action="accept">تأیید تحویل</button><button type="button" data-action="reportMismatch">اعلام مغایرت</button></div></article>
      <article class="order-card"><span class="sample">زیرمسیر ۲ · تولید</span><h3>RFQ-CH30-REMAIN · ${fa(o.factoryQty)} عدد</h3>${facts([["مبلغ نمونه", o.selectedQuote ? toman((ch30Quotes.find((q) => q.id === o.selectedQuote)?.unitPrice || 0) * o.factoryQty) : "در انتظار انتخاب پیشنهاد"], ["موعد", esc(o.factoryDue)], ["وضعیت", esc(o.factoryStatus)], ["مسئول بعدی", esc(o.factoryNext)]])}<div class="row-actions"><button type="button" data-tab="quotes">مقایسهٔ پیشنهادها</button><button type="button" data-action="approveCh30">تأیید انسانی</button><button type="button" data-order-action="factoryAccept">تأیید پذیرش ساخت</button></div></article>
    </div>
    <h2>سفارش‌های تحویل و پذیرش</h2>
    ${table(["سفارش", "شرح", "وضعیت", "اقدام"], [
      ["JC-204", "قطعهٔ پلیمری · نمونه تأییدشده", esc(o.jc204), "پیگیری تولید"],
      ["JC-198", "براکت فلزی · ۴۲۰ قطعه", esc(o.jc198), "پیگیری ارسال"],
      ["JC-211", "بسته‌بندی دارویی", esc(o.jc211), `<button type="button" class="table-action" data-order-action="acceptJc211">پذیرش خریدار</button>`],
      ["PO-2401", "سرنگ استریل ۱۰ میلی‌لیتر", o.syringeApproved ? (o.syringeReceived ? "رسید ثبت شد" : o.syringeShipped ? "در مسیر" : "تأیید شده · منتظر تأمین") : "هنوز تأیید نشده", `<button type="button" class="table-action" data-action="receive" ${o.syringeShipped ? "" : "disabled"}>ثبت رسید و بچ</button>`],
    ])}
    ${o.mismatch ? `<p class="note">مغایرت نمونه ثبت شد: ${esc(o.mismatch)}</p>` : ""}`;
}
function factoryOrders() {
  const o = state.orders;
  return `<h1>سفارش‌های فعال، تولید و تحویل</h1><p>هر تغییر وضعیت تاریخ، مسئول اقدام بعدی و مدرک مرتبط دارد. اقدام کارخانه در داشبورد خریدار دیده می‌شود.</p>
    <div class="order-pair">
      <article class="order-card"><span class="sample">JC-204 · تولید و کنترل کیفیت</span><h3>قطعهٔ پلیمری · نمونه تأییدشده</h3><p>${esc(o.jc204)}</p><p class="dash-note">مسئول بعدی: ${esc(o.jc204Next)}</p><div class="row-actions"><button type="button" data-order-action="qc204">ثبت گزارش QC</button></div></article>
      <article class="order-card"><span class="sample">JC-198 · ارسال</span><h3>براکت فلزی · ۴۲۰ قطعه · اصفهان</h3><p>${esc(o.jc198)}</p><p class="dash-note">مسئول بعدی: ${esc(o.jc198Next)}</p><div class="row-actions"><button type="button" data-order-action="ship198">ثبت بارنامه و ارسال</button></div></article>
      <article class="order-card"><span class="sample">JC-211 · پذیرش</span><h3>بسته‌بندی دارویی · نمونه</h3><p>${esc(o.jc211)}</p><p class="dash-note">مسئول بعدی: ${esc(o.jc211Next)}</p></article>
      <article class="order-card"><span class="sample">STK-CH30-10000 · موجودی آماده</span><h3>صدور فاکتور و ارسال</h3><p>${esc(o.readyStatus)}</p><div class="row-actions"><button type="button" data-order-action="invoice">صدور پیش‌فاکتور</button><button type="button" data-order-action="dispatch">ثبت ارسال</button></div></article>
      <article class="order-card"><span class="sample">RFQ-CH30-REMAIN · ساخت</span><h3>${esc(o.factoryName)}</h3><p>${esc(o.factoryStatus)}</p><div class="row-actions"><button type="button" data-order-action="production" ${o.humanApproved ? "" : "disabled"}>شروع تولید</button><button type="button" data-order-action="ready">آمادهٔ ارسال</button><button type="button" data-order-action="factoryShip">ثبت ارسال ساخت</button></div>${o.humanApproved ? "" : `<p class="note">تا تأیید انسانی خریدار، تولید ساخت شروع نمی‌شود.</p>`}</article>
      <article class="order-card"><span class="sample">PO-2401 · خرید مستقیم</span><h3>سرنگ استریل ۱۰ میلی‌لیتر</h3><p>${o.syringeApproved ? "سفارش نمونه پس از تأیید انسانی ساخته شد" : "منتظر تأیید انسانی خریدار"}</p><button class="button button-dark button-small" type="button" data-action="fulfill" ${o.syringeApproved ? "" : "disabled"}>اعلام آمادگی ارسال</button></article>
    </div>`;
}

function hospitalView(tab) {
  const o = state.orders;
  if (tab === "requests") return `<h1>درخواست‌های خرید</h1><p>نیاز مادر CH30 تأمین موجودی و استعلام تولید را جدا نگه می‌دارد.</p><article class="order-card"><span class="sample">BR-CH30-01</span><h3>ساکشن‌تیوب CH30 · ۳۰٬۰۰۰ عدد</h3><p>۱۰٬۰۰۰ عدد موجودی آماده + ۲۰٬۰۰۰ عدد استعلام ساخت · مقصد تهران</p><button class="button button-dark" type="button" data-tab="orders">پیگیری تأمین‌ها</button></article>${table(["شناسه", "کالا", "مقدار", "وضعیت"], [["RFQ-2401", "سرنگ استریل ۱۰ میلی‌لیتر", "۶۰٬۰۰۰", o.syringeApproved ? "سفارش نمونه ساخته شد" : "در جریان نمونه"], ["RFQ-2394", "دستکش نیتریل", "۲۰٬۰۰۰", "منتظر پیشنهاد"], ["RFQ-312", "محفظهٔ دستگاه تشخیصی", "۲۴٬۰۰۰", "۳ پیشنهاد"]])}<div class="actions"><button class="button button-dark" type="button" data-open="rfq">ثبت درخواست تازه</button></div>`;
  if (tab === "quotes" || tab === "offers") return `<h1>پیشنهادهای دریافتی</h1><p class="note">پیشنهاد هوشمند سرنگ: تأمین‌کنندهٔ ب کمترین قیمت واحد را دارد. آبادیس اولویت رتبه‌بندی ندارد. پیشنهادهای ساخت CH30 هم اینجاست.</p><div class="quote-grid">${offers.filter((item) => item.category === "syringe").map((item) => `<article class="card"><span class="sample">${esc(item.id)}</span><h3>${esc(item.supplier)}</h3>${facts([["قیمت واحد", money(item.price)], ["مبلغ ۶۰٬۰۰۰", money(Math.min(item.stock, 60000) * item.price)], ["سری / انقضا", `${esc(item.lot)} · ${esc(item.expiry)}`]])}<button class="button button-outline button-small" type="button" data-quote="${item.id}">انتخاب برای تأیید انسانی</button></article>`).join("")}</div><h2>پیشنهاد ساخت CH30 · ۲۰٬۰۰۰ عدد</h2>${table(["کارخانه", "قیمت واحد / کل", "تحویل", "نمونه و اعتبار", "اقدام"], ch30Quotes.map((quote) => [esc(quote.factory), `${toman(quote.unitPrice)} / ${toman(quote.unitPrice * 20000)}`, esc(quote.lead), `${esc(quote.sample)} · ${esc(quote.valid)}`, `<button type="button" class="table-action" data-select-quote="${quote.id}">انتخاب</button>`]))}<div class="actions"><button class="button button-outline" type="button" data-action="quoteComment">ثبت نظر خریدار روی پیشنهاد</button></div>`;
  if (tab === "approvals") return `<h1>تأیید مسئول خرید</h1><p>بدون تأیید انسان، سفارش نمونه ساخته نمی‌شود و تولید ساخت شروع نمی‌شود.</p>${table(["موضوع", "انتخاب", "وضعیت"], [["سرنگ RFQ-2401", esc(o.syringeQuote || "انتخاب نشده"), o.syringeApproved ? "تأیید انسانی ثبت شد" : "در انتظار تصمیم انسان"], ["ساخت CH30", esc(o.factoryName), o.humanApproved ? "تأیید انسانی ثبت شد" : "در انتظار تصمیم انسان"]])}<div class="actions"><button class="button button-dark" type="button" data-action="approve" ${o.syringeQuote ? "" : "disabled"}>تأیید انسانی خرید سرنگ</button><button class="button button-dark" type="button" data-action="approveCh30" ${o.selectedQuote ? "" : "disabled"}>تأیید انسانی پیشنهاد ساخت</button></div>`;
  if (tab === "orders") return buyerOrders();
  if (tab === "ai") return `<h1>پیشنهاد هوشمند با تأیید انسان</h1><p class="note">هوش مصنوعی فقط پیشنهاد می‌دهد. تصمیم نهایی با کارشناس خرید است و سفارش خودکار ساخته نمی‌شود.</p>${table(["پیشنهاد", "اطمینان نمونه", "کنترل"], [["نگاشت «سرنگ ۱۰ سی‌سی» به سرنگ استریل ۱۰ میلی‌لیتر", "بالا", "تأیید مشخصات پزشکی"], ["رتبهٔ اول هزینه: تأمین‌کنندهٔ ب", "متوسط", "بدون ترجیح آبادیس"], ["هشدار مجوز تأمین‌کنندهٔ ج", "نیازمند بازبینی", "انتشار خودکار ممنوع"]])}<div class="actions"><button class="button button-dark" type="button" data-action="aiAccept">پذیرش پیشنهاد برای بررسی</button><button class="button button-outline" type="button" data-action="aiReject">رد پیشنهاد</button></div><p>${state.aiDecision ? "تصمیم ثبت‌شده: " + esc(state.aiDecision) : "هنوز تصمیمی ثبت نشده است."}</p>`;
  if (tab === "settings") return settingsView();
  return `<h1>داشبورد بیمارستان و خریدار</h1><p>یک داشبورد برای خریدار بازار قبلی و خرید بیمارستان. اعداد نمایشی‌اند.</p>${kpi([["موجودی آماده", fa(o.readyQty), o.readyStatus], ["ماندهٔ ساخت", fa(o.factoryQty), o.factoryStatus], ["پذیرش معوق", o.jc211.includes("پذیرفته") ? "۰" : "۱", "JC-211"], ["تأیید انسانی", o.humanApproved || o.syringeApproved ? "ثبت شد" : "باز", "بدون آن سفارشی ساخته نمی‌شود"]])}<div class="task-list"><button type="button" data-tab="orders"><b>پیگیری دو بخش سفارش CH30</b><small>${esc(o.readyStatus)} · ${esc(o.factoryStatus)}</small></button><button type="button" data-tab="approvals"><b>تأیید مسئول خرید</b><small>تولید و سفارش فقط پس از تأیید انسان</small></button><button type="button" data-tab="quotes"><b>مقایسهٔ پیشنهادها</b><small>سرنگ و ساخت CH30</small></button><button type="button" data-tab="ai"><b>پیشنهاد هوشمند</b><small>فقط پیشنهاد؛ تصمیم با کارشناس خرید</small></button></div>`;
}
function supplierView(tab) {
  const o = state.orders;
  if (tab === "opportunities") return `<h1>درخواست‌های تولید مناسب کارخانه</h1>${table(["شناسه", "شرح", "وضعیت", "موعد"], [["RFQ-312", "محفظهٔ دستگاه تشخیصی · ۲۴٬۰۰۰ قطعه · تهران · برند سفارش‌دهنده", "در انتظار پیشنهاد قیمت، نمونه و زمان تحویل", "امروز"], ["RFQ-308", "جعبهٔ مقوایی دارویی · ۱۲٬۰۰۰ عدد · قزوین · نمونه لازم", "مواد، چاپ، کنترل کیفیت و موعد در درخواست", "تا ۱۸ دی"], ["RFQ-301", "قطعهٔ پلیمری هولدر سرنگ · ۸٬۰۰۰ قطعه · البرز", "حداقل سفارش و تأمین مواد قابل مذاکره", "۱ پیشنهاد"], ["RFQ-2401", "سرنگ استریل ۱۰ میلی‌لیتر · هویت خریدار پنهان", o.syringeApproved ? "سفارش نمونه ساخته شد" : "منتظر انتخاب خریدار", "۱۰ روز"], ["RFQ-CH30-REMAIN", "ساکشن‌تیوب CH30 · ۲۰٬۰۰۰ عدد", esc(o.factoryStatus), esc(o.factoryDue)]])}<div class="actions"><button class="button button-dark" type="button" data-action="quoteForm">ساخت پیش‌نویس پیشنهاد</button></div>`;
  if (tab === "orders") return factoryOrders();
  if (tab === "capacity") return `<h1>پنجره‌های تولید و ظرفیت آزاد</h1>${factorySchedule.map((row) => `<article class="capacity-window"><b>${esc(row.product)}</b><p>${esc(row.window)} · آخرین تأیید: ${esc(row.last)}</p>${facts([["کل", esc(row.total)], ["رزروشده", esc(row.reserved)], ["آزاد", esc(row.free)], ["مواد", esc(row.material)], ["بسته‌بندی", esc(row.packing)], ["کنترل کیفیت", esc(row.qc)], ["برند", esc(row.brand)]])}</article>`).join("")}<h2>ماشین‌آلات نمونه</h2>${table(["دستگاه", "شرح", "آزاد"], [["دستگاه تزریق پلاستیک", "قطعات پلیمری تجهیزات پزشکی · شیفت ۲", "۲۴٪"], ["مرکز ماشین‌کاری CNC", "براکت و قطعات فلزی دقیق · شیفت ۱", "۱۸٪"], ["خط بسته‌بندی ثانویه", "جعبه و کارتن دارویی", "۳۱٪"]])}<button class="button button-dark" type="button" data-action="listCapacity">تعریف بازهٔ ظرفیت</button>`;
  if (tab === "catalog") return `<h1>کاتالوگ و قیمت پلکانی</h1>${table(["کالا", "قیمت پایه", "پلکان نمونه", "حداقل"], offers.slice(0, 3).map((item) => [item.product + " · " + item.supplier, money(item.price), "بیش از ۵۰٬۰۰۰: ۲٪ کمتر، نمونه", money(item.moq)]))}`;
  if (tab === "lots") return `<h1>انبار، سری ساخت و انقضا</h1>${table(["سری", "کالا", "موجودی", "رزرو", "انقضا", "وضعیت"], [["B-2409", "سرنگ ۱۰ میلی‌لیتر", "۱۲۰٬۰۰۰", o.syringeApproved && o.syringeQuote === "OF-B" ? "۶۰٬۰۰۰" : "۰", "۱۴۰۶/۰۴", "قابل عرضه"], ["AB-2411", "سرنگ ۱۰ میلی‌لیتر", "۵۰٬۰۰۰", "۰", "۱۴۰۶/۰۸", "قابل عرضه"], ["CH30-T-1405-04", "ساکشن‌تیوب CH30", "۱۰٬۰۰۰", o.readyQty ? fa(o.readyQty) : "۰", "۱۴۰۷/۱۰", "قابل عرضه"], ["SX-512", "سرنگ ۵ میلی‌لیتر", "۱۸٬۰۰۰", "۰", "۱۴۰۵/۱۲", "نزدیک انقضا"], ...(state.publishedLots ? [["XL-901", "گاز استریل · ورود Excel", "۹٬۰۰۰", "۰", "۱۴۰۶/۱۰", "منتشرشده پس از تأیید"]] : [])])}`;
  if (tab === "surplus") return `<h1>موجودی مازاد</h1>${table(["آگهی", "کالا", "مقدار", "شرط"], surplus.map((item) => [item.id, item.product, money(item.qty), item.risk]))}`;
  if (tab === "import") return `<h1>ورود نمایشی ERP / Excel</h1><p class="note">فایل واقعی خوانده نمی‌شود. انتشار فقط با تأیید انسان است.</p>${table(["ردیف", "نام فروشنده", "نگاشت پیشنهادی", "اعتبار"], [["۱", "سرنگ ۱۰ سی سی استریل", "سرنگ استریل ۱۰ میلی‌لیتر", "قابل قبول"], ["۲", "گاز ۱۰ در ۱۰", "گاز استریل ۱۰×۱۰", "نیازمند تأیید مشخصات"], ["۳", "دستکش", "نامشخص", "قرنطینه · مشخصات ناقص"]])}<p>وضعیت صف: ${esc(state.importStage)}</p><div class="actions"><button class="button button-outline" type="button" data-action="importLoad">بارگذاری فایل نمونه</button><button class="button button-outline" type="button" data-action="importValidate">اعتبارسنجی</button><button class="button button-dark" type="button" data-action="importPublish" ${state.importStage.includes("اعتبارسنجی") ? "" : "disabled"}>تأیید انسانی و انتشار</button></div>`;
  if (tab === "settings") return settingsView();
  return `<h1>داشبورد کارخانه و تأمین‌کننده</h1>${kpi([["سفارش تولید", "JC-204", o.jc204], ["آمادهٔ ارسال", "JC-198", o.jc198], ["پذیرش خریدار", "JC-211", o.jc211], ["ساخت CH30", o.humanApproved ? "تأیید شده" : "منتظر انسان", o.factoryStatus]])}<div class="task-list"><button type="button" data-tab="orders"><b>سفارش‌های تولید، ارسال و پذیرش</b><small>JC-204، JC-198، JC-211 و دو زیرمسیر CH30</small></button><button type="button" data-tab="opportunities"><b>پاسخ به درخواست تولید</b><small>RFQ-312 و RFQ-2401</small></button><button type="button" data-tab="capacity"><b>تقویم ظرفیت</b><small>پنجره‌های بازار قبلی</small></button><button type="button" data-tab="import"><b>ورود Excel / ERP</b><small>انتشار فقط با تأیید انسان</small></button></div>`;
}
function logisticsView(tab) {
  const o = state.orders;
  if (tab === "orders") return `<h1>جریان سفارش‌ها</h1>${table(["شناسه", "شرح", "وضعیت", "موعد"], [["JC-204", "قطعهٔ پلیمری", esc(o.jc204), "۲ روز"], ["JC-198", "براکت فلزی", esc(o.jc198), "۶ روز"], ["JC-211", "بسته‌بندی دارویی", esc(o.jc211), "پذیرش"], ["STK-CH30-10000", "موجودی آماده", esc(o.readyStatus), esc(o.readyDue)], ["RFQ-CH30-REMAIN", "ساخت", esc(o.factoryStatus), esc(o.factoryDue)]])}`;
  if (tab === "shipments" || tab === "logistics") return `<h1>محموله‌ها و هماهنگی تحویل</h1>${table(["بار", "مسیر", "وضعیت"], [["JC-204", "کرج به تهران", o.jc204.includes("QC") ? "زمان بارگیری دریافت نشده" : esc(o.jc204)], ["JC-198", "تهران به اصفهان", esc(o.jc198)], ["JC-211", "قزوین به تهران", esc(o.jc211)], ["SH-501", "البرز به تهران · سرنگ", o.syringeShipped ? (o.syringeReceived ? "تحویل ثبت شد" : "در مسیر") : "منتظر آمادگی فروشنده"], ["STK-CH30-10000", "تهران", esc(o.readyStatus)]])}<div class="actions"><button class="button button-dark" type="button" data-action="ship" ${o.syringeApproved ? "" : "disabled"}>ثبت ارسال نمونهٔ سرنگ</button><button class="button button-outline" type="button" data-order-action="ship198">ثبت ارسال JC-198</button></div>`;
  if (tab === "inventory") return `<h1>موجودی‌های قابل عرضه</h1>${table(["کالا", "موجودی", "حداقل", "شهر"], warehouse.map((item) => [esc(item.name), `${esc(item.stock)} ${esc(item.unit)}`, esc(item.minimum), esc(item.city)]))}<button class="button button-dark" type="button" data-action="listStock">افزودن آگهی نمونه</button>`;
  if (tab === "storage") return `<h1>شرایط نگهداری</h1>${table(["سری", "شرط", "وضعیت نمونه"], [["B-2409", "۱۵ تا ۲۵ درجه", "قابل حمل"], ["SX-512", "۱۵ تا ۲۵ درجه", "انقضای نزدیک"], ["ST-204", "دور از رطوبت", "بازبینی بسته"], ["CH30-T-1405-04", "بستهٔ پلمب", "قابل تحویل"]])}`;
  if (tab === "support") return `<h1>موارد پیگیری</h1>${table(["موضوع", "شرح", "زمان", "وضعیت"], [["پیگیری موعد تحویل", "JC-204 · قطعهٔ پلیمری", "امروز", "در انتظار"], ["بازبینی درخواست بازدید", "صنایع پلیمری مهر", "فردا", "در صف"], ["تأیید دریافت نمونه", "JC-211 · بسته‌بندی دارویی", "۲ روز پیش", o.jc211.includes("پذیرفته") ? "بسته" : "باز"]])}<button class="button button-dark" type="button" data-action="ticket">ثبت پیگیری نمونه</button>`;
  if (tab === "exceptions") return `<h1>مغایرت حمل</h1><p>${o.mismatch ? "مغایرت باز است: " + esc(o.mismatch) : "مغایرت بازی در این نشست ثبت نشده است."}</p>`;
  return `<h1>داشبورد لجستیک و هماهنگی سفارش</h1>${kpi([["ارسال باز", o.jc198.includes("بارنامه ثبت شد") ? "۰" : "۱", "JC-198"], ["پذیرش معوق", o.jc211.includes("پذیرفته") ? "۰" : "۱", "JC-211"], ["محمولهٔ سرنگ", o.syringeShipped && !o.syringeReceived ? "۱" : "۰", "SH-501"], ["وجه نزد سکو", "۰", "حمل جدا از پرداخت"]])}<div class="task-list"><button type="button" data-tab="shipments"><b>هماهنگی تحویل</b><small>JC-198 و SH-501</small></button><button type="button" data-tab="orders"><b>جریان سفارش‌ها</b><small>وضعیت مشترک خریدار و کارخانه</small></button><button type="button" data-tab="support"><b>موارد پیگیری</b><small>پذیرش JC-211</small></button></div>`;
}
function adminView(tab) {
  const o = state.orders;
  if (tab === "factories" || tab === "orgs") return `<h1>صف احراز سازمان و بررسی آگهی</h1><p>ثبت پایه از بازدید میدانی جداست. نشان تأیید فقط پس از بازدید واقعی صادر می‌شود.</p>${table(["سازمان", "شرح", "وضعیت", "اقدام"], [["شرکت تجهیزات پزشکی سپهر", "شناسهٔ سازمان و اختیار امضا", "مدرک ناقص", "صف بررسی"], ["صنایع پلیمری مهر", "۳ خط تولید · استان البرز", "درخواست بازدید میدانی", "هماهنگی بازدید"], ["بسته‌بندی پارس سلامت", "محمولهٔ CH30 · اختیار فروش", "مدرک نیازمند اصلاح", "منتظر بازبینی"], ["بیمارستان نمونهٔ تهران", "خریدار", "ثبت پایه", "نمونه"], ["آبادیس مد", "شریک صنعتی پیشنهادی", "بدون دسترسی ترجیحی", "نمونه"]])}<div class="actions"><button class="button button-outline" type="button" data-action="adminDocReview">بازگشت با ذکر دلیل</button><button class="button button-dark" type="button" data-action="resubmitDocument" ${state.documentReason ? "" : "disabled"}>نمایش اصلاح و ارسال مجدد</button></div>${state.documentReason ? `<p class="note">علت بازگشت: ${esc(state.documentReason)}</p>` : ""}`;
  if (tab === "reports") return `<h1>گزارش‌ها و اختلاف‌های سفارش</h1>${table(["پرونده", "موضوع", "وضعیت", "مسئول"], [["CASE-198", "تأخیر در ارسال · براکت فلزی", esc(o.jc198), "عملیات"], ["CASE-204", "نمونهٔ پلیمری · اختلاف مشخصات", esc(o.jc204), "کارخانه"], ["CASE-211", "بسته‌بندی آسیب‌دیده", esc(o.jc211), "پشتیبانی"]])}`;
  if (tab === "orders") return `<h1>سفارش‌های نیازمند پیگیری</h1>${table(["سفارش", "ریسک", "مسئول", "وضعیت"], [["JC-204", "موعد تولید نزدیک", "کارخانه", esc(o.jc204)], ["JC-198", "زمان دریافت تأیید نشده", "حمل", esc(o.jc198)], ["JC-211", "پذیرش خریدار", "خریدار", esc(o.jc211)], ["BR-CH30-01", "دو زیرمسیر", "خریدار و کارخانه", esc(o.factoryStatus)], ["PO-2401", o.mismatch ? "مغایرت رسید" : "مجوز یک پیشنهاد در صف", "عملیات", o.syringeApproved ? "تأیید شده" : "تأیید نشده"]])}`;
  if (tab === "compliance") return `<h1>انطباق و مجوز</h1><p>مدرک ناقص باید با دلیل برگردد.</p>${table(["پرونده", "مدرک", "وضعیت"], [["تأمین‌کنندهٔ نمونهٔ ج", "مجوز فروش", state.licenseResubmitted ? "ارسال مجدد · در صف" : state.licenseReturned ? "برگشت: صفحهٔ اعتبار مجوز خوانا نیست" : "نیازمند بازبینی"]])}<div class="actions"><button class="button button-outline" type="button" data-action="returnLicense">بازگشت با ذکر دلیل</button><button class="button button-dark" type="button" data-action="resubmitLicense" ${state.licenseReturned ? "" : "disabled"}>نمایش اصلاح و ارسال مجدد</button></div>`;
  if (tab === "access" || tab === "security") return `<h1>اعتماد، دسترسی و سابقهٔ تغییر</h1><p class="note">کف حراج محرمانه و پیشنهاد رقیب در نمای خریدار نمایش داده نمی‌شود. آبادیس مد دسترسی ترجیحی به دادهٔ محرمانهٔ رقبا ندارد. این نما کنترل واقعی اعمال نمی‌کند.</p>${table(["کنترل", "قاعده"], [["مدارک خصوصی", "فقط بررسی‌کنندهٔ مجاز"], ["کف حراج محرمانه", "در رابط خریدار نمایش داده نمی‌شود"], ["پیشنهاد رقیب", "هر خریدار فقط پیشنهاد خودش را می‌بیند"], ["تغییر وضعیت", "زمان، نقش و مسئول بعدی ثبت می‌شود"]])}<h2>رویدادهای نمونه در این نشست</h2>${o.audit.length ? `<ol class="event-list">${o.audit.slice(0, 6).map((event) => `<li><span>${esc(event.time)}</span><b>${esc(event.label)}</b><small>${esc(event.role)}</small></li>`).join("")}</ol>` : `<p>هنوز اقدام نمایشی در این نشست انجام نشده است.</p>`}`;
  if (tab === "settings") return settingsView();
  return `<h1>سلامت بازار نمونه</h1>${kpi([["بازدید در انتظار", "۷", "ثبت‌نام کارخانه"], ["گزارش باز", "۳", "CASE-198 تا CASE-211"], ["سفارش در پایش", "۵", "شامل CH30"], ["دادهٔ واقعی", "۰", "همه نمونه"]])}<div class="task-list"><button type="button" data-tab="factories"><b>بررسی اسناد</b><small>مدرک اختیار فروش پارس سلامت</small></button><button type="button" data-tab="reports"><b>رسیدگی به گزارش‌ها</b><small>CASE-198 اختلاف زمان‌بندی</small></button><button type="button" data-tab="orders"><b>سفارش‌های پرریسک</b><small>${esc(o.jc211)}</small></button></div>`;
}
function financeView(tab) {
  const o = state.orders;
  const chosen = offers.find((item) => item.id === o.syringeQuote);
  const amount = chosen ? Math.min(chosen.stock, 60000) * chosen.price : 0;
  if (tab === "invoices") return `<h1>فاکتور و مطالبات</h1><p>فاکتور را فروشنده صادر می‌کند. پرداخت مستقیم بین طرفین است.</p>${table(["سند", "مبلغ نمونه", "وضعیت"], [["INV-2401", amount ? toman(amount) : "پس از انتخاب", o.syringeApproved ? "قابل پیگیری" : "ساخته نشده"], ["STK-CH30-10000", toman(o.readyQty * 3800), esc(o.readyStatus)]])}`;
  if (tab === "settlement") return `<h1>تسویهٔ مستقیم</h1><p class="note">پلتفرم در شروع وجه را نگه نمی‌دارد.</p>${table(["طرف", "تعهد نمونه", "وضعیت"], [["بیمارستان / خریدار", "پرداخت مستقیم به فروشنده", o.readyStatus.includes("رسید پرداخت") ? "رسید نمونه ثبت شد" : "باز"], ["فروشنده", "صدور فاکتور", esc(o.readyStatus)]])}`;
  if (tab === "savings") return `<h1>هزینهٔ کل تأمین</h1>${kpi([["کمترین پیشنهاد واحد سرنگ", "۳٬۹۰۰", "تأمین‌کنندهٔ ب"], ["پیشنهاد آبادیس", "۴٬۲۰۰", "بدون اولویت"], ["موجودی آماده CH30", "۳٬۸۰۰", "قیمت قطعی نمونه"], ["تصمیم", o.syringeApproved || o.humanApproved ? "انسانی" : "باز", "هوش مصنوعی سفارش نمی‌سازد"]])}`;
  return `<h1>داشبورد مالی</h1>${kpi([["مبلغ موجودی آماده", toman(o.readyQty * 3800), "CH30"], ["وجه نگهداری‌شده", "۰", "سکو صندوق نیست"], ["فاکتور باز", o.readyStatus.includes("پیش‌فاکتور") ? "۱" : "۰", "فروشنده صادر می‌کند"], ["مطالبات معوق", "۰", "نمونه"]])}<div class="task-list"><button type="button" data-tab="invoices"><b>فاکتور فروشنده</b><small>${esc(o.readyStatus)}</small></button><button type="button" data-tab="settlement"><b>تسویه بدون نگهداری وجه</b><small>پلتفرم در شروع صندوق نیست</small></button></div>`;
}
function complianceView(tab) {
  if (tab === "licenses") return adminView("compliance");
  if (tab === "lots") return `<h1>بچ و فراخوان</h1>${table(["سری", "کنترل", "اقدام"], [["C-2410", "مجوز در صف", "انتشار مشروط"], ["SX-512", "انقضای نزدیک", "فروش مازاد با تأیید کیفیت"], ["B-2409", "مجوز نمونه معتبر", "قابل بررسی خریدار"], ["CH30-A-1405-03", "حراج محرمانه", "کف در نمای خریدار نیست"]])}`;
  if (tab === "returns") return `<h1>مرجوعی و مغایرت</h1><p>${state.orders.mismatch ? "پروندهٔ مغایرت باز است: " + esc(state.orders.mismatch) : "مرجوعی بازی ثبت نشده است."}</p>`;
  return `<h1>داشبورد انطباق</h1>${kpi([["مجوز در صف", "۲", "نمونه"], ["سری نزدیک انقضا", "۱", "مازاد"], ["فراخوان واقعی", "۰", "موردی اعلام نشده"], ["تأیید خودکار", "۰", "همیشه انسان"]])}<div class="task-list"><button type="button" data-tab="licenses"><b>مجوز تأمین‌کنندهٔ ج</b><small>انتشار مشروط تا بازبینی</small></button><button type="button" data-tab="returns"><b>مرجوعی و مغایرت</b><small>${state.orders.mismatch ? esc(state.orders.mismatch) : "پروندهٔ بازی نیست"}</small></button></div>`;
}
function settingsView() {
  const role = roles[state.role];
  const account = accounts.find((item) => item.role === state.role);
  return `<h1>اطلاعات فضای کاری</h1>${facts([["نام مجموعه", esc(role.name)], ["نام کاربری", esc(account.user)], ["نوع دسترسی", esc(role.roleName || role.title)], ["وضعیت احراز", "حساب نمایشی — تأییدنشده"]])}`;
}
function renderDashboard() {
  const role = roles[state.role];
  $("#dashUser").textContent = `${role.user} · ${role.title}`;
  $("#dashNav").innerHTML = role.nav.map(([key, label]) => `<button type="button" data-tab="${key}" class="${state.tab === key ? "active" : ""}">${label}</button>`).join("");
  const views = { hospital: hospitalView, supplier: supplierView, admin: adminView, logistics: logisticsView, finance: financeView, compliance: complianceView };
  $("#dashMain").innerHTML = views[state.role](state.tab) + `<p class="sample">محیط نمایشی · بدون اتصال به سامانهٔ واقعی · سفارش‌ها بین نقش‌ها مشترک‌اند</p>`;
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("genesis-theme", theme);
}
function updateBrand(value) {
  const brand = value === "mianbar" ? { name: "میان‌بر", latin: "MIAANBOR" } : value === "joorchin" ? { name: "جورچین", latin: "JOORCHIN" } : { name: "Project Genesis", latin: "WORKING TITLE" };
  $$("[data-brand-name]").forEach((node) => { node.textContent = brand.name; });
  $$("[data-brand-latin]").forEach((node) => { node.textContent = brand.latin; });
  document.title = `${brand.name} | بازارگاه خرید سازمانی`;
}
function setView(view) {
  state.view = view;
  $$("[data-view]").forEach((button) => {
    const active = button.dataset.view === view;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
  $("#factoryPane").classList.toggle("hidden", view !== "factories");
  $("#requestBoard").classList.toggle("hidden", view !== "requests");
}

document.addEventListener("click", (event) => {
  const fill = event.target.closest("[data-fill-account]");
  if (fill) {
    const account = accounts.find((item) => item.role === fill.dataset.fillAccount);
    $("#demoUser").value = account.user;
    $("#demoPass").value = account.password;
    return;
  }
  const target = event.target.closest("button, a");
  if (!target) return;
  if (target.dataset.scroll) document.getElementById(target.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
  if (target.dataset.view) setView(target.dataset.view);
  if (target.dataset.open === "login") loginModal();
  if (target.dataset.open === "rfq") openModal(`<h2 id="modalTitle">ثبت نیاز</h2><form id="rfqForm" class="form-grid"><div class="field full"><label for="rfqNeed">کالا و مشخصات</label><input id="rfqNeed" value="سرنگ استریل ۱۰ میلی‌لیتر" required></div><div class="field"><label for="rfqNeedQty">مقدار</label><input id="rfqNeedQty" value="۶۰۰۰۰" required></div><div class="field"><label for="rfqNeedDue">موعد</label><input id="rfqNeedDue" value="۱۰ روز" required></div><div class="field full"><button class="button button-dark" type="submit">ثبت درخواست نمونه</button></div></form>`);
  if (target.dataset.open === "productionRequest") openModal(`<h2 id="modalTitle">نیاز تولیدتان را تعریف کنید.</h2><form id="productionRequestForm" class="form-grid"><div class="field full"><label for="reqProduct">محصول یا خدمت</label><input id="reqProduct" required placeholder="جعبه و بروشور قرص"></div><div class="field"><label for="reqQuantity">مقدار</label><input id="reqQuantity" required placeholder="۲۰٬۰۰۰ جعبه"></div><div class="field"><label for="reqWhen">زمان تحویل</label><input id="reqWhen" value="حدود ۱ ماه"></div><div class="field full"><button class="button button-dark" type="submit">پیش‌نمایش درخواست</button></div></form>`);
  if (target.dataset.open === "offer") openModal(`<h2 id="modalTitle">چه چیزی برای عرضه دارید؟</h2><div class="choice-grid"><button class="card" type="button" data-action="listStock"><b>محمولهٔ آماده دارم</b><span>قیمت قطعی یا حراج محرمانه</span></button><button class="card" type="button" data-action="listCapacity"><b>ظرفیت تولید دارم</b><span>تعریف محصول، مقدار و پنجرهٔ زمانی</span></button></div>`);
  if (target.dataset.open === "privacy") openModal(`<h2 id="modalTitle">محرمانگی این پیش‌نمایش</h2><p>هیچ دادهٔ واقعی دریافت یا ارسال نمی‌شود. اطلاعات تایپ‌شده فقط در حافظهٔ همین مرورگر می‌ماند. آبادیس مد دسترسی ترجیحی به دادهٔ محرمانهٔ رقبا ندارد.</p>`);
  if (target.dataset.role) enterRole(target.dataset.role);
  if (target.dataset.tab && state.role) { state.tab = target.dataset.tab; closeModal(); renderDashboard(); }
  if (target.dataset.offer) {
    const item = offers.find((row) => row.id === target.dataset.offer);
    openModal(`<h2 id="modalTitle">${esc(item.product)}</h2><p>${esc(item.supplier)}</p>${facts([["موجودی", `${money(item.stock)} عدد`], ["قیمت واحد", `${money(item.price)} تومان`], ["سری ساخت", esc(item.lot)], ["انقضا", esc(item.expiry)], ["نگهداری", esc(item.storage)], ["مجوز", esc(item.license)]])}<p class="note">جایگزین پزشکی خودکار پیشنهاد نمی‌شود. تماس فروشنده تا تأیید سفارش پنهان است.</p><div class="actions"><button class="button button-dark" type="button" data-open="rfq">استعلام برای این کالا</button></div>`);
  }
  if (target.dataset.surplus) {
    const item = surplus.find((row) => row.id === target.dataset.surplus);
    openModal(`<h2 id="modalTitle">${esc(item.product)}</h2><p>${esc(item.owner)}</p><p class="note">${esc(item.risk)}. خرید مازاد فقط پس از کنترل سری، انقضا و نگهداری معنا دارد.</p>`);
  }
  if (target.dataset.capacity) {
    const item = genesisCapacity.find((row) => row.id === target.dataset.capacity);
    openModal(`<h2 id="modalTitle">${esc(item.product)}</h2><p>${esc(item.factory)} · ${esc(item.window)}</p><p>ظرفیت آزاد نمونه: ${money(item.free)}. این مسیر اولویت سوم است و رزرو واقعی ایجاد نمی‌کند.</p>`);
  }
  if (target.dataset.request) {
    const item = hospitalRequests.find((row) => row.id === target.dataset.request);
    openModal(`<h2 id="modalTitle">${esc(item.id)}</h2><p>${esc(item.product)} · ${esc(item.qty)}</p><p class="note">هویت بیمارستان تا تأیید سفارش پنهان است.</p><button class="button button-dark" type="button" data-role="supplier">پاسخ در داشبورد تأمین‌کننده</button>`);
  }
  if (target.dataset.factory) {
    const item = factories.find((row) => row.id === target.dataset.factory);
    openModal(`<h2 id="modalTitle">${esc(item.name)}</h2><p>${esc(item.industryLabel)} · ${esc(item.city)}، ${esc(item.area)} · ثبت‌نام پایه — هنوز بازدید نشده</p><p>${esc(item.description)}</p><div class="detail-grid"><div><small>گروه محصول</small><b>${esc(item.productFamily)}</b></div><div><small>مواد</small><b>${esc(item.materials)}</b></div><div><small>مدارک</small><b>${esc(item.qualityDocs)}</b></div><div><small>نمونه</small><b>${esc(item.sample)}</b></div><div><small>ظرفیت</small><b>${esc(item.capacity)} ${esc(item.capacityUnit)}</b></div><div><small>حداقل سفارش</small><b>${esc(item.minLabel)}</b></div><div><small>زمان تحویل</small><b>${esc(item.lead)}</b></div><div><small>ماشین‌آلات</small><b>${esc(item.machines)}</b></div></div><p class="note">اطلاعات تماس تا تأیید سفارش پنهان می‌ماند.</p><div class="actions"><button class="button button-dark" type="button" data-action="messageFactory">گفتگو دربارهٔ ظرفیت</button><button class="button button-outline" type="button" data-open="productionRequest">ثبت درخواست مشابه</button></div>`);
  }
  if (target.dataset.prodRequest) {
    const item = productionRequests.find((row) => row.id === target.dataset.prodRequest);
    openModal(`<h2 id="modalTitle">${esc(item.title)}</h2><p>${esc(item.buyer)} · ${esc(item.sector)}</p><p>${esc(item.description)}</p>${facts([["تیراژ", esc(item.quantity)], ["زمان", esc(item.deadline)], ["محدوده", esc(item.location)], ["نمونه", esc(item.sample)]])}<p class="note">مشخصات خریدار پنهان است.</p><div class="actions"><button class="button button-dark" type="button" data-action="quoteForm">ارسال پیشنهاد نمونه</button></div>`);
  }
  if (target.dataset.warehouse) {
    const item = warehouse.find((row) => row.id === target.dataset.warehouse);
    openModal(`<h2 id="modalTitle">${esc(item.name)}</h2><p>${esc(item.seller)} · ${esc(item.city)}</p>${facts([["موجودی", `${esc(item.stock)} ${esc(item.unit)}`], ["حداقل", esc(item.minimum)], ["قیمت", "نیازمند استعلام از فروشنده"]])}<button class="button button-dark" type="button" data-action="warehouseInterest">ثبت پیش‌نمایش درخواست خرید</button>`);
  }
  if (target.dataset.stockOpen) stockDetails(target.dataset.stockOpen);
  if (target.dataset.stockBuy) buyForm(target.dataset.stockBuy);
  if (target.dataset.auctionBid) sealedBidForm(target.dataset.auctionBid);
  if (target.dataset.capacityDetail) capacityDetail(target.dataset.capacityDetail);
  if (target.dataset.capacityInquire) capacityInquiryForm(target.dataset.capacityInquire);
  if (target.dataset.selectQuote) reservationPreview(target.dataset.selectQuote);
  if (target.dataset.orderAction) {
    const action = target.dataset.orderAction;
    if (action === "qc204") {
      state.orders.jc204 = "گزارش QC پیش از بسته‌بندی ثبت شد";
      state.orders.jc204Next = "کارخانه · آماده‌سازی ارسال";
      addEvent(state.orders.jc204, "کارخانه", state.orders.jc204Next);
      toast("گزارش QC در دادهٔ مشترک ثبت شد.");
    } else if (action === "ship198") {
      state.orders.jc198 = "بارنامه ثبت شد · در مسیر ارسال";
      state.orders.jc198Next = "خریدار · تأیید دریافت";
      addEvent(state.orders.jc198, "فروشنده", state.orders.jc198Next);
      toast("ارسال JC-198 برای خریدار و لجستیک ثبت شد.");
    } else if (action === "acceptJc211") {
      state.orders.jc211 = "پذیرش خریدار ثبت شد";
      state.orders.jc211Next = "بسته";
      addEvent(state.orders.jc211, "خریدار", "تکمیل سفارش");
      toast("پذیرش JC-211 در داشبورد کارخانه هم دیده می‌شود.");
    } else orderAction(action);
  }
  if (target.dataset.quote) {
    state.orders.syringeQuote = target.dataset.quote;
    saveOrders();
    toast("پیشنهاد برای تأیید انسانی کنار گذاشته شد. سفارشی ساخته نشد.");
    if (state.role === "hospital") { state.tab = "approvals"; renderDashboard(); }
  }
  const action = target.dataset.action;
  if (action === "startJourney") enterRole("hospital", "quotes");
  if (action === "startSplit") {
    state.orders.readyQty = 0;
    state.orders.readyStatus = "در انتظار خرید موجودی آماده";
    state.orders.readyNext = "خریدار · خرید موجودی آماده";
    state.orders.factoryQty = 0;
    state.orders.factoryStatus = "هنوز استعلام ساخت ارسال نشده";
    state.orders.factoryNext = "خریدار · استعلام مانده";
    state.orders.humanApproved = false;
    state.orders.selectedQuote = "";
    saveOrders();
    renderTracker();
    buyForm("ch30-fixed");
  }
  if (action === "listStock") sellerListingForm();
  if (action === "listCapacity") openModal(`<h2 id="modalTitle">ثبت بازهٔ ظرفیت تولید</h2><form id="capacityListingForm" class="form-grid"><div class="field"><label for="capacityProduct">محصول و مدل</label><input id="capacityProduct" required placeholder="ساکشن‌تیوب CH30"></div><div class="field"><label for="capacityQty">ظرفیت آزاد</label><input id="capacityQty" required placeholder="۲۰٬۰۰۰ عدد"></div><div class="field"><label for="capacityDelivery">موعد تحویل</label><input id="capacityDelivery" required placeholder="اوایل بهمن ۱۴۰۵"></div><div class="field full"><label class="check-label"><input type="checkbox" required> این بازه دادهٔ نمونه است و پیش از انتشار بازبینی می‌شود.</label></div><div class="field full"><button class="button button-dark" type="submit">پیش‌نمایش بازه</button></div></form>`);
  if (action === "rfqRemainder") capacityInquiryForm("window-ch30");
  if (action === "compareQuotes") compareQuotes();
  if (action === "alternateDate") openModal(`<h2 id="modalTitle">بازهٔ زمانی جایگزین پیشنهاد کنید.</h2><form id="alternateDateForm" class="form-grid"><div class="field"><label for="alternateDate">تاریخ پیشنهادی</label><input id="alternateDate" required placeholder="نیمهٔ اول بهمن ۱۴۰۵"></div><div class="field full"><button class="button button-dark" type="submit">پیش‌نمایش درخواست تاریخ</button></div></form>`);
  if (action === "auctionOutcomes") openModal(`<h2 id="modalTitle">پایان حراج را شبیه‌سازی کنید.</h2><form id="auctionOutcomeForm"><label for="auctionOutcome">حالت پایان</label><select id="auctionOutcome"><option value="winner">پیشنهاد معتبر به کف رسید: برنده</option><option value="no-winner">هیچ پیشنهاد معتبری به کف نرسید</option><option value="tie">تساوی قیمت: زمان ثبت زودتر برنده است</option><option value="withdraw">انصراف خریدار برنده</option></select><div class="actions"><button class="button button-dark" type="submit">پیش‌نمایش نتیجه</button></div><div id="auctionOutcomeResult"></div></form>`);
  if (action === "createTempReservation") {
    const quantity = state.orders.factoryQty || 20000;
    if (state.orders.reservation) return toast("یک رزرو نمونهٔ فعال وجود دارد.");
    state.orders.reservation = { windowId: "window-ch30", quantity, status: "temporary", expiresAt: Date.now() + 30000 };
    state.orders.factoryStatus = "رزرو موقت ظرفیت · ۳۰ ثانیه · نمونه";
    addEvent(`رزرو موقت ${fa(quantity)} عدد ظرفیت آغاز شد`, "خریدار و کارخانه", "تأیید یا آزادکردن ظرفیت");
    renderHomeLists();
    toast("رزرو موقت فقط در همین مرورگر آغاز شد.");
  }
  if (action === "confirmCapacityReservation") {
    const reservation = activeReservation();
    if (!reservation) return toast("رزرو موقت منقضی شده است.");
    reservation.status = "confirmed";
    reservation.expiresAt = null;
    state.orders.factoryStatus = "رزرو قطعی ظرفیت در نمونه؛ توافق واقعی ثبت نشده";
    addEvent("رزرو قطعی نمایشی شد", "خریدار و کارخانه", "تأیید انسانی پیش از تولید");
    renderHomeLists();
  }
  if (action === "cancelReservation") {
    state.orders.reservation = null;
    state.orders.factoryStatus = "رزرو نمونه آزاد شد";
    addEvent("ظرفیت رزروشده در نمونه آزاد شد", "خریدار", "انتخاب بازهٔ دیگر");
    renderHomeLists();
  }
  if (action === "approveCh30") {
    if (!state.orders.selectedQuote) return toast("ابتدا یک پیشنهاد ساخت را انتخاب کنید.");
    state.orders.humanApproved = true;
    state.orders.factoryStatus = "پیشنهاد با تأیید انسانی پذیرفته شد";
    state.orders.factoryNext = "کارخانه · شروع تولید";
    state.orders.factoryDue = ch30Quotes.find((quote) => quote.id === state.orders.selectedQuote)?.lead || state.orders.factoryDue;
    addEvent("تأیید انسانی پیشنهاد ساخت ثبت شد", "خریدار", "شروع تولید توسط کارخانه");
    closeModal();
    toast("تأیید انسانی ثبت شد. تولید هنوز شروع نشده است.");
  }
  if (action === "approve") {
    if (!state.orders.syringeQuote) return toast("ابتدا یک پیشنهاد را انتخاب کنید.");
    state.orders.syringeApproved = true;
    addEvent("تأیید انسانی خرید سرنگ ثبت شد", "خریدار", "آمادگی ارسال تأمین‌کننده");
    toast("تأیید انسانی ثبت شد. این سفارش واقعی نیست.");
  }
  if (action === "fulfill") {
    if (!state.orders.syringeApproved) return toast("بدون تأیید انسانی، آمادگی ارسال ثبت نمی‌شود.");
    state.orders.syringeFulfilled = true;
    saveOrders();
    toast("آمادگی ارسال نمونه ثبت شد.");
    if (state.role) renderDashboard();
  }
  if (action === "ship") {
    if (!state.orders.syringeApproved) return toast("ارسال سرنگ پس از تأیید انسانی ممکن است.");
    state.orders.syringeShipped = true;
    addEvent("ارسال نمونهٔ سرنگ ثبت شد", "لجستیک", "رسید بیمارستان");
    toast("ارسال نمونه ثبت شد.");
  }
  if (action === "receive") {
    if (!state.orders.syringeShipped) return toast("ابتدا ارسال باید ثبت شود.");
    state.orders.syringeReceived = true;
    addEvent("رسید و سری ساخت سرنگ ثبت شد", "خریدار", "بستن سفارش نمونه");
    toast("رسید و سری ساخت در نمونه ثبت شد.");
  }
  if (action === "reportMismatch") openModal(`<h2 id="modalTitle">اعلام مغایرت تحویل</h2><form id="mismatchForm" class="form-grid"><div class="field"><label for="issueRef">شمارهٔ سفارش</label><input id="issueRef" value="STK-CH30-10000"></div><div class="field"><label for="issueType">نوع مغایرت</label><select id="issueType"><option>مقدار کمتر از توافق</option><option>آسیب بسته‌بندی</option><option>تأخیر در تحویل</option><option>مشخصات فنی متفاوت</option><option>مدارک ناقص</option></select></div><div class="field full"><label for="issueText">شرح</label><textarea id="issueText" required></textarea></div><div class="field full"><button class="button button-dark" type="submit">پیش‌نمایش گزارش مغایرت</button></div></form>`);
  if (action === "guideBuyer") openModal(`<h2 id="modalTitle">راهنمای خریدار</h2><ol class="guide-list"><li>موجودی آماده را با مقدار، حداقل خرید، سری ساخت، انقضا، قیمت واحد و موعد بررسی کنید.</li><li>برای خرید قطعی، فروشنده پیش‌فاکتور صادر می‌کند و پرداخت مستقیم بین طرفین انجام می‌شود.</li><li>برای مقدار باقی‌مانده، پیشنهادها را مقایسه کنید و فقط پس از تأیید انسانی سفارش ساخت را جلو ببرید.</li><li>هنگام تحویل، رسید را ثبت کنید یا مغایرت را گزارش دهید.</li></ol>`);
  if (action === "guideSeller") openModal(`<h2 id="modalTitle">راهنمای فروشنده و کارخانه</h2><ol class="guide-list"><li>شرکت، فرد رابط و اختیار فروش را معرفی کنید.</li><li>برای موجودی آماده، قیمت قطعی یا حراج با کف محرمانه تعیین کنید.</li><li>ظرفیت را به محصول و پنجرهٔ زمانی وصل کنید.</li><li>تولید، ارسال و پذیرش را با مدرک ثبت کنید.</li></ol>`);
  if (action === "orgJoin" || action === "supplierJoin") openModal(`<h2 id="modalTitle">پیش‌نمایش عضویت سازمانی</h2><form id="orgForm" class="form-grid"><div class="field"><label for="orgName">نام شرکت نمونه</label><input id="orgName" required placeholder="شرکت فرضی سلامت"></div><div class="field"><label for="orgNationalId">شناسهٔ نمایشی</label><input id="orgNationalId" required placeholder="مثال ساختگی"></div><div class="field full"><label class="check-label"><input type="checkbox" checked> خریدار</label></div><div class="field full"><label class="check-label"><input type="checkbox"> فروشندهٔ موجودی آماده</label></div><div class="field full"><label class="check-label"><input type="checkbox"> کارخانه و تولیدکننده</label></div><div class="field full"><button class="button button-dark" type="submit">پیش‌نمایش اطلاعات سازمان</button></div></form>`);
  if (action === "terms") openModal(`<h2 id="modalTitle">شرایط استفادهٔ نمونه</h2><p>این پیش‌نمایش ابزار طراحی است، نه بازارگاه عملیاتی. آگهی‌ها، شرکت‌ها، قیمت‌ها، ظرفیت‌ها و وضعیت‌ها ساختگی‌اند. هیچ خرید، فروش، قرارداد، پرداخت یا تعهد تولید واقعی ایجاد نمی‌شود.</p>`);
  if (action === "adminDocReview") openModal(`<h2 id="modalTitle">مدرک را برای اصلاح برگردانید.</h2><form id="docReturnForm" class="form-grid"><div class="field full"><label for="docReason">علت بازگشت</label><textarea id="docReason" required placeholder="صفحهٔ امضا ناقص است."></textarea></div><div class="field full"><button class="button button-dark" type="submit">بازگشت با ذکر دلیل</button></div></form>`);
  if (action === "resubmitDocument") {
    if (!state.documentReason) return toast("ابتدا مدرک را با دلیل برگردانید.");
    openModal(`<h2 id="modalTitle">اصلاح و ارسال مجدد</h2><p>علت بازگشت: ${esc(state.documentReason)}</p><form id="docResubmitForm"><label for="docReplacement">فایل اصلاح‌شده (اختیاری)</label><input id="docReplacement" type="file"><div class="actions"><button class="button button-dark" type="submit">پیش‌نمایش ارسال مجدد</button></div></form>`);
  }
  if (action === "returnLicense") { state.licenseReturned = true; toast("مدرک با دلیل نمونه برگشت خورد."); if (state.role) renderDashboard(); }
  if (action === "resubmitLicense") { if (!state.licenseReturned) return toast("ابتدا مدرک را با دلیل برگردانید."); state.licenseResubmitted = true; toast("ارسال مجدد نمونه در صف قرار گرفت."); if (state.role) renderDashboard(); }
  if (action === "aiAccept") { state.aiDecision = "پذیرفته برای بررسی انسانی"; toast("پیشنهاد پذیرفته شد؛ سفارش خودکار ساخته نشد."); renderDashboard(); }
  if (action === "aiReject") { state.aiDecision = "رد شد"; toast("پیشنهاد رد شد."); renderDashboard(); }
  if (action === "importLoad") { state.importStage = "بارگذاری نمونه"; toast("فایل نمونه در صف موقت قرار گرفت."); renderDashboard(); }
  if (action === "importValidate") { state.importStage = "اعتبارسنجی · یک ردیف قرنطینه"; toast("یک ردیف به‌خاطر مشخصات ناقص قرنطینه شد."); renderDashboard(); }
  if (action === "importPublish") { if (!state.importStage.includes("اعتبارسنجی")) return toast("ابتدا فایل نمونه را بارگذاری و اعتبارسنجی کنید."); state.publishedLots = true; state.importStage = "منتشرشده پس از تأیید انسان"; toast("انتشار فقط پس از تأیید انسان انجام شد."); renderDashboard(); }
  if (action === "saveDraft") toast("پیش‌نویس فقط در همین صفحه است و ذخیره نشده است.");
  if (action === "quoteForm") openModal(`<h2 id="modalTitle">پیش‌نویس پیشنهاد</h2><form id="dashQuoteForm" class="form-grid"><div class="field"><label for="qItem">درخواست</label><select id="qItem"><option>RFQ-312 · محفظهٔ تشخیصی</option><option>RFQ-308 · جعبهٔ دارویی</option><option>RFQ-CH30-REMAIN</option></select></div><div class="field"><label for="qUnit">قیمت هر واحد</label><input id="qUnit" type="number" min="1" required></div><div class="field"><label for="qLead">زمان تحویل</label><input id="qLead" required placeholder="۲۸ روز کاری"></div><div class="field full"><label for="qTerms">پرداخت و کنترل کیفیت</label><textarea id="qTerms" required></textarea></div><div class="field full"><button class="button button-dark" type="submit">نمایش پیش‌نویس</button></div></form>`);
  if (action === "quoteComment") openModal(`<h2 id="modalTitle">نظر خریدار روی پیشنهاد</h2><form id="quoteCommentForm"><label for="quoteComment">نظر</label><textarea id="quoteComment" required placeholder="مثلاً موعد نمونه کوتاه‌تر شود."></textarea><div class="actions"><button class="button button-dark" type="submit">پیش‌نمایش نظر</button></div></form>`);
  if (action === "messageFactory") openModal(`<h2 id="modalTitle">گفتگو دربارهٔ ظرفیت</h2><p>پیام‌ها فقط روی همین صفحه شبیه‌سازی می‌شوند.</p><form id="messageForm"><input id="messageInput" required placeholder="پیام نمونه"><div class="actions"><button class="button button-dark" type="submit">نمایش پیام</button></div></form>`);
  if (action === "warehouseInterest") openModal(`<h2 id="modalTitle">پیش‌نمایش درخواست خرید آماده است.</h2><p>درخواست فقط روی همین صفحه نمایش داده می‌شود و برای فروشنده ارسال نشده است.</p>`);
  if (action === "ticket") openModal(`<h2 id="modalTitle">ثبت پیگیری نمونه</h2><form id="ticketForm"><label for="ticketText">شرح پیگیری</label><textarea id="ticketText" required></textarea><div class="actions"><button class="button button-dark" type="submit">پیش‌نمایش پیگیری</button></div></form>`);
});

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (form.id === "searchForm") {
    event.preventDefault();
    state.query = $("#marketSearch").value.trim();
    renderOffers();
    renderReady();
    $("#readyMarket").scrollIntoView({ behavior: "smooth" });
  }
  if (form.id === "demoLoginForm") {
    event.preventDefault();
    const user = normalizeCredential($("#demoUser").value).toLowerCase();
    const password = normalizeCredential($("#demoPass").value);
    const account = accounts.find((item) => item.user === user && item.password === password);
    if (!account) {
      $("#demoLoginError").textContent = "نام کاربری یا گذرواژهٔ نمایشی درست نیست.";
      $("#demoLoginError").classList.remove("hidden");
      return;
    }
    enterRole(account.role);
  }
  if (form.id === "rfqForm" || form.id === "productionRequestForm") {
    event.preventDefault();
    closeModal();
    toast("درخواست نمونه در همین نشست ثبت شد و ارسال نشد.");
  }
  if (form.id === "stockBuyForm") {
    event.preventDefault();
    const item = stockListings.find((entry) => entry.id === form.dataset.item);
    const quantity = Number($("#buyQuantity").value);
    if (!item || quantity < item.minimum || quantity > item.quantity) return toast("مقدار باید بین حداقل خرید و موجودی باشد.");
    if (item.id === "ch30-fixed") {
      state.orders.readyQty = quantity;
      state.orders.readyStatus = "در انتظار پیش‌فاکتور فروشنده · نمونه";
      state.orders.readyNext = "فروشنده · صدور فاکتور";
      state.orders.factoryQty = Math.max(30000 - quantity, 0);
      addEvent(`درخواست خرید ${fa(quantity)} عدد موجودی آماده ثبت شد`, "خریدار", "بررسی فاکتور فروشنده");
    }
    openModal(`<h2 id="modalTitle">پیش‌نمایش خرید آماده است.</h2><p>${esc(item.product)} · ${fa(quantity)} ${esc(item.unit)}</p><p>مبلغ کل نمونه: ${toman(quantity * item.unitPrice)}</p>${item.id === "ch30-fixed" ? `<p>مانده از نیاز مادر: ${fa(Math.max(30000 - quantity, 0))} عدد</p><button class="button button-dark" type="button" data-action="rfqRemainder">استعلام ساخت برای مانده</button>` : ""}`);
  }
  if (form.id === "sealedBidForm") {
    event.preventDefault();
    openModal(`<h2 id="modalTitle">پیشنهاد شما آمادهٔ پیش‌نمایش است.</h2><p>${fa($("#bidQty").value)} عدد · ${toman($("#bidPrice").value)} / واحد</p><p>هیچ پیشنهاد رقیب یا کف محرمانه‌ای نمایش داده نمی‌شود.</p>`);
  }
  if (form.id === "stockListingForm") {
    event.preventDefault();
    openModal(`<h2 id="modalTitle">خلاصهٔ آگهی پیش از بررسی</h2><p>${esc($("#stockProduct").value)} · ${esc($("#stockQty").value)}</p><p>وضعیت نمونه: در صف بررسی کارشناس. آگهی منتشر نشد.</p>`);
  }
  if (form.id === "capacityRfqForm") {
    event.preventDefault();
    state.orders.factoryQty = state.orders.factoryQty || 20000;
    state.orders.factoryStatus = "استعلام ارسال شد؛ منتظر پیشنهاد نمونه";
    state.orders.factoryNext = "خریدار · مقایسهٔ پیشنهادها";
    addEvent(`استعلام ساخت ${fa(state.orders.factoryQty)} عدد ثبت شد`, "خریدار", "مقایسهٔ پیشنهاد کارخانه‌ها");
    openModal(`<h2 id="modalTitle">استعلام ساخت در حالت نمونه آماده است.</h2><p>${esc($("#rfqProduct").value)} · ${esc($("#rfqQuantity").value)}</p><button class="button button-dark" type="button" data-action="compareQuotes">مقایسهٔ پیشنهادهای نمونه</button>`);
  }
  if (form.id === "capacityListingForm") {
    event.preventDefault();
    openModal(`<h2 id="modalTitle">بازهٔ ظرفیت برای بازبینی آماده است.</h2><p>${esc($("#capacityProduct").value)} · ${esc($("#capacityQty").value)} · ${esc($("#capacityDelivery").value)}</p>`);
  }
  if (form.id === "orgForm") {
    event.preventDefault();
    openModal(`<h2 id="modalTitle">پیش‌نمایش سازمان</h2><p>${esc($("#orgName").value)}</p><p>حساب یا احراز واقعی ایجاد نشد.</p>`);
  }
  if (form.id === "mismatchForm") {
    event.preventDefault();
    state.orders.mismatch = `${$("#issueRef").value} · ${$("#issueType").value}`;
    addEvent(`مغایرت نمونه گزارش شد: ${$("#issueType").value}`, "خریدار", "بررسی فروشنده / کارخانه");
    openModal(`<h2 id="modalTitle">گزارش مغایرت آمادهٔ پیش‌نمایش است.</h2><p>${esc(state.orders.mismatch)}</p><p>${esc($("#issueText").value)}</p>`);
  }
  if (form.id === "deliveryEvidenceForm") {
    event.preventDefault();
    applyOrderAction(form.dataset.action, $("#deliveryEvidenceNote").value);
  }
  if (form.id === "docReturnForm") {
    event.preventDefault();
    state.documentReason = $("#docReason").value;
    openModal(`<h2 id="modalTitle">مدرک برای اصلاح برگشت.</h2><p>${esc(state.documentReason)}</p><button class="button button-dark" type="button" data-action="resubmitDocument">نمایش اصلاح و ارسال مجدد</button>`);
    if (state.role) renderDashboard();
  }
  if (form.id === "docResubmitForm") {
    event.preventDefault();
    openModal(`<h2 id="modalTitle">اصلاح و ارسال مجدد پیش‌نمایش شد.</h2><p>علت بازگشت: ${esc(state.documentReason)}</p>`);
  }
  if (form.id === "auctionOutcomeForm") {
    event.preventDefault();
    const messages = { winner: "پیشنهاد معتبر برابر یا بالاتر از کف پذیرفته می‌شود.", "no-winner": "هیچ پیشنهاد معتبری به کف محرمانه نرسید.", tie: "در تساوی قیمت، پیشنهاد با زمان ثبت زودتر برنده است.", withdraw: "خریدار برنده انصراف داده است." };
    $("#auctionOutcomeResult").innerHTML = `<p>${esc(messages[$("#auctionOutcome").value])}</p>`;
  }
  if (form.id === "alternateDateForm" || form.id === "dashQuoteForm" || form.id === "quoteCommentForm" || form.id === "messageForm" || form.id === "ticketForm") {
    event.preventDefault();
    closeModal();
    toast("پیش‌نمایش فقط در همین مرورگر ثبت شد و ارسال نشد.");
  }
});

["offerCategory", "offerCity"].forEach((id) => $(`#${id}`).addEventListener("change", renderOffers));
$("#clearOfferFilters").addEventListener("click", () => { $("#offerCategory").value = "all"; $("#offerCity").value = "all"; state.query = ""; renderOffers(); });
["readyIndustryFilter", "readyCategoryFilter", "readyMethodFilter", "readyModelFilter", "readyProvinceFilter", "readyQuantityFilter", "readyShelfLifeFilter"].forEach((id) => $(`#${id}`).addEventListener("change", renderReady));
$("#clearReadyFilters").addEventListener("click", () => {
  ["readyIndustryFilter", "readyCategoryFilter", "readyMethodFilter", "readyModelFilter", "readyProvinceFilter", "readyQuantityFilter", "readyShelfLifeFilter"].forEach((id) => { $(`#${id}`).value = "all"; });
  renderReady();
});
["factorySearch", "industryFilter", "locationFilter", "minOrderFilter"].forEach((id) => $(`#${id}`).addEventListener("input", renderFactories));
$("#clearFactoryFilters").addEventListener("click", () => { $("#factorySearch").value = ""; $("#industryFilter").value = "all"; $("#locationFilter").value = "all"; $("#minOrderFilter").value = "all"; renderFactories(); });
$("#brandSwitch").addEventListener("change", (event) => updateBrand(event.target.value));
$("#modalClose").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", (event) => { if (event.target.id === "modalBackdrop") closeModal(); });
$("#mobileMenu").addEventListener("click", () => {
  const open = $("#mainNav").classList.toggle("open");
  $("#mobileMenu").setAttribute("aria-expanded", String(open));
});
$("#mainNav").addEventListener("click", () => closeMenu());
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });
$("#themeToggle").addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "night" ? "light" : "night"));
$("#dashThemeToggle").addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "night" ? "light" : "night"));
$("#dashLogout").addEventListener("click", leaveRole);
$("#leaveDash").addEventListener("click", leaveRole);
setInterval(() => {
  const reservation = state.orders.reservation;
  if (reservation?.status === "temporary") {
    if (reservation.expiresAt <= Date.now()) {
      activeReservation();
      renderHomeLists();
    } else {
      const seconds = Math.max(0, Math.ceil((reservation.expiresAt - Date.now()) / 1000));
      $$("[data-reservation-countdown]").forEach((node) => { node.textContent = `${fa(seconds)} ثانیه تا پایان`; });
    }
  }
}, 1000);
if (window.matchMedia("(max-width: 700px)").matches) $("#readyFilterPanel").open = false;

applyTheme(localStorage.getItem("genesis-theme") || "light");
renderHomeLists();
