# خطة استكمال قالب الجمعية الخيرية السعودية الشاملة

> **الهدف:** رفع تغطية القالب من 42% إلى 95%+ ليصبح قالباً كلياً يغطي جميع أنواع الجمعيات السعودية
> **القالب الحالي:** 17 صفحة | **المطلوب:** ~40 صفحة
> **تقسيم العمل:** 8 مراحل متسلسلة — كل مرحلة مستقلة مع برومبت جاهز للتنفيذ

---

## نظرة عامة على المراحل

| المرحلة | الوصف | عدد الملفات | التبعيات |
|---------|-------|------------|----------|
| 1 | تحديث الهيدر والفوتر والعناصر العائمة | 17 تعديل + CSS + JS | لا شيء |
| 2 | تحسين الصفحة الرئيسية | 1 تعديل + JS | المرحلة 1 |
| 3 | صفحات جديدة: التطوع، المستفيدين، الحسابات البنكية، التصريح | 4 جديدة + JS | المرحلة 1 |
| 4 | صفحات قانونية + الأسئلة الشائعة | 4 جديدة | المرحلة 1 |
| 5 | صفحات التفاصيل + Breadcrumb + Pagination | 3 جديدة + 19 تعديل + CSS | المرحلة 1 |
| 6 | الشركاء، الخدمات الإلكترونية، الوظائف، العضوية | 4 جديدة + JS | المرحلة 1 |
| 7 | الفروع، معرض الصور، معرض الفيديو، قياس الرضا | 4 جديدة + CSS | المرحلة 1 |
| 8 | صفحات أخيرة + تحسينات الصفحات القائمة + تحسين السلة | 4 جديدة + 6 تعديل | المرحلة 1-5 |

---

## المرحلة 1: تحديث الهيدر والفوتر والعناصر العائمة

### الملخص
تحديث الهيدر ليصبح طبقتين (Top Bar + Main Nav) مع إضافة قوائم منسدلة جديدة، وتحديث الفوتر بعناصر الثقة والروابط القانونية، وإضافة أيقونة واتساب عائمة. يشمل تعديل جميع الـ17 صفحة الموجودة.

### البرومبت

```
أنت تعمل على قالب جمعية خيرية سعودية. الملفات الأساسية:
- 17 صفحة HTML في المجلد الجذر
- assets/css/style.css
- assets/js/main.js

اقرأ الملفات المرجعية التالية أولاً:
- saudi-design-guide.md (دليل التصميم السعودي)
- comparison-report.md (تقرير الفروقات)
- index.html (لفهم البنية الحالية — اقرأها بالكامل)

=== المهمة ===

عدّل الهيدر والفوتر والعناصر العائمة في جميع الـ17 صفحة HTML التالية:
index.html, about.html, programs.html, news-media.html, contact.html, cart.html,
store-cases.html, store-sponsorships.html, store-zakat.html, store-sacrifices.html, store-inkind.html, store-endowments.html,
governance-board.html, governance-policies.html, governance-reports.html, governance-transparency.html, governance-structure.html

=== 1. الهيدر — إضافة شريط علوي (Top Bar) ===

أضف شريطاً علوياً جديداً فوق الهيدر الحالي مباشرة. الشريط العلوي يكون داخل الـ sticky wrapper نفسه لكن كعنصر منفصل.

هيكل الشريط العلوي:
```html
<!-- Top Bar -->
<div class="w-full bg-[#081828] border-b border-white/5">
  <div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-10 text-xs">
      <!-- Right Side: Contact Info -->
      <div class="hidden sm:flex items-center gap-4 text-text-on-dark/60">
        <a href="tel:920000000" class="flex items-center gap-1.5 hover:text-accent transition-colors">
          <i class="fa-solid fa-phone text-accent text-[10px]"></i>
          <span dir="ltr">920 000 000</span>
        </a>
        <a href="mailto:info@alkhair.org.sa" class="flex items-center gap-1.5 hover:text-accent transition-colors">
          <i class="fa-solid fa-envelope text-accent text-[10px]"></i>
          <span>info@alkhair.org.sa</span>
        </a>
        <a href="https://wa.me/966500000000" target="_blank" class="flex items-center gap-1.5 hover:text-green-400 transition-colors">
          <i class="fa-brands fa-whatsapp text-green-400 text-sm"></i>
          <span>واتساب</span>
        </a>
      </div>
      <!-- Left Side: Social + Language -->
      <div class="flex items-center gap-3 mr-auto">
        <div class="flex items-center gap-2">
          <a href="#" class="text-text-on-dark/50 hover:text-accent transition-colors"><i class="fa-brands fa-x-twitter"></i></a>
          <a href="#" class="text-text-on-dark/50 hover:text-accent transition-colors"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" class="text-text-on-dark/50 hover:text-accent transition-colors"><i class="fa-brands fa-youtube"></i></a>
          <a href="#" class="text-text-on-dark/50 hover:text-accent transition-colors"><i class="fa-brands fa-snapchat"></i></a>
        </div>
        <div class="w-px h-4 bg-white/10"></div>
        <button class="text-text-on-dark/50 hover:text-accent transition-colors font-medium">EN</button>
      </div>
    </div>
  </div>
</div>
```

موقعه: يكون أول عنصر داخل الـ sticky div الرئيسي (الذي يحوي الهيدر).
الـ sticky wrapper يبقى كما هو: `class="w-full border-b border-white/10 bg-primary-deeper/95 backdrop-blur-md sticky top-0 z-50"`
لكن الآن يحتوي على: Top Bar ثم الهيدر الأصلي.

=== 2. الهيدر — إضافة قوائم منسدلة جديدة ===

أضف 3 قوائم منسدلة جديدة بنفس نمط القوائم الموجودة (متجر الجمعية والحوكمة):

القائمة 1 — "عن الجمعية" (بدلاً من رابط عادي):
- من نحن → about.html
- مجلس الإدارة → governance-board.html
- الهيكل التنظيمي → governance-structure.html
- الشركاء والداعمون → partners.html

القائمة 2 — "شارك معنا" (رابط جديد بعد الحوكمة):
- التطوع → volunteer.html
- الوظائف → jobs.html
- العضوية → membership.html

القائمة 3 — "المركز الإعلامي" (رابط جديد — يحل محل رابط الأخبار العادي):
- أخبار الجمعية → news-media.html
- معرض الصور → photo-gallery.html
- معرض الفيديو → video-gallery.html

ترتيب التنقل الجديد:
الرئيسية | عن الجمعية▼ | البرامج | متجر الجمعية▼ | المركز الإعلامي▼ | الحوكمة▼ | شارك معنا▼ | تواصل معنا

نمط الـ Dropdown (انسخه من القائمة الموجودة):
```html
<div class="relative" x-data="{ open: false }" @click.outside="open = false">
  <button @click="open = !open"
    class="px-4 py-2 text-white text-sm font-medium hover:text-accent hover:bg-white/5 rounded-lg transition-all flex items-center gap-1.5"
    :class="open && 'text-accent bg-white/5'">
    اسم القائمة
    <i class="fa-solid fa-chevron-down text-[10px] opacity-60 transition-transform" :class="open && 'rotate-180'"></i>
  </button>
  <div x-show="open" x-cloak x-transition:enter="transition ease-out duration-200"
    x-transition:enter-start="opacity-0 -translate-y-1" x-transition:enter-end="opacity-100 translate-y-0"
    x-transition:leave="transition ease-in duration-150" x-transition:leave-start="opacity-100 translate-y-0"
    x-transition:leave-end="opacity-0 -translate-y-1"
    class="absolute top-full right-0 mt-2 w-56 bg-bg-navy border border-white/10 rounded-xl shadow-2xl py-2">
    <a href="page.html" class="flex items-center gap-3 px-4 py-2.5 text-sm text-white hover:bg-white/5 transition-colors">
      <i class="fa-solid fa-ICON text-accent w-5 text-center"></i>
      <span>اسم العنصر</span>
    </a>
  </div>
</div>
```

أيقونات القوائم الجديدة:
- عن الجمعية: من نحن (fa-building), مجلس الإدارة (fa-users), الهيكل التنظيمي (fa-sitemap), الشركاء (fa-handshake)
- شارك معنا: التطوع (fa-hand-holding-heart), الوظائف (fa-briefcase), العضوية (fa-id-card)
- المركز الإعلامي: أخبار (fa-newspaper), صور (fa-images), فيديو (fa-video)

=== 3. القائمة الجوالية (Mobile Menu) ===

حدّث القائمة الجوالية لتشمل جميع الروابط الجديدة. استخدم أقسام مطوية (Accordion) للقوائم المنسدلة في الجوال.
يجب أن تحتوي القائمة الجوالية على:
- الرئيسية
- عن الجمعية (قابلة للطي: من نحن، مجلس الإدارة، الهيكل، الشركاء)
- البرامج
- متجر الجمعية (قابلة للطي: الحالات، الكفالات، الزكاة، الأضاحي، العينية، الأوقاف)
- المركز الإعلامي (قابلة للطي: أخبار، صور، فيديو)
- الحوكمة (قابلة للطي: السياسات، التقارير، الشفافية، الهيكل)
- شارك معنا (قابلة للطي: التطوع، الوظائف، العضوية)
- تواصل معنا

=== 4. الفوتر — إضافة عناصر الثقة ===

أضف قسماً جديداً قبل شريط حقوق النشر في الفوتر:

```html
<!-- Trust Bar -->
<div class="border-t border-white/10 mt-8 pt-6">
  <div class="flex flex-wrap items-center justify-center gap-6 mb-4">
    <!-- Government Badges -->
    <div class="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2">
      <i class="fa-solid fa-building-columns text-accent text-sm"></i>
      <div class="text-xs">
        <div class="text-text-on-dark/50">وزارة الموارد البشرية</div>
        <div class="text-white font-bold">ترخيص رقم 0000</div>
      </div>
    </div>
    <div class="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2">
      <i class="fa-solid fa-certificate text-gold text-sm"></i>
      <div class="text-xs">
        <div class="text-text-on-dark/50">المركز الوطني NCNP</div>
        <div class="text-white font-bold">مسجلة ومعتمدة</div>
      </div>
    </div>
    <div class="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2">
      <i class="fa-solid fa-file-shield text-accent text-sm"></i>
      <div class="text-xs">
        <div class="text-text-on-dark/50">تصريح جمع التبرعات</div>
        <div class="text-white font-bold">رقم 0000/00</div>
      </div>
    </div>
  </div>
  <!-- Payment Methods -->
  <div class="flex items-center justify-center gap-4 text-text-on-dark/40 text-sm">
    <span class="text-xs text-text-on-dark/30">وسائل الدفع:</span>
    <i class="fa-brands fa-cc-visa text-lg"></i>
    <i class="fa-brands fa-cc-mastercard text-lg"></i>
    <i class="fa-brands fa-cc-apple-pay text-lg"></i>
    <i class="fa-solid fa-credit-card text-lg"></i>
    <span class="text-xs border border-white/10 rounded px-1.5 py-0.5">مدى</span>
    <span class="text-xs border border-white/10 rounded px-1.5 py-0.5">STC Pay</span>
  </div>
</div>
```

=== 5. الفوتر — تحديث شريط حقوق النشر ===

استبدل شريط حقوق النشر الحالي بهذا:

```html
<div class="border-t border-white/10 mt-6 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-on-dark/60">
  <p>© 2026 جمعية الخير للعمل الإنساني. جميع الحقوق محفوظة.</p>
  <div class="flex items-center gap-3">
    <a class="hover:text-accent transition-colors" href="privacy-policy.html">سياسة الخصوصية</a>
    <span class="text-white/20">|</span>
    <a class="hover:text-accent transition-colors" href="terms.html">الشروط والأحكام</a>
    <span class="text-white/20">|</span>
    <a class="hover:text-accent transition-colors" href="refund-policy.html">سياسة الاسترجاع</a>
  </div>
  <div class="flex gap-4">
    <a class="hover:text-accent transition-colors" href="#"><i class="fa-brands fa-x-twitter"></i></a>
    <a class="hover:text-accent transition-colors" href="#"><i class="fa-brands fa-instagram"></i></a>
    <a class="hover:text-accent transition-colors" href="#"><i class="fa-brands fa-youtube"></i></a>
    <a class="hover:text-accent transition-colors" href="#"><i class="fa-brands fa-snapchat"></i></a>
  </div>
</div>
```

=== 6. الفوتر — تحديث عمود "روابط سريعة" ===

أضف الروابط الجديدة لعمود "روابط سريعة":
- عن الجمعية → about.html
- البرامج → programs.html
- متجر الجمعية → store-cases.html
- الحوكمة → governance-board.html
- التطوع → volunteer.html
- الأسئلة الشائعة → faq.html
- الأخبار → news-media.html
- تواصل معنا → contact.html

=== 7. أيقونة واتساب العائمة ===

أضف أيقونة واتساب عائمة بجوار زر التبرع السريع الموجود. تكون فوقه مباشرة (أسفل يسار الشاشة).

أضف هذا الكود قبل Quick Donate Wrapper مباشرة في كل صفحة:
```html
<!-- WhatsApp Float -->
<a href="https://wa.me/966500000000?text=السلام عليكم، أرغب في الاستفسار عن خدمات الجمعية" target="_blank"
   class="fixed bottom-28 left-6 z-40 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all group">
  <i class="fa-brands fa-whatsapp text-white text-2xl"></i>
  <span class="absolute left-full mr-3 bg-white text-gray-800 text-xs font-bold rounded-lg px-3 py-1.5 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
    تواصل عبر واتساب
  </span>
</a>
```

أضف في style.css:
```css
/* WhatsApp Floating Button Animation */
@keyframes whatsappPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.4); }
  50% { box-shadow: 0 0 0 12px rgba(37, 211, 102, 0); }
}
.fixed[href*="wa.me"] {
  animation: whatsappPulse 2s infinite;
}
```

=== 8. تحديث الصفحة النشطة في كل صفحة ===

عند تعديل كل صفحة، تأكد أن رابط الصفحة الحالية في التنقل يحمل الكلاس النشط:
`class="relative px-4 py-2 text-accent text-sm font-bold rounded-lg bg-accent/10 transition-all"`

وباقي الروابط:
`class="px-4 py-2 text-white text-sm font-medium hover:text-accent hover:bg-white/5 rounded-lg transition-all"`

للصفحات التي تقع تحت قائمة منسدلة (مثل store-cases تحت متجر الجمعية)، اجعل زر القائمة المنسدلة هو النشط.

=== ملاحظات هامة ===

- اقرأ كل صفحة قبل تعديلها (مطلوب من الأداة)
- الهيدر والفوتر والـ Quick Donate Modal والـ Search Modal متطابقة تماماً في كل الصفحات — اجعلها متطابقة في الجميع
- لا تغيّر محتوى الصفحات — فقط الهيدر والفوتر والعناصر العائمة
- لا تغيّر نظام الألوان أو الخطوط أو أي شيء آخر
- اعمل بالتوازي: عدّل 4-6 صفحات في كل دفعة
```

---

## المرحلة 2: تحسين الصفحة الرئيسية

### الملخص
إضافة 7 أقسام جديدة للصفحة الرئيسية (index.html) + تفعيل Counter Animation في قسم الإحصائيات.

### البرومبت

```
أنت تعمل على قالب جمعية خيرية سعودية.

اقرأ أولاً:
- saudi-design-guide.md (القسم 3: الصفحة الرئيسية)
- index.html (بالكامل — لفهم البنية والأقسام الحالية)
- assets/js/main.js (لفهم مكونات Alpine.js)
- assets/css/style.css

=== المهمة ===

أضف الأقسام الناقصة إلى الصفحة الرئيسية index.html. الأقسام الموجودة حالياً:
1. ✅ Hero Slider
2. ✅ الإحصائيات (لكن ثابتة — تحتاج تفعيل Counter Animation)
3. ✅ نبذة عن الجمعية
4. ✅ البرامج (4 بطاقات)
5. ✅ CTA تبرع
6. ✅ آخر الأخبار (3 بطاقات)

=== الأقسام المطلوب إضافتها (بالترتيب) ===

الترتيب النهائي للصفحة الرئيسية:
1. Hero Slider (موجود)
2. ★ قسم التبرع السريع (جديد)
3. نبذة عن الجمعية (موجود)
4. الإحصائيات (موجود — تفعيل Counter)
5. البرامج (موجود)
6. ★ فرص التبرع النشطة (جديد)
7. CTA تبرع (موجود)
8. آخر الأخبار (موجود)
9. ★ قصص النجاح (جديد)
10. ★ شركاؤنا والداعمون (جديد)
11. ★ قسم التطوع CTA (جديد)
12. ★ التقارير والشفافية (جديد)
13. الفوتر (موجود)

=== القسم 1: التبرع السريع (بعد Hero مباشرة) ===

```html
<!-- Quick Donation Widget -->
<section class="relative -mt-16 z-10 mb-16">
  <div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
    <div class="bg-gradient-to-l from-bg-navy to-primary-deeper border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-sm">
      <div class="grid md:grid-cols-4 gap-4 items-end">
        <!-- Donation Type -->
        <div>
          <label class="block text-accent text-xs font-bold mb-2">نوع التبرع</label>
          <select class="w-full bg-white/5 border border-white/10 text-white text-sm rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent focus:border-accent appearance-none">
            <option value="sadaqah">صدقة</option>
            <option value="zakat">زكاة مال</option>
            <option value="sadaqah-jariah">صدقة جارية</option>
            <option value="waqf">وقف</option>
            <option value="kaffarah">كفارة</option>
            <option value="general">تبرع عام</option>
          </select>
        </div>
        <!-- Program -->
        <div>
          <label class="block text-accent text-xs font-bold mb-2">البرنامج</label>
          <select class="w-full bg-white/5 border border-white/10 text-white text-sm rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent focus:border-accent appearance-none">
            <option value="orphans">كفالة الأيتام</option>
            <option value="water">سقيا الماء</option>
            <option value="education">التعليم والتدريب</option>
            <option value="relief">الإغاثة العاجلة</option>
            <option value="housing">الإسكان الخيري</option>
            <option value="food">الأمن الغذائي</option>
            <option value="general">تبرع عام</option>
          </select>
        </div>
        <!-- Amount -->
        <div>
          <label class="block text-accent text-xs font-bold mb-2">المبلغ (ريال)</label>
          <div class="flex gap-2">
            <button class="flex-1 bg-white/5 border border-white/10 text-white text-sm rounded-xl py-3 hover:bg-accent/20 hover:border-accent/50 transition-all font-bold">100</button>
            <button class="flex-1 bg-white/5 border border-white/10 text-white text-sm rounded-xl py-3 hover:bg-accent/20 hover:border-accent/50 transition-all font-bold">500</button>
            <input type="number" placeholder="آخر" class="flex-1 bg-white/5 border border-white/10 text-white text-sm rounded-xl px-3 py-3 focus:ring-2 focus:ring-accent w-20 text-center" min="10">
          </div>
        </div>
        <!-- Submit -->
        <div>
          <button class="w-full bg-gradient-to-l from-accent to-accent-dark text-white font-bold rounded-xl py-3 hover:shadow-lg hover:shadow-accent/20 transition-all flex items-center justify-center gap-2">
            <i class="fa-solid fa-heart"></i>
            تبرع الآن
          </button>
        </div>
      </div>
    </div>
  </div>
</section>
```

=== القسم 2: فرص التبرع النشطة (بعد البرامج) ===

قسم يعرض 4 بطاقات مشاريع نشطة مع Progress Bar. استخدم Swiper للجوال.

بنية القسم:
- عنوان: "فرص التبرع" مع وصف "ساهم في مشاريعنا النشطة واصنع الفرق"
- شبكة 4 بطاقات (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- كل بطاقة:
  - صورة (استخدم Unsplash مع w=600&q=80)
  - تصنيف (badge) فوق الصورة
  - عنوان المشروع
  - وصف مختصر (سطرين)
  - Progress Bar (شريط تقدم) بلون accent
  - المبلغ المجموع / المستهدف
  - زر "تبرع الآن"
- نمط البطاقة: bg-bg-navy border border-white/10 rounded-2xl overflow-hidden

بيانات المشاريع الـ4:
1. "بناء مسجد في قرية نائية" — 150,000 ر.س مستهدف، 112,500 مجموع (75%)، صنف: مساجد
2. "سلال غذائية لـ500 أسرة" — 75,000 ر.س مستهدف، 48,750 مجموع (65%)، صنف: غذاء
3. "كسوة شتاء لأطفال الأيتام" — 40,000 ر.س مستهدف، 36,000 مجموع (90%)، صنف: كسوة
4. "علاج طفلة مصابة بالسرطان" — 200,000 ر.س مستهدف، 80,000 مجموع (40%)، صنف: علاج

نمط Progress Bar:
```html
<div class="w-full bg-white/10 rounded-full h-2 mb-2">
  <div class="bg-gradient-to-l from-accent to-primary h-2 rounded-full" style="width: 75%"></div>
</div>
<div class="flex justify-between text-xs text-text-on-dark/60">
  <span>تم جمع: <span class="text-accent font-bold">112,500</span> ر.س</span>
  <span>المستهدف: <span class="text-white font-bold">150,000</span> ر.س</span>
</div>
```

=== القسم 3: قصص النجاح (بعد الأخبار) ===

Swiper Carousel يعرض 3 قصص نجاح:
- خلفية: قسم كامل العرض بخلفية bg-bg-navy/50
- عنوان: "قصص نجاح" مع وصف "حكايات حقيقية عن أثر تبرعاتكم"
- كل شريحة: صورة دائرية (w-20 h-20 rounded-full) + اقتباس + اسم المستفيد + البرنامج
- Swiper مع autoplay و pagination

بيانات القصص:
1. "بفضل الله ثم بفضل دعمكم، تمكنت من إكمال دراستي الجامعية وأصبحت معلمة أساهم في بناء مجتمعي" — سارة أحمد — برنامج التعليم
2. "كفالة الجمعية لأبنائي الأيتام غيّرت حياتنا بالكامل. أبنائي الآن متفوقون دراسياً ويحلمون بمستقبل أفضل" — أم عبدالله — كفالة الأيتام
3. "بعد عملية القلب التي موّلتها الجمعية، عدت لحياتي الطبيعية وأستطيع اللعب مع أصدقائي مجدداً" — محمد (8 سنوات) — العلاج الطبي

نمط الشريحة:
```html
<div class="text-center px-8 py-12">
  <img src="https://images.unsplash.com/photo-XXXXX?w=200&q=80" class="w-20 h-20 rounded-full mx-auto mb-6 object-cover border-2 border-accent/30" alt="">
  <blockquote class="text-white text-lg md:text-xl leading-relaxed mb-6 max-w-2xl mx-auto">
    <i class="fa-solid fa-quote-right text-accent/30 text-3xl mb-4 block"></i>
    "نص الاقتباس"
  </blockquote>
  <div class="text-accent font-bold">اسم المستفيد</div>
  <div class="text-text-on-dark/50 text-sm">البرنامج</div>
</div>
```

=== القسم 4: شركاؤنا والداعمون (بعد قصص النجاح) ===

Logo Carousel بسيط:
- عنوان: "شركاؤنا" مع وصف "نفخر بشراكاتنا الاستراتيجية"
- Swiper مع autoplay و loop وعرض 5 شعارات (4 على تابلت، 3 على جوال)
- 8 مربعات شعارات (placeholder): bg-white/5 border border-white/10 rounded-xl p-6 flex items-center justify-center h-24
- كل مربع يحتوي: أيقونة fa-building (كـ placeholder) + اسم الشريك

أسماء الشركاء (placeholder):
شركة الاتصالات السعودية، البنك الأهلي، أرامكو، سابك، الراجحي، بنك الإنماء، STC، المراعي

=== القسم 5: التطوع CTA (بعد الشركاء) ===

قسم CTA مشابه لقسم CTA التبرع الموجود لكن للتطوع:
```html
<section class="py-16">
  <div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
    <div class="bg-gradient-to-l from-primary to-primary-dark rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
      <!-- Islamic Pattern Overlay -->
      <div class="absolute inset-0 opacity-5 islamic-pattern-bg"></div>
      <div class="relative">
        <lord-icon src="https://cdn.lordicon.com/gqzfzudq.json" trigger="loop" delay="3000" colors="primary:#00a9a3" style="width:64px;height:64px" class="mb-4 inline-block"></lord-icon>
        <h2 class="text-2xl md:text-3xl font-bold text-white mb-4">كن جزءاً من التغيير</h2>
        <p class="text-white/70 max-w-2xl mx-auto mb-8">انضم لفريق المتطوعين وساهم في صنع أثر حقيقي في مجتمعك. نحتاج مهاراتك ووقتك لمساعدة المحتاجين.</p>
        <div class="flex flex-wrap gap-4 justify-center">
          <a href="volunteer.html" class="bg-accent text-white font-bold px-8 py-3 rounded-xl hover:bg-accent-dark transition-all inline-flex items-center gap-2">
            <i class="fa-solid fa-hand-holding-heart"></i>
            سجّل كمتطوع
          </a>
          <a href="jobs.html" class="border-2 border-white/30 text-white font-bold px-8 py-3 rounded-xl hover:bg-white/10 transition-all inline-flex items-center gap-2">
            <i class="fa-solid fa-briefcase"></i>
            الوظائف الشاغرة
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
```

=== القسم 6: التقارير والشفافية (قبل الفوتر) ===

قسم مختصر يعرض 3 بطاقات:
```html
<section class="py-16 bg-bg-navy/30">
  <div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 class="text-2xl md:text-3xl font-bold text-white mb-3">الشفافية والحوكمة</h2>
    <p class="text-text-on-dark/60 mb-10">نلتزم بأعلى معايير الشفافية والإفصاح</p>
    <div class="grid md:grid-cols-3 gap-6">
      <!-- Card 1 -->
      <a href="governance-reports.html" class="bg-bg-navy border border-white/10 rounded-2xl p-6 hover:border-accent/30 transition-all group text-center">
        <lord-icon src="https://cdn.lordicon.com/nxooksci.json" trigger="hover" colors="primary:#00a9a3" style="width:48px;height:48px" class="mb-4 inline-block"></lord-icon>
        <h3 class="text-white font-bold mb-2 group-hover:text-accent transition-colors">التقارير السنوية</h3>
        <p class="text-text-on-dark/50 text-sm">اطلع على تقاريرنا المالية والسنوية المدققة</p>
      </a>
      <!-- Card 2 -->
      <a href="governance-policies.html" class="bg-bg-navy border border-white/10 rounded-2xl p-6 hover:border-accent/30 transition-all group text-center">
        <lord-icon src="https://cdn.lordicon.com/wzrwaorf.json" trigger="hover" colors="primary:#00a9a3" style="width:48px;height:48px" class="mb-4 inline-block"></lord-icon>
        <h3 class="text-white font-bold mb-2 group-hover:text-accent transition-colors">السياسات والأنظمة</h3>
        <p class="text-text-on-dark/50 text-sm">تعرف على سياساتنا وإجراءاتنا الداخلية</p>
      </a>
      <!-- Card 3 -->
      <a href="governance-transparency.html" class="bg-bg-navy border border-white/10 rounded-2xl p-6 hover:border-accent/30 transition-all group text-center">
        <lord-icon src="https://cdn.lordicon.com/jvucoldz.json" trigger="hover" colors="primary:#00a9a3" style="width:48px;height:48px" class="mb-4 inline-block"></lord-icon>
        <h3 class="text-white font-bold mb-2 group-hover:text-accent transition-colors">وثائق الإفصاح</h3>
        <p class="text-text-on-dark/50 text-sm">جميع وثائق الإفصاح والشفافية متاحة للجميع</p>
      </a>
    </div>
  </div>
</section>
```

=== تفعيل Counter Animation ===

في index.html، قسم الإحصائيات الحالي يعرض أرقاماً ثابتة. عدّله ليستخدم مكون `counter` الموجود في main.js.

استبدل كل رقم ثابت بـ:
```html
<div x-data="counter(50000, 2000)">
  <span class="text-3xl md:text-4xl font-bold text-accent" x-text="formatted">0</span>
  <span class="text-accent text-2xl">+</span>
</div>
```

الأرقام: 50000 (مستفيد)، 120 (مشروع)، 10000000 (ريال تبرعات)، 5000 (متبرع)

=== ملاحظات ===
- استخدم Swiper لقسمي قصص النجاح والشركاء (المكتبة محملة بالفعل في index.html)
- الألوان والخطوط نفس الموجودة — لا تغيّر شيئاً
- كل الأقسام تستخدم نفس الـ container: max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8
- القسم المتناوب: بعض الأقسام بخلفية شفافة وبعضها بـ bg-bg-navy/30 أو bg-bg-navy/50 للتناوب البصري
- الأنماط الإسلامية (islamic-pattern-bg) مُعرَّفة بالفعل في style.css
```

---

## المرحلة 3: صفحات جديدة — التطوع، المستفيدين، الحسابات البنكية، التصريح

### الملخص
إنشاء 4 صفحات جديدة ذات أولوية عالية مع مكونات Alpine.js جديدة.

### البرومبت

```
أنت تعمل على قالب جمعية خيرية سعودية.

اقرأ أولاً:
- saudi-design-guide.md (الأقسام 4.10, 4.11, 4.3)
- index.html (لنسخ الهيدر والفوتر المحدّث من المرحلة 1)
- contact.html (لفهم نمط النماذج)
- store-sponsorships.html (لفهم نمط البطاقات والخطوات)
- assets/js/main.js
- assets/css/style.css

=== المهمة ===

أنشئ 4 صفحات جديدة + حدّث main.js بالمكونات الجديدة.

ملاحظة هامة: كل صفحة جديدة يجب أن تحتوي على نفس الهيدر والفوتر والـ Quick Donate Modal والـ Search Modal الموجودة في index.html (النسخة المحدّثة من المرحلة 1). انسخها بالضبط.

=== الصفحة 1: volunteer.html (التطوع / شارك معنا) ===

العنوان: "التطوع - شارك معنا - جمعية الخير"

هيكل الصفحة:
1. الهيدر (منسوخ من index.html — رابط "شارك معنا" يكون نشطاً)
2. بانر الصفحة (Page Hero):
```html
<section class="pt-28 pb-12 bg-gradient-to-b from-primary-deeper via-bg-navy to-primary-deeper relative overflow-hidden">
  <div class="absolute inset-0 opacity-5 islamic-pattern-bg"></div>
  <div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
    <lord-icon src="https://cdn.lordicon.com/gqzfzudq.json" trigger="loop" delay="2000" colors="primary:#00a9a3" style="width:56px;height:56px" class="mb-4 inline-block"></lord-icon>
    <h1 class="text-3xl md:text-4xl font-bold text-white mb-3">التطوع</h1>
    <p class="text-text-on-dark/60 max-w-xl mx-auto">انضم لفريقنا التطوعي وساهم في صنع الفرق</p>
    <!-- Breadcrumb -->
    <nav class="mt-6 flex items-center justify-center gap-2 text-xs text-text-on-dark/40">
      <a href="index.html" class="hover:text-accent transition-colors">الرئيسية</a>
      <i class="fa-solid fa-chevron-left text-[8px]"></i>
      <span class="text-accent">التطوع</span>
    </nav>
  </div>
</section>
```

3. قسم "لماذا التطوع معنا" — 4 بطاقات:
   - تنمية المهارات (fa-chart-line)
   - شهادات معتمدة (fa-certificate)
   - بيئة محفزة (fa-users)
   - أثر حقيقي (fa-heart)
   نمط: grid md:grid-cols-4 gap-6، كل بطاقة bg-bg-navy border border-white/10 rounded-2xl p-6 text-center

4. قسم "فرص التطوع المتاحة" — 3 بطاقات فرص:
   - متطوع ميداني: المساهمة في توزيع المساعدات والحملات الميدانية (fa-hands-helping)
   - متطوع تقني: دعم الأنظمة الرقمية والموقع الإلكتروني (fa-laptop-code)
   - متطوع إعلامي: تغطية الفعاليات والتصوير والتصميم (fa-camera)
   كل بطاقة: عنوان + وصف + badge "متاح" + زر "سجّل الآن"
   نمط: bg-bg-navy border border-white/10 rounded-2xl p-6

5. قسم الإحصائيات — شريط إحصائيات:
   +2,500 متطوع | +15,000 ساعة تطوعية | +300 مبادرة | +50 برنامج تدريبي

6. قسم نموذج التسجيل — نموذج تسجيل المتطوع:
```html
<section class="py-16" x-data="volunteerForm">
```

حقول النموذج (اقرأ saudi-design-guide.md القسم 4.10 للتفاصيل):
- الاسم الكامل (text، مطلوب)
- رقم الهوية (text، مطلوب)
- تاريخ الميلاد (date)
- الجنس (radio: ذكر/أنثى)
- رقم الجوال (tel، مطلوب، dir="ltr")
- البريد الإلكتروني (email، مطلوب)
- المنطقة (select: 13 منطقة سعودية — اقرأها من saudi-design-guide.md القسم 9)
- المدينة (select: تعتمد على المنطقة)
- المؤهل العلمي (select: أمي، ابتدائي، متوسط، ثانوي، دبلوم، بكالوريوس، ماجستير، دكتوراه)
- مجالات التطوع (checkboxes: إداري، ميداني، تقني، إعلامي، تعليمي، طبي، اجتماعي، لوجستي، تصميم، قانوني)
- الأوقات المتاحة (checkboxes: صباحي، مسائي، عطلة نهاية الأسبوع، مرن)
- ملاحظات إضافية (textarea)
- زر "إرسال الطلب"

نمط الحقول: نفس نمط نموذج contact.html لكن بالخلفية الداكنة:
```css
input, select, textarea { @apply bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent focus:border-accent; }
```

أضف Alpine component في main.js:
```javascript
Alpine.data('volunteerForm', () => ({
  name: '', nationalId: '', birthDate: '', gender: '',
  phone: '', email: '', region: '', city: '',
  education: '', fields: [], availability: [], notes: '',
  regions: ['الرياض','مكة المكرمة','المدينة المنورة','المنطقة الشرقية','القصيم','عسير','تبوك','حائل','الحدود الشمالية','الجوف','نجران','الباحة','جازان'],
  submit() {
    if (this.name && this.phone && this.email) {
      alert('شكراً لتسجيلك! سنتواصل معك قريباً.');
      this.reset();
    }
  },
  reset() { /* reset all fields */ }
}));
```

=== الصفحة 2: beneficiaries.html (المستفيدين / طلب مساعدة) ===

العنوان: "طلب مساعدة - المستفيدين - جمعية الخير"

هيكل الصفحة:
1. الهيدر (رابط "شارك معنا" أو رابط خاص)
2. بانر الصفحة — أيقونة: fa-hand-holding-heart، عنوان: "طلب مساعدة"، وصف: "تقدم بطلب للحصول على الدعم والمساعدة"
3. قسم "خدماتنا للمستفيدين" — 3 بطاقات:
   - مساعدات مالية (fa-money-bill): دعم مادي مباشر للأسر المحتاجة
   - مساعدات عينية (fa-box-open): سلال غذائية وكسوة وأثاث
   - خدمات تأهيلية (fa-graduation-cap): تدريب وتأهيل وتمكين
4. قسم "خطوات تقديم الطلب" — 4 خطوات (Timeline عمودي):
   - تعبئة النموذج
   - مراجعة الطلب
   - دراسة الحالة
   - صرف المساعدة
5. نموذج طلب المساعدة (x-data="beneficiaryForm"):

الحقول (اقرأ saudi-design-guide.md القسم 4.11):
- رقم الهوية/الإقامة (text، مطلوب)
- الاسم الكامل (text، مطلوب)
- تاريخ الميلاد (date)
- الجنس (radio: ذكر/أنثى)
- الحالة الاجتماعية (select: أعزب، متزوج، مطلق، أرمل، معلقة)
- عدد أفراد الأسرة (number)
- رقم الجوال (tel، مطلوب)
- المنطقة (select: 13 منطقة)
- المدينة/الحي (text)
- نوع السكن (select: ملك، إيجار شقة، إيجار دور، إيجار غرفة، سكن حكومي، مع الأهل، لا يوجد)
- قيمة الإيجار الشهري (number)
- مصدر الدخل (select: موظف حكومي، قطاع خاص، متقاعد، ضمان اجتماعي، لا يوجد، عمل حر، إعانة إعاقة)
- الدخل الشهري (number)
- نوع المساعدة المطلوبة (checkboxes: مساعدة مالية، سلة غذائية، سداد إيجار، سداد فواتير، ترميم مسكن، مساعدة طبية، مستلزمات مدرسية، كسوة، أثاث، تمكين اقتصادي، تدريب، سداد دين، أخرى)
- وصف الحالة (textarea)
- المرفقات (file upload: صورة الهوية، سجل الأسرة، إثبات الدخل — file input multiple)
- زر "إرسال الطلب"

أضف Alpine component في main.js مشابه لـ volunteerForm.

=== الصفحة 3: bank-accounts.html (الحسابات البنكية) ===

العنوان: "الحسابات البنكية - جمعية الخير"

هيكل الصفحة:
1. الهيدر
2. بانر — أيقونة: fa-building-columns، عنوان: "الحسابات البنكية"، وصف: "تبرع عبر التحويل البنكي المباشر"
3. جدول الحسابات — 5 بنوك:

| البنك | رقم الحساب (IBAN) | اسم الحساب |
|-------|-------------------|------------|
| البنك الأهلي السعودي | SA00 0000 0000 0000 0000 0000 | جمعية الخير للعمل الإنساني |
| بنك الراجحي | SA00 0000 0000 0000 0000 0000 | جمعية الخير للعمل الإنساني |
| بنك الإنماء | SA00 0000 0000 0000 0000 0000 | جمعية الخير للعمل الإنساني |
| البنك السعودي الفرنسي | SA00 0000 0000 0000 0000 0000 | جمعية الخير للعمل الإنساني |
| بنك الرياض | SA00 0000 0000 0000 0000 0000 | جمعية الخير للعمل الإنساني |

كل بنك في بطاقة: bg-bg-navy border border-white/10 rounded-2xl p-6
- شعار البنك (أيقونة fa-building-columns بلون مختلف لكل بنك)
- اسم البنك (عنوان bold)
- رقم IBAN (text كبير، dir="ltr"، font-mono)
- اسم الحساب
- زر "نسخ الـ IBAN" (ينسخ الرقم للحافظة) — x-data مع navigator.clipboard

4. قسم "ملاحظات مهمة":
   - يرجى إرسال إشعار التحويل عبر الواتساب
   - يرجى كتابة اسمك في حقل الملاحظات عند التحويل
   - للحصول على إيصال استلام تواصل معنا
5. قسم SADAD: رقم المفوتر XXXX + شرح خطوات الدفع عبر سداد

=== الصفحة 4: donation-authorization.html (تصريح جمع التبرعات) ===

العنوان: "تصريح جمع التبرعات - جمعية الخير"

هيكل بسيط:
1. الهيدر
2. بانر — أيقونة: fa-file-shield، عنوان: "تصريح جمع التبرعات"، وصف: "الوثائق الرسمية لتصريح جمع التبرعات"
3. بطاقة التصريح الرئيسية:
   - رقم التصريح: 0000/00
   - الجهة المصدرة: وزارة الموارد البشرية والتنمية الاجتماعية
   - تاريخ الإصدار: 01/01/1446هـ
   - تاريخ الانتهاء: 01/01/1447هـ
   - نطاق التصريح: جمع تبرعات نقدية وعينية داخل المملكة
   - زر "تحميل التصريح PDF" (رابط #)
4. قسم "التراخيص الأخرى":
   - ترخيص وزارة الموارد البشرية رقم XXXX
   - شهادة التسجيل في المركز الوطني NCNP
   - كل واحد في بطاقة مع أيقونة وزر تحميل
5. الفوتر

=== ملاحظات عامة ===
- كل الصفحات تستخدم نفس <head> الموجود في index.html (نفس CDNs, tailwind config, fonts, etc.)
- كل الصفحات تستخدم نفس الهيدر والفوتر والـ Quick Donate Modal والـ Search Modal
- body class: "font-ipmx bg-primary-deeper text-white" x-data
- السكربتات في نهاية body: main.js ثم alpine CDN
- لا تنسَ إضافة Alpine components الجديدة في main.js
```

---

## المرحلة 4: الصفحات القانونية والأسئلة الشائعة

### الملخص
إنشاء 4 صفحات: سياسة الخصوصية، الشروط والأحكام، سياسة الاسترجاع، الأسئلة الشائعة.

### البرومبت

```
أنت تعمل على قالب جمعية خيرية سعودية.

اقرأ أولاً:
- index.html (للهيدر والفوتر)
- saudi-design-guide.md (القسم 4.15 و 4.22)

=== المهمة ===

أنشئ 4 صفحات جديدة. كلها تتبع نفس النمط: هيدر + بانر + محتوى نصي + فوتر.

=== الصفحة 1: privacy-policy.html (سياسة الخصوصية) ===

العنوان: "سياسة الخصوصية - جمعية الخير"
بانر — أيقونة: fa-shield-halved، عنوان: "سياسة الخصوصية"

المحتوى: 8 أقسام نصية داخل container واحد (max-w-4xl mx-auto):
1. مقدمة: "تلتزم جمعية الخير للعمل الإنساني بحماية خصوصية بياناتكم الشخصية..."
2. البيانات التي نجمعها: الاسم، رقم الهوية، البريد، الجوال، بيانات الدفع، عنوان IP
3. كيف نستخدم البيانات: معالجة التبرعات، التواصل، تحسين الخدمات، التقارير
4. حماية البيانات: تشفير SSL، PCI DSS، خوادم داخل المملكة
5. مشاركة البيانات: لا نشارك مع أطراف ثالثة إلا بموافقة أو التزام قانوني
6. ملفات تعريف الارتباط (Cookies): نستخدمها لتحسين التجربة
7. حقوقك: الوصول، التصحيح، الحذف، الاعتراض
8. التواصل: لأي استفسار حول الخصوصية تواصل معنا على privacy@alkhair.org.sa

نمط المحتوى:
```html
<article class="py-16">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="prose prose-invert max-w-none">
      <div class="bg-bg-navy border border-white/10 rounded-2xl p-8 md:p-12 space-y-8">
        <section>
          <h2 class="text-xl font-bold text-white mb-4 flex items-center gap-3">
            <span class="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
              <i class="fa-solid fa-1 text-accent text-sm"></i>
            </span>
            عنوان القسم
          </h2>
          <p class="text-text-on-dark/70 leading-relaxed">نص القسم...</p>
        </section>
      </div>
      <p class="text-text-on-dark/40 text-sm mt-8 text-center">آخر تحديث: محرم 1446هـ — يناير 2025م</p>
    </div>
  </div>
</article>
```

=== الصفحة 2: terms.html (الشروط والأحكام) ===

العنوان: "الشروط والأحكام - جمعية الخير"
بانر — أيقونة: fa-file-contract

نفس نمط سياسة الخصوصية. أقسام:
1. قبول الشروط
2. استخدام الموقع
3. التبرعات والمدفوعات: جميع التبرعات نهائية، يتم إصدار إيصال، التبرعات تُصرف حسب اختيار المتبرع
4. حقوق الملكية الفكرية
5. إخلاء المسؤولية
6. الروابط الخارجية
7. التعديلات على الشروط
8. القانون المعمول به: أنظمة المملكة العربية السعودية

=== الصفحة 3: refund-policy.html (سياسة الاسترجاع) ===

العنوان: "سياسة الاسترجاع - جمعية الخير"
بانر — أيقونة: fa-rotate-left

أقسام (أقل — 5 أقسام):
1. مقدمة
2. حالات الاسترجاع: خطأ تقني في المبلغ، تبرع مكرر غير مقصود، خصم غير مصرح به
3. إجراءات الاسترجاع: التواصل خلال 30 يوماً، تقديم إثبات الدفع، المراجعة خلال 5 أيام عمل
4. مدة الاسترجاع: 14 يوم عمل بعد الموافقة
5. التواصل: refund@alkhair.org.sa أو الاتصال على 920000000

=== الصفحة 4: faq.html (الأسئلة الشائعة) ===

العنوان: "الأسئلة الشائعة - جمعية الخير"
بانر — أيقونة: fa-circle-question، عنوان: "الأسئلة الشائعة"

هيكل الصفحة:
1. بانر
2. فلترة بالتبويبات: الكل | التبرعات | الكفالات | التطوع | المستفيدين | الزكاة | عام
3. أسئلة Accordion (x-data):

```html
<div x-data="{ activeQ: null }">
  <div class="space-y-3">
    <!-- Question Item -->
    <div class="bg-bg-navy border border-white/10 rounded-xl overflow-hidden">
      <button @click="activeQ = activeQ === 1 ? null : 1"
        class="w-full flex items-center justify-between p-5 text-right">
        <span class="font-bold text-white text-sm">نص السؤال؟</span>
        <i class="fa-solid fa-chevron-down text-accent text-xs transition-transform" :class="activeQ === 1 && 'rotate-180'"></i>
      </button>
      <div x-show="activeQ === 1" x-collapse>
        <div class="px-5 pb-5 text-text-on-dark/60 text-sm leading-relaxed border-t border-white/5 pt-4">
          نص الإجابة...
        </div>
      </div>
    </div>
  </div>
</div>
```

ملاحظة: استخدم x-collapse plugin أو transition بسيط. إذا لم يكن x-collapse محملاً، استخدم x-show مع x-transition فقط.

أسئلة (20 سؤال — 3-4 لكل تصنيف):

التبرعات:
- كيف أتبرع إلكترونياً؟ → يمكنك التبرع عبر الموقع باختيار المشروع والمبلغ وإتمام الدفع بأي وسيلة متاحة
- هل أحصل على إيصال استلام؟ → نعم، يصلك إيصال إلكتروني على بريدك أو جوالك
- هل يمكنني تحديد مصرف تبرعي؟ → نعم، يمكنك اختيار البرنامج المحدد أو ترك الاختيار للجمعية
- ما وسائل الدفع المتاحة؟ → مدى، فيزا، ماستركارد، أبل باي، STC Pay، التحويل البنكي، سداد

الكفالات:
- كم تكلفة كفالة يتيم؟ → 300 ريال شهرياً تشمل السكن والتعليم والرعاية
- هل أتواصل مع اليتيم؟ → يمكنك الحصول على تقارير دورية عن حالة المكفول
- ما أنواع الكفالات؟ → كفالة يتيم، كفالة أسرة، كفالة طالب علم

التطوع:
- كيف أسجل كمتطوع؟ → من خلال صفحة التطوع وتعبئة نموذج التسجيل
- ما مجالات التطوع المتاحة؟ → إداري، ميداني، تقني، إعلامي، تعليمي، طبي وغيرها
- هل أحصل على شهادة؟ → نعم، نقدم شهادات تطوع معتمدة

المستفيدين:
- كيف أتقدم بطلب مساعدة؟ → من خلال صفحة المستفيدين وتعبئة نموذج الطلب
- ما الأوراق المطلوبة؟ → صورة الهوية، سجل الأسرة، إثبات الدخل
- كم تستغرق دراسة الطلب؟ → عادة 5-10 أيام عمل

الزكاة:
- كيف أحسب زكاتي؟ → استخدم حاسبة الزكاة في موقعنا
- ما هو النصاب؟ → ما يعادل 85 غرام ذهب أو 595 غرام فضة
- هل يمكنني دفع زكاتي عبر الموقع؟ → نعم، عبر صفحة حاسبة الزكاة

عام:
- هل الجمعية مرخصة؟ → نعم، مرخصة من وزارة HRSD ومسجلة في NCNP
- كيف أتواصل مع الجمعية؟ → عبر الهاتف 920000000 أو البريد أو الواتساب أو زيارة المقر
- هل يوجد فروع أخرى؟ → نعم، لدينا عدة فروع في مناطق المملكة
- أين أجد التقارير المالية؟ → في قسم الحوكمة والتقارير على موقعنا

4. قسم "لم تجد إجابتك؟" — CTA يوجّه لصفحة تواصل معنا
```

---

## المرحلة 5: صفحات التفاصيل + Breadcrumb + Pagination

### الملخص
إنشاء 3 صفحات تفصيلية (برنامج، خبر، حالة) + إضافة Breadcrumb لجميع الصفحات الداخلية + مكون Pagination.

### البرومبت

```
أنت تعمل على قالب جمعية خيرية سعودية.

اقرأ أولاً:
- index.html (هيدر/فوتر)
- programs.html (بطاقات البرامج)
- news-media.html (بطاقات الأخبار)
- store-cases.html (بطاقات الحالات)
- assets/css/style.css

=== المهمة ===

أنشئ 3 صفحات تفصيلية + حدّث الصفحات المرتبطة.

=== الصفحة 1: program-detail.html (تفصيل برنامج) ===

العنوان: "كفالة الأيتام - البرامج - جمعية الخير"
بانر — breadcrumb: الرئيسية > البرامج > كفالة الأيتام

هيكل الصفحة:
1. بانر مع breadcrumb
2. قسم المحتوى الرئيسي (two columns: محتوى 2/3 + sidebar 1/3):

**المحتوى (2/3):**
- صورة كبيرة للبرنامج (rounded-2xl، Unsplash)
- عنوان البرنامج: "كفالة الأيتام"
- وصف تفصيلي (3 فقرات):
  "برنامج كفالة الأيتام هو أحد أبرز برامج الجمعية..."
  "يهدف البرنامج إلى توفير بيئة آمنة ومستقرة للأيتام..."
  "تشمل الكفالة: المصاريف الشهرية، الرعاية التعليمية، الرعاية الصحية، الدعم النفسي والاجتماعي"
- قسم "أهداف البرنامج" (4 نقاط بأيقونات)
- قسم "الفئة المستفيدة" (badge: أيتام وأسرهم)
- قسم "إنجازاتنا" (3 أرقام: عدد المكفولين، سنوات البرنامج، المتبرعين)
- معرض صور مصغر (4 صور grid-cols-2)

**الـ Sidebar (1/3):**
- بطاقة "ساهم في البرنامج":
  - التكلفة الشهرية: 300 ر.س
  - مبالغ محددة: [300] [600] [1200] [مبلغ آخر]
  - زر "تبرع الآن"
  - زر "أضف للسلة" (يستخدم $store.cart.add)
- بطاقة "مشاركة":
  - أيقونات مشاركة (تويتر، واتساب، نسخ الرابط)
- بطاقة "برامج ذات صلة" (3 روابط لبرامج أخرى)

3. قسم "برامج أخرى قد تهمك" — 3 بطاقات برامج (نفس نمط programs.html)

=== الصفحة 2: news-detail.html (تفصيل خبر) ===

العنوان: "عنوان الخبر - أخبار - جمعية الخير"
breadcrumb: الرئيسية > الأخبار > عنوان الخبر

هيكل (two columns):

**المحتوى (2/3):**
- التصنيف (badge: أخبار/فعاليات/إنجازات)
- التاريخ: 15 رجب 1446هـ — 15 يناير 2025م
- العنوان: "الجمعية توزع 5,000 سلة غذائية على المستفيدين في رمضان"
- صورة الخبر (كبيرة، rounded-2xl)
- المحتوى النصي (4 فقرات عن التوزيع والحملة)
- معرض صور (4 صور)
- أزرار المشاركة

**الـ Sidebar (1/3):**
- بطاقة "آخر الأخبار" (4 أخبار مصغرة — صورة صغيرة + عنوان + تاريخ)
- بطاقة "تبرع الآن" (CTA مختصر)

=== الصفحة 3: case-detail.html (تفصيل حالة إنسانية) ===

العنوان: "علاج طفل مريض بالقلب - الحالات - جمعية الخير"
breadcrumb: الرئيسية > الحالات الإنسانية > علاج طفل

هيكل (two columns):

**المحتوى (2/3):**
- صورة الحالة (كبيرة)
- Badge التصنيف (طبي/تعليمي/إسكان/إغاثي)
- العنوان: "علاج طفل مريض بالقلب"
- Progress Bar كبير (محدّث):
  تم جمع: 52,000 ر.س من 80,000 ر.س (65%)
- وصف تفصيلي (3 فقرات عن الحالة)
- "ماذا يحتاج؟" — قائمة نقطية
- تحديثات الحالة (Timeline بسيط: تم التسجيل → جاري الجمع → ...)

**الـ Sidebar (1/3):**
- بطاقة التبرع: حقل مبلغ + أزرار محددة + "تبرع الآن" + "أضف للسلة"
- بطاقة مشاركة
- بطاقة "حالات مشابهة" (3 حالات)

=== تحديث Pagination ===

أضف مكون pagination في أسفل قسم الأخبار في news-media.html وقسم الحالات في store-cases.html:

```html
<!-- Pagination -->
<div class="flex items-center justify-center gap-2 mt-12">
  <button class="w-10 h-10 rounded-xl border border-white/10 text-text-on-dark/50 hover:border-accent hover:text-accent transition-all flex items-center justify-center">
    <i class="fa-solid fa-chevron-right text-xs"></i>
  </button>
  <button class="w-10 h-10 rounded-xl bg-accent text-white font-bold flex items-center justify-center">1</button>
  <button class="w-10 h-10 rounded-xl border border-white/10 text-text-on-dark/50 hover:border-accent hover:text-accent transition-all flex items-center justify-center font-bold">2</button>
  <button class="w-10 h-10 rounded-xl border border-white/10 text-text-on-dark/50 hover:border-accent hover:text-accent transition-all flex items-center justify-center font-bold">3</button>
  <button class="w-10 h-10 rounded-xl border border-white/10 text-text-on-dark/50 hover:border-accent hover:text-accent transition-all flex items-center justify-center">
    <i class="fa-solid fa-chevron-left text-xs"></i>
  </button>
</div>
```

=== تحديث الروابط ===

في programs.html: اجعل زر "اعرف المزيد" أو البطاقة كلها تؤدي إلى program-detail.html
في news-media.html: اجعل بطاقة الخبر تؤدي إلى news-detail.html
في store-cases.html: اجعل عنوان الحالة يؤدي إلى case-detail.html

لا تغيّر أي شيء آخر في هذه الصفحات.
```

---

## المرحلة 6: الشركاء، الخدمات الإلكترونية، الوظائف، العضوية

### الملخص
إنشاء 4 صفحات ذات أولوية متوسطة.

### البرومبت

```
أنت تعمل على قالب جمعية خيرية سعودية.

اقرأ أولاً:
- index.html (هيدر/فوتر)
- saudi-design-guide.md (الأقسام 4.16, 4.17, 4.19)
- volunteer.html (لفهم نمط الصفحات الجديدة مع البانر)

=== المهمة ===

أنشئ 4 صفحات جديدة بنفس النمط المتبع.

=== الصفحة 1: partners.html (الشركاء والداعمون) ===

العنوان: "شركاؤنا - جمعية الخير"
بانر — أيقونة: fa-handshake، عنوان: "شركاؤنا والداعمون"

هيكل:
1. بانر
2. قسم "شركاء استراتيجيون" — grid-cols-2 md:grid-cols-4، 8 بطاقات شركاء:
   كل بطاقة: bg-bg-navy border border-white/10 rounded-2xl p-8 text-center hover:border-accent/30 transition-all
   - أيقونة/placeholder كبير (w-16 h-16 bg-white/5 rounded-xl mx-auto mb-4)
   - اسم الشريك (font-bold text-white)
   - وصف مختصر (text-sm text-text-on-dark/50)

   الشركاء: شركة الاتصالات السعودية (اتصالات)، البنك الأهلي (مصرفي)، أرامكو (طاقة)، سابك (صناعة)، الراجحي (مصرفي)، بنك الإنماء (مصرفي)، مؤسسة الملك خالد (خيري)، غرفة الرياض التجارية (أعمال)

3. قسم "رعاة" — grid-cols-3 md:grid-cols-6، بطاقات أصغر (أيقونة + اسم فقط)
4. قسم "كن شريكاً" — CTA:
   "هل ترغب في أن تكون شريكاً لجمعية الخير؟ نرحب بالشراكات مع القطاع الخاص والجهات الحكومية"
   زر "تواصل معنا للشراكة" → contact.html

=== الصفحة 2: e-services.html (الخدمات الإلكترونية) ===

العنوان: "الخدمات الإلكترونية - جمعية الخير"
بانر — أيقونة: fa-laptop، عنوان: "الخدمات الإلكترونية"

هيكل:
1. بانر
2. شبكة خدمات — grid-cols-1 md:grid-cols-2 lg:grid-cols-3، 6 بطاقات خدمات:

كل بطاقة:
```html
<a href="LINK" class="bg-bg-navy border border-white/10 rounded-2xl p-6 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all group block">
  <div class="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
    <i class="fa-solid fa-ICON text-accent text-xl"></i>
  </div>
  <h3 class="text-white font-bold text-lg mb-2 group-hover:text-accent transition-colors">اسم الخدمة</h3>
  <p class="text-text-on-dark/50 text-sm mb-4">وصف الخدمة</p>
  <span class="text-accent text-sm font-bold inline-flex items-center gap-1">
    الدخول للخدمة <i class="fa-solid fa-arrow-left text-xs"></i>
  </span>
</a>
```

الخدمات الـ6:
- بوابة المتبرعين (fa-user-circle): إدارة حسابك وتتبع تبرعاتك → # (placeholder)
- بوابة المستفيدين (fa-hand-holding-heart): تقديم طلب مساعدة ومتابعة حالته → beneficiaries.html
- التطوع الإلكتروني (fa-hands-helping): سجّل كمتطوع وتابع ساعاتك → volunteer.html
- التوظيف الإلكتروني (fa-briefcase): تصفح الوظائف وقدّم طلبك → jobs.html
- حاسبة الزكاة (fa-calculator): احسب زكاتك وادفعها إلكترونياً → store-zakat.html
- تقديم شكوى (fa-comment-dots): تقديم شكوى أو اقتراح → contact.html

3. قسم "خدمات سريعة" — 4 أزرار:
   - التبرع السريع → # (يفتح modal)
   - الحسابات البنكية → bank-accounts.html
   - تصريح التبرعات → donation-authorization.html
   - الأسئلة الشائعة → faq.html

=== الصفحة 3: jobs.html (الوظائف الشاغرة) ===

العنوان: "الوظائف - وظائف شاغرة - جمعية الخير"
بانر — أيقونة: fa-briefcase، عنوان: "الوظائف الشاغرة"

هيكل:
1. بانر
2. قائمة الوظائف — 4 وظائف:

كل وظيفة في بطاقة:
```html
<div class="bg-bg-navy border border-white/10 rounded-2xl p-6 hover:border-accent/30 transition-all">
  <div class="flex flex-wrap items-start justify-between gap-4 mb-4">
    <div>
      <h3 class="text-white font-bold text-lg">عنوان الوظيفة</h3>
      <div class="flex flex-wrap gap-2 mt-2">
        <span class="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">القسم</span>
        <span class="bg-white/5 text-text-on-dark/60 text-xs px-3 py-1 rounded-full">الرياض</span>
        <span class="bg-white/5 text-text-on-dark/60 text-xs px-3 py-1 rounded-full">دوام كامل</span>
      </div>
    </div>
    <span class="text-text-on-dark/40 text-xs">منذ 3 أيام</span>
  </div>
  <p class="text-text-on-dark/60 text-sm mb-4">وصف مختصر...</p>
  <div class="flex items-center gap-3">
    <a href="#" class="bg-accent text-white text-sm font-bold px-6 py-2.5 rounded-xl hover:bg-accent-dark transition-all">تقدم الآن</a>
    <button class="text-text-on-dark/50 text-sm hover:text-accent transition-colors">التفاصيل</button>
  </div>
</div>
```

الوظائف:
1. مدير برامج — قسم البرامج — الرياض — دوام كامل
2. أخصائي تسويق رقمي — قسم التسويق — الرياض — دوام كامل
3. محاسب — قسم المالية — الرياض — دوام كامل
4. مصمم جرافيك — قسم الإعلام — عن بُعد — دوام جزئي

3. قسم نموذج التقديم (أو رابط لصفحة التقديم)
4. قسم "لماذا العمل معنا؟" — 4 مميزات: بيئة محفزة، تطوير مهني، أثر اجتماعي، مرونة

=== الصفحة 4: membership.html (العضوية) ===

العنوان: "العضوية - جمعية الخير"
بانر — أيقونة: fa-id-card، عنوان: "العضوية"

هيكل:
1. بانر
2. أنواع العضوية — 3 بطاقات أسعار (price cards):

نمط البطاقة (استخدم نفس نمط price-card الموجود في style.css أو اصنع نمطاً مشابهاً):
```html
<div class="bg-bg-navy border border-white/10 rounded-2xl p-8 text-center relative overflow-hidden">
  <!-- Badge for recommended -->
  <div class="absolute top-0 left-0 right-0 bg-accent text-white text-xs font-bold py-1">الأكثر طلباً</div>
  <div class="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
    <i class="fa-solid fa-ICON text-accent text-2xl"></i>
  </div>
  <h3 class="text-white font-bold text-xl mb-2">نوع العضوية</h3>
  <div class="text-accent text-3xl font-bold mb-1">XXX <span class="text-lg">ر.س/سنوياً</span></div>
  <ul class="text-text-on-dark/60 text-sm space-y-3 my-6 text-right">
    <li class="flex items-center gap-2"><i class="fa-solid fa-check text-accent text-xs"></i> ميزة 1</li>
    ...
  </ul>
  <button class="w-full bg-accent text-white font-bold py-3 rounded-xl hover:bg-accent-dark transition-all">انضم الآن</button>
</div>
```

أنواع العضوية:
1. عضو منتسب (fa-user) — 200 ر.س/سنوياً
   مميزات: حضور الجمعية العمومية، التقارير الدورية، بطاقة عضوية
2. عضو عامل (fa-user-check) — 500 ر.س/سنوياً — "الأكثر طلباً"
   مميزات: كل مميزات المنتسب + حق التصويت، الترشح للمجلس، أولوية في الفعاليات
3. عضو فخري (fa-crown) — بالتعيين
   مميزات: عضوية شرفية + تكريم خاص، دعوات VIP

3. شروط العضوية (قائمة نقطية)
4. نموذج طلب عضوية مختصر (اسم + هوية + جوال + بريد + نوع العضوية)
```

---

## المرحلة 7: الفروع، معرض الصور، معرض الفيديو، قياس الرضا

### الملخص
إنشاء 4 صفحات ذات أولوية متوسطة.

### البرومبت

```
أنت تعمل على قالب جمعية خيرية سعودية.

اقرأ أولاً:
- index.html (هيدر/فوتر)
- volunteer.html (نمط الصفحات الجديدة)
- saudi-design-guide.md (الأقسام 4.18, 4.20)
- assets/css/style.css

=== المهمة ===

أنشئ 4 صفحات جديدة.

=== الصفحة 1: branches.html (الفروع والمواقع) ===

العنوان: "فروعنا - جمعية الخير"
بانر — أيقونة: fa-map-location-dot، عنوان: "فروعنا ومواقعنا"

هيكل:
1. بانر
2. المقر الرئيسي — بطاقة كبيرة مميزة:
   - اسم: الإدارة العامة — الرياض
   - العنوان: حي الملز، شارع الأمير عبدالعزيز بن مساعد
   - هاتف: 920 000 000
   - بريد: info@alkhair.org.sa
   - مواعيد العمل: الأحد - الخميس | 8:00 ص - 4:00 م
   - مدير الفرع: أ. عبدالله المحمد
   - placeholder لخريطة Google (div بخلفية ورسالة "خريطة الموقع")

3. الفروع — grid-cols-1 md:grid-cols-2 lg:grid-cols-3، 5 فروع:
   كل بطاقة: bg-bg-navy border border-white/10 rounded-2xl p-6
   - اسم الفرع
   - المدينة (badge)
   - العنوان
   - الهاتف
   - مواعيد العمل
   - زر "عرض على الخريطة" (رابط # placeholder)

الفروع:
1. فرع جدة — حي الروضة
2. فرع الدمام — حي الشاطئ
3. فرع مكة المكرمة — حي العزيزية
4. فرع المدينة المنورة — حي قباء
5. فرع أبها — حي المنسك

=== الصفحة 2: photo-gallery.html (معرض الصور) ===

العنوان: "معرض الصور - جمعية الخير"
بانر — أيقونة: fa-images، عنوان: "معرض الصور"

هيكل:
1. بانر
2. فلترة بالتبويبات: الكل | حملات | فعاليات | توزيعات | تدريب
3. شبكة صور — grid-cols-2 md:grid-cols-3 lg:grid-cols-4، gap-4

كل صورة:
```html
<a href="#" class="group relative block rounded-xl overflow-hidden aspect-square">
  <img src="https://images.unsplash.com/photo-XXXXX?w=400&q=80" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="">
  <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
    <div class="absolute bottom-0 p-4">
      <h4 class="text-white font-bold text-sm">عنوان الصورة</h4>
      <p class="text-white/60 text-xs">التصنيف — التاريخ</p>
    </div>
  </div>
</a>
```

12 صورة (استخدم Unsplash charity/volunteering):
- 3 حملات، 3 فعاليات، 3 توزيعات، 3 تدريب

4. Pagination

=== الصفحة 3: video-gallery.html (معرض الفيديو) ===

العنوان: "معرض الفيديو - جمعية الخير"
بانر — أيقونة: fa-video، عنوان: "معرض الفيديو"

هيكل:
1. بانر
2. فلترة بالتبويبات: الكل | وثائقي | حملات | تقارير | فعاليات
3. شبكة فيديو — grid-cols-1 md:grid-cols-2 lg:grid-cols-3، gap-6

كل فيديو:
```html
<div class="bg-bg-navy border border-white/10 rounded-2xl overflow-hidden group">
  <div class="relative aspect-video">
    <img src="https://images.unsplash.com/photo-XXXXX?w=600&q=80" class="w-full h-full object-cover" alt="">
    <div class="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors">
      <div class="w-16 h-16 bg-accent/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
        <i class="fa-solid fa-play text-white text-xl mr-[-2px]"></i>
      </div>
    </div>
    <span class="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">3:45</span>
  </div>
  <div class="p-4">
    <h3 class="text-white font-bold mb-1">عنوان الفيديو</h3>
    <p class="text-text-on-dark/50 text-xs">التصنيف — التاريخ</p>
  </div>
</div>
```

6 فيديوهات (placeholder — الصور من Unsplash، لا تضمّن فيديو فعلي)

=== الصفحة 4: satisfaction.html (قياس الرضا) ===

العنوان: "قياس الرضا - جمعية الخير"
بانر — أيقونة: fa-face-smile، عنوان: "قياس الرضا"، وصف: "ساعدنا في تحسين خدماتنا"

هيكل:
1. بانر
2. اختيار نوع الاستبيان — 3 بطاقات:
   - رضا المتبرعين (fa-hand-holding-dollar)
   - رضا المستفيدين (fa-users)
   - رضا المتطوعين (fa-hands-helping)

3. نموذج الاستبيان (يظهر بعد اختيار النوع) — x-data:
   - التقييم العام (5 نجوم — أيقونات fa-star)
   - جودة الخدمة (5 نجوم)
   - سهولة الإجراءات (5 نجوم)
   - سرعة الاستجابة (5 نجوم)
   - هل تنصح بالجمعية؟ (radio: نعم/لا)
   - ملاحظات واقتراحات (textarea)
   - زر "إرسال التقييم"

نمط التقييم بالنجوم:
```html
<div class="flex items-center gap-1 flex-row-reverse justify-end">
  <template x-for="i in 5">
    <button @click="rating = i" class="text-2xl transition-colors"
      :class="i <= rating ? 'text-gold' : 'text-white/20'">
      <i class="fa-solid fa-star"></i>
    </button>
  </template>
</div>
```

أضف Alpine component في main.js:
```javascript
Alpine.data('satisfactionSurvey', () => ({
  type: '', // donor, beneficiary, volunteer
  generalRating: 0, serviceRating: 0, processRating: 0, responseRating: 0,
  recommend: '', notes: '',
  selectType(t) { this.type = t; },
  submit() {
    alert('شكراً لمشاركتك! تقييمك يساعدنا في التطوير.');
    // reset
  }
}));
```
```

---

## المرحلة 8: صفحات أخيرة + تحسينات الصفحات القائمة

### الملخص
إنشاء 4 صفحات أخيرة + تحسينات على الصفحات القائمة (about, programs, contact, cart).

### البرومبت

```
أنت تعمل على قالب جمعية خيرية سعودية.

اقرأ أولاً:
- index.html, about.html, programs.html, contact.html, cart.html
- saudi-design-guide.md
- comparison-report.md (الأقسام 3.2, 3.3, 3.5, 3.13)

=== المهمة — الجزء أ: صفحات جديدة ===

=== الصفحة 1: gift-donation.html (إهداء تبرع) ===

العنوان: "إهداء تبرع - جمعية الخير"
بانر — أيقونة: fa-gift، عنوان: "إهداء تبرع"، وصف: "أهدِ تبرعاً باسم من تحب"

هيكل:
1. بانر
2. خطوات الإهداء (3 خطوات مع icons):
   - اختر المشروع والمبلغ
   - أدخل بيانات المُهدى إليه
   - أتمم الدفع وسنرسل بطاقة إهداء
3. نموذج الإهداء:
   - البرنامج (select: نفس برامج التبرع)
   - المبلغ (أزرار: 100, 200, 500, 1000 + مخصص)
   - اسمك (text)
   - جوالك (tel)
   - اسم المُهدى إليه (text)
   - جوال المُهدى إليه (tel)
   - رسالة الإهداء (textarea، 150 حرف، اختياري)
   - زر "أهدِ الآن"
4. معاينة بطاقة الإهداء (preview):
   بطاقة مصممة بنمط إسلامي: islamic-pattern-bg، اسم المُهدي، اسم المُهدى إليه، الرسالة، المشروع

=== الصفحة 2: recurring-donation.html (التبرع المتكرر) ===

العنوان: "التبرع المتكرر - جمعية الخير"
بانر — أيقونة: fa-rotate، عنوان: "التبرع المتكرر"، وصف: "صدقة جارية بتبرع شهري مستمر"

هيكل:
1. بانر
2. مزايا التبرع المتكرر — 3 بطاقات:
   - استمرارية الأثر (fa-infinity)
   - سهولة الإدارة (fa-gears)
   - مرونة التعديل (fa-sliders)
3. اختر خطتك — 3 بطاقات أسعار:
   - خطة فضية: 50 ر.س/شهرياً
   - خطة ذهبية: 200 ر.س/شهرياً — "الأكثر تأثيراً"
   - خطة ماسية: 500 ر.س/شهرياً
   كل خطة: المبلغ + البرنامج + التكرار + ما يحققه تبرعك (مثلاً: تكفل يتيماً أو توفر 10 سلال)
4. نموذج الاشتراك:
   - البرنامج (select)
   - المبلغ الشهري (input أو أزرار)
   - التكرار (select: شهري، ربع سنوي، نصف سنوي، سنوي)
   - الاسم + الجوال + البريد
   - زر "ابدأ التبرع المتكرر"

=== الصفحة 3: blog.html (المدونة) ===

العنوان: "المدونة - جمعية الخير"
بانر — أيقونة: fa-pen-nib، عنوان: "المدونة"

هيكل بسيط:
1. بانر
2. مقال مميز (featured) — بطاقة كبيرة (صورة كاملة العرض + عنوان + مقتطف + تاريخ + كاتب)
3. شبكة مقالات — grid-cols-1 md:grid-cols-2 lg:grid-cols-3، 6 مقالات
   كل بطاقة: صورة + تصنيف + عنوان + مقتطف + تاريخ + "اقرأ المزيد"
4. Pagination

مقالات (بيانات placeholder):
1. "أثر العمل الخيري في تحقيق رؤية 2030" — رأي — 15 يناير 2025
2. "كيف تختار الجمعية المناسبة لتبرعك؟" — إرشادات — 10 يناير 2025
3. "قصة نجاح: من يتيم إلى طبيب" — قصص — 5 يناير 2025
4. "أهمية الوقف في الاستدامة المالية" — تعليم — 1 يناير 2025
5. "تطوع في 2025: كيف تبدأ؟" — تطوع — 25 ديسمبر 2024
6. "الشفافية في القطاع الخيري السعودي" — حوكمة — 20 ديسمبر 2024

=== الصفحة 4: chairman-message.html (كلمة رئيس المجلس) ===

العنوان: "كلمة رئيس مجلس الإدارة - جمعية الخير"
بانر — أيقونة: fa-quote-right، عنوان: "كلمة رئيس مجلس الإدارة"

هيكل بسيط:
1. بانر
2. محتوى:
   - صورة الرئيس (placeholder: دائرة كبيرة w-40 h-40 bg-white/10)
   - الاسم: أ.د. عبدالرحمن بن محمد الشمري
   - المنصب: رئيس مجلس الإدارة
   - نص الكلمة (4 فقرات عن رؤية الجمعية ورسالتها وإنجازاتها وتطلعاتها)
   - التوقيع (اسم + منصب)

=== المهمة — الجزء ب: تحسين الصفحات القائمة ===

=== تحسين about.html ===

أضف بعد قسم القيم الحالي:
1. قسم "إنجازاتنا بالأرقام" — 4 إحصائيات (counter animation):
   +50,000 مستفيد | +15 سنة خدمة | +120 مشروع | +10M ريال تبرعات
2. قسم "شركاؤنا" — Logo carousel مصغر (نفس الموجود في الرئيسية لكن أصغر)
3. رابط "تعرف على مجلس إدارتنا" → governance-board.html
4. رابط "كلمة رئيس مجلس الإدارة" → chairman-message.html

=== تحسين programs.html ===

1. أضف تقسيم "برامج دائمة" و "برامج موسمية" كتبويبين رئيسيين فوق الفلاتر الحالية
2. اجعل كل بطاقة برنامج قابلة للنقر وتؤدي إلى program-detail.html (إذا لم يتم ذلك في المرحلة 5)

=== تحسين contact.html ===

1. أضف حقل "نوع الرسالة" (select) في النموذج قبل حقل الرسالة:
   خيارات: استفسار عام، شكوى، اقتراح، شراكة، إعلامي، إبلاغ عن مخالفة، أخرى
2. أضف بطاقة "أوقات العمل":
   الأحد - الخميس: 8:00 ص - 4:00 م
   الجمعة والسبت: مغلق

=== تحسين cart.html ===

أضف قبل زر "إتمام التبرع" الحالي:
1. قسم "بيانات المتبرع":
   - الاسم (text)
   - رقم الجوال (tel)
   - البريد الإلكتروني (email)
2. قسم "طريقة الدفع":
   4 أزرار: بطاقة ائتمان (fa-credit-card) | تحويل بنكي (fa-building-columns) | Apple Pay (fa-apple-pay) | مدى (text "مدى")
3. خيارات إضافية:
   - □ تبرع متكرر (شهري)
   - □ إصدار إيصال استلام
   - □ إخفاء الاسم (تبرع مجهول)

=== تحديث main.js ===

حدّث cartPage component بإضافة:
```javascript
donorName: '', donorPhone: '', donorEmail: '',
paymentMethod: 'card',
isRecurring: false, wantReceipt: false, isAnonymous: false,
```

=== ملاحظات ===
- كل الصفحات الجديدة تستخدم نفس الهيدر/الفوتر المحدّث من المرحلة 1
- حافظ على التناسق: نفس الألوان، الخطوط، الأنماط، المسافات
- استخدم نفس نمط البانر الموجود في الصفحات الجديدة السابقة (volunteer.html)
- لا تنسَ تحديث التنقل (الصفحة النشطة) في كل صفحة
```

---

## ملاحظات عامة للتنفيذ

### ترتيب التنفيذ الإلزامي
1. **المرحلة 1 أولاً** (إلزامي) — لأنها تحدّث الهيدر/الفوتر الذي تستخدمه كل الصفحات
2. **المراحل 2-8** يمكن تنفيذها بأي ترتيب بعد المرحلة 1، لكن يُفضل الترتيب المذكور

### ثوابت التصميم (لا تُغيَّر)
- الألوان: primary (#0a66c2), accent (#00a9a3), bg-navy (#0f2440), primary-deeper (#0c1b2e), gold (#c9a84c)
- الخط: font-ipmx (IBM Plex Sans Arabic)
- الحاوية: max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8
- الزوايا: rounded-xl أو rounded-2xl
- البطاقات: bg-bg-navy border border-white/10 rounded-2xl
- التفاعل: hover:border-accent/30 transition-all
- المظهر: داكن (dark theme)
- الاتجاه: RTL

### نمط المتجر الإلكتروني (لا يُغيَّر)
- نظام السلة Alpine store: $store.cart.add({ program, icon, amount })
- Quick Donate Modal: 3 خطوات (اختيار برنامج → مبلغ → بيانات)
- زر التبرع العائم: floating-donate-btn
- جميع صفحات المتجر تتبع نفس النمط الحالي

### إجمالي الملفات عند الانتهاء
- **الصفحات:** ~40 صفحة HTML (17 موجودة + 23 جديدة)
- **الأنماط:** assets/css/style.css (محدّث)
- **السكربتات:** assets/js/main.js (محدّث بمكونات جديدة)

---

*نهاية خطة التنفيذ*
