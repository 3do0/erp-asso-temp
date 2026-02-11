# تحليل شامل لمشروع قالب الجمعية الخيرية

> **تاريخ التحليل:** 2026-02-08
> **إجمالي الملفات:** 19 ملف (17 HTML + 1 CSS + 1 JS)
> **إجمالي الأسطر:** 12,473 سطر

---

## 1. نظرة عامة على المشروع

### 1.1 وصف المشروع
قالب موقع إلكتروني لجمعية خيرية سعودية باسم "جمعية الخير للعمل الإنساني". الموقع مكوّن من 17 صفحة HTML ثابتة (Static) بدون نظام بناء (Build System) أو قوالب (Templating). كل صفحة تحتوي على نسخة كاملة من الهيدر والفوتر والمودالات.

### 1.2 التقنيات المستخدمة

| التقنية | الإصدار | الاستخدام |
|---------|---------|-----------|
| HTML5 | - | هيكل الصفحات (RTL, lang="ar") |
| Tailwind CSS | CDN (مع plugins: forms, container-queries) | التنسيق الرئيسي |
| Alpine.js | 3.x (defer CDN) | التفاعلية والمكوّنات |
| Font Awesome | 6.5.1 (CDN) | الأيقونات |
| Lordicon | CDN (lordicon.js) | أيقونات متحركة |
| Swiper | 11 (CDN) | السلايدر (index + news-media فقط) |
| CSS مخصص | style.css (1,561 سطر) | أنماط مخصصة |
| JS مخصص | main.js (372 سطر) | مكوّنات Alpine وتفاعلات |

### 1.3 هيكل الملفات

```
charity-template/
├── index.html                  (888 سطر) - الصفحة الرئيسية
├── about.html                  (582 سطر) - عن الجمعية
├── programs.html               (636 سطر) - البرامج
├── news-media.html             (895 سطر) - المركز الإعلامي
├── contact.html                (572 سطر) - تواصل معنا
├── cart.html                   (528 سطر) - سلة التبرعات
├── store-cases.html            (510 سطر) - الحالات الإنسانية
├── store-sponsorships.html     (520 سطر) - الكفالات
├── store-zakat.html            (536 سطر) - حاسبة الزكاة
├── store-sacrifices.html       (548 سطر) - الأضاحي والعقيقة
├── store-inkind.html           (562 سطر) - التبرعات العينية
├── store-endowments.html       (583 سطر) - الأوقاف والصدقات
├── governance-board.html       (585 سطر) - مجلس الإدارة
├── governance-policies.html    (626 سطر) - اللوائح والسياسات
├── governance-reports.html     (610 سطر) - التقارير المالية
├── governance-transparency.html(665 سطر) - الشفافية والإفصاح
├── governance-structure.html   (697 سطر) - الهيكل التنظيمي
└── assets/
    ├── css/
    │   └── style.css           (1,561 سطر) - الأنماط المخصصة
    ├── js/
    │   └── main.js             (372 سطر) - مكوّنات Alpine.js
    └── fonts/
        └── IBMPlexSansArabic-Regular.ttf - الخط العربي
```

### 1.4 إعدادات Tailwind CSS (مضمّنة في كل صفحة)

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        "primary": "#0a66c2",        // أزرق رئيسي
        "primary-dark": "#004182",   // أزرق داكن
        "primary-deeper": "#0c1b2e", // كحلي عميق (خلفية الصفحات)
        "accent": "#00a9a3",         // تيل/أخضر زمردي
        "accent-light": "#e6f7f6",   // تيل فاتح
        "accent-dark": "#008a85",    // تيل داكن
        "bg-light": "#fafbfc",       // خلفية فاتحة
        "bg-subtle": "#f5f7fa",      // خلفية رمادية خفيفة
        "bg-navy": "#0f2440",        // كحلي (الهيدر والفوتر)
        "text-primary": "#1a1d29",   // نص رئيسي
        "text-secondary": "#5f6c7b", // نص ثانوي
        "text-on-dark": "#e8ecf1",   // نص على خلفية داكنة
        "border-color": "#e4e9f0",   // لون الحدود
        "gold": "#c9a84c"            // ذهبي (للأوقاف والمميز)
      },
      fontFamily: {
        "ipmx": ["IPMX", "IBM Plex Sans Arabic", "Segoe UI", "sans-serif"]
      }
    }
  }
}
```

**ملاحظة:** بعض الصفحات لا تتضمن جميع ألوان Tailwind (مثل about.html تفتقد bg-light, bg-subtle, text-primary, text-secondary, border-color). هذا عدم اتساق بسيط.

---

## 2. المكوّنات المشتركة (مكررة في جميع الصفحات)

### 2.1 الهيدر (Header)
**الموقع:** أعلى كل صفحة (sticky top-0 z-50)
**الخلفية:** `bg-primary-deeper/95 backdrop-blur-md`
**الحاوية:** `max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8`
**الارتفاع:** `h-20`

#### مكوّنات الهيدر:

**1. الشعار (Logo):**
- أيقونة Lordicon (`ohfmmfhn.json` - قلب) داخل مربع مدرّج `from-primary to-accent`
- اسم الجمعية "جمعية الخير" + وصف "للعمل الإنساني"
- الاسم مخفي على الشاشات الصغيرة (`hidden sm:block`)
- رابط إلى `index.html`

**2. التنقل الرئيسي (Desktop Nav):**
مخفي على الموبايل (`hidden lg:flex`). الروابط:

| الرابط | الصفحة | ملاحظات |
|--------|--------|---------|
| الرئيسية | index.html | مميز بـ accent عند الصفحة النشطة |
| عن الجمعية | about.html | - |
| البرامج | programs.html | - |
| متجر الجمعية | (dropdown) | قائمة منسدلة بـ 6 عناصر |
| الحوكمة | (dropdown) | قائمة منسدلة بـ 5 عناصر |
| المركز الإعلامي | news-media.html | - |
| تواصل معنا | contact.html | - |

**3. القوائم المنسدلة (Dropdowns):**

**قائمة المتجر** (6 عناصر، كل عنصر بأيقونة FA):
| العنصر | الأيقونة | الرابط |
|--------|----------|--------|
| الحالات الإنسانية | `fa-hand-holding-heart` | store-cases.html |
| الكفالات | `fa-children` | store-sponsorships.html |
| حاسبة الزكاة | `fa-calculator` | store-zakat.html |
| الأضاحي والعقيقة | `fa-cow` | store-sacrifices.html |
| التبرعات العينية | `fa-box-open` | store-inkind.html |
| الأوقاف والصدقات | `fa-landmark` | store-endowments.html |

**قائمة الحوكمة** (5 عناصر):
| العنصر | الأيقونة | الرابط |
|--------|----------|--------|
| مجلس الإدارة | `fa-users` | governance-board.html |
| اللوائح والسياسات | `fa-scale-balanced` | governance-policies.html |
| التقارير المالية | `fa-chart-pie` | governance-reports.html |
| الشفافية والإفصاح | `fa-eye` | governance-transparency.html |
| الهيكل التنظيمي | `fa-sitemap` | governance-structure.html |

كلا القائمتين يستخدمان Alpine.js `x-data` مع click-toggle و `@click.outside` للإغلاق.
تأثيرات الانتقال: `transition ease-out duration-200` للظهور، `ease-in duration-150` للاختفاء.

**4. أزرار الإجراءات (Actions):**
- **بحث:** زر يفتح مودال البحث (Lordicon `msoeawqm.json`)
- **سلة التبرعات:** أيقونة `fa-cart-shopping` مع badge يعرض عدد العناصر عبر `$store.cart.count`
- **حساب المستخدم:** (مخفي على الموبايل `hidden md:flex`) dropdown يحتوي على: تسجيل الدخول، إنشاء حساب، تبرعاتي (معطّل)، الإعدادات (معطّل)
- **زر القائمة المحمولة:** `fa-bars` (مرئي `lg:hidden` لكن بدون وظيفة فعلية)

**5. تمييز الصفحة النشطة:**
- الصفحة النشطة تأخذ: `text-accent text-sm font-bold bg-accent/10`
- باقي الروابط: `text-white text-sm font-medium hover:text-accent hover:bg-white/5`
- في القوائم المنسدلة: العنصر النشط يأخذ `text-accent bg-white/5`

### 2.2 الفوتر (Footer)
**الخلفية:** `bg-bg-navy border-t border-white/10`
**الحاوية:** `max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12`
**التخطيط:** شبكة 4 أعمدة `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`

#### أعمدة الفوتر:

**العمود 1 - معلومات الجمعية:**
- شعار مصغّر + اسم "جمعية الخير"
- وصف مختصر

**العمود 2 - روابط سريعة:**
| الرابط | الوجهة |
|--------|--------|
| عن الجمعية | about.html |
| البرامج | programs.html |
| متجر الجمعية | store-cases.html |
| الحوكمة | governance-board.html |
| تبرع الآن | donate.html ⚠️ |
| الأخبار | news-media.html |
| تواصل معنا | contact.html |

> ⚠️ **خلل:** رابط "تبرع الآن" يشير إلى `donate.html` وهي صفحة غير موجودة في المشروع.

**ملاحظة مهمة:** صفحات الحوكمة الخمس تستخدم `donate.html` في رابط "تبرع الآن" بدلاً من `contact.html`.

**العمود 3 - تواصل معنا:**
- العنوان: الرياض، المملكة العربية السعودية (أيقونة Lordicon `surcxhka.json`)
- الهاتف: `+966 XX XXX XXXX` (placeholder)
- البريد: `info@alkhair.org.sa`

**العمود 4 - النشرة البريدية:**
- وصف + حقل إدخال البريد + زر إرسال (`fa-paper-plane`)
- لا توجد وظيفة فعلية (لا يوجد action أو Alpine binding)

**شريط الحقوق:** `© 2026 جمعية الخير للعمل الإنساني` + روابط سوشيال (تويتر، إنستقرام، يوتيوب، سناب شات) - جميعها `href="#"`

### 2.3 مودال التبرع السريع (Quick Donate Modal)
**المكوّن:** `x-data="quickDonateModal"` (معرّف في main.js)
**Z-Index:** `z-9999`
**الهيكل:** 3 خطوات متسلسلة

#### الخطوة 1 - اختيار البرنامج:
7 برامج متاحة:

| البرنامج | الأيقونة |
|----------|----------|
| كفالة الأيتام | `fa-heart` |
| سقيا الماء | `fa-droplet` |
| التعليم والتدريب | `fa-graduation-cap` |
| الإغاثة العاجلة | `fa-truck-medical` |
| الأضاحي والعقيقة | `fa-hand-holding-heart` |
| الإسكان الخيري | `fa-house` |
| تبرع عام | `fa-hands-holding-heart` |

عرض كشبكة 2 أعمدة من أزرار `modal-category-btn`.

#### الخطوة 2 - اختيار المبلغ:
- 6 مبالغ محددة مسبقاً: `[50, 100, 200, 500, 1000, 2000]` ريال
- حقل إدخال مبلغ مخصص (الحد الأدنى 10 ريال)
- عرض كشبكة 3 أعمدة (`modal-amount-grid`)
- تتحول إلى 2 أعمدة على الموبايل

#### الخطوة 3 - بيانات المتبرع والدفع:
- **الحقول:**
  - الاسم (مطلوب)
  - رقم الجوال (مطلوب)
  - البريد الإلكتروني (اختياري)
- **طرق الدفع:** 3 خيارات
  - بطاقة (`fa-credit-card`)
  - تحويل بنكي (`fa-building-columns`)
  - Apple Pay (`fa-apple-pay`)
- **ملخص:** يعرض البرنامج المختار والمبلغ
- **أزرار:**
  - "أضف للسلة" → يضيف للسلة عبر `$store.cart.add()`
  - "تبرع الآن" → يعرض تنبيه `alert()` فقط (لا يوجد بوابة دفع حقيقية)

#### مؤشر الخطوات (Step Indicator):
- 3 نقاط متصلة بخطوط في هيدر المودال
- الخطوة المكتملة تعرض أيقونة ✓ (Lordicon `egiwmiit.json`)
- ألوان: نشط = `--primary`، مكتمل = `--accent`

#### زر التبرع العائم (Floating Donate Button):
- **الموقع:** `fixed bottom-2rem right-2rem z-999`
- **الشكل:** حبة (pill) `border-radius: 50px`
- **الخلفية:** `gradient(accent → accent-dark)`
- **الظل:** `0 8px 28px rgba(0, 169, 163, 0.45)`
- **الأنيميشن:**
  - `pulse-donate`: نبض خارجي كل 2.5 ثانية
  - `heartbeat`: نبض قلب للأيقونة كل 1.8 ثانية
  - يتوقف عند hover
- **النص:** "تبرع سريع" + أيقونة Lordicon قلب
- **Responsive:** أصغر على 640px

### 2.4 مودال البحث (Search Modal)
**المكوّن:** `x-data="searchModal"` (معرّف في main.js)
**Z-Index:** `z-9999`
- عنوان "ما الذي تبحث عنه؟"
- حقل إدخال مع أيقونة بحث Lordicon متحركة
- البحث يعرض `alert()` فقط (غير وظيفي)
- يُغلق بـ Escape أو النقر على الخلفية

### 2.5 زر العودة للأعلى (Scroll to Top)
- **الموقع:** `fixed bottom-2rem left-2rem z-50`
- يظهر عند التمرير أكثر من 400px
- **الشكل:** دائرة 44x44px، خلفية `--primary`
- مُعرّف في main.js عبر vanilla JS (ليس Alpine)

---

## 3. تحليل الصفحات بالتفصيل

### 3.1 الصفحة الرئيسية (index.html) - 888 سطر

#### القسم 1: Hero Section
- **الارتفاع:** `min-h-[85vh]`
- **السلايدر:** Swiper مع 5 صور خلفية من Unsplash:
  - صورة إغاثية
  - صورة أطفال
  - صورة تبرع
  - صورة تطوع
  - صورة يد مساعدة
- **التأثير:** `effect: 'fade'` مع `crossFade: true`
- **السرعة:** `speed: 2000ms`، `autoplay.delay: 5000ms`
- **الطبقة:** تدرج كحلي فوق الصور `from-primary-deeper via-primary-deeper/95 to-primary-deeper/70`
- **المحتوى:**
  - شارة "معاً نصنع الأثر" مع Lordicon
  - عنوان رئيسي: "نمد يد العون لمن يحتاجها"
  - وصف فقرة
  - زران: "ساهم معنا" (يشير لـ donate.html ⚠️) + "تعرّف على برامجنا" (programs.html)
- **ملاحظة:** التأثير Ken Burns (zoom-in بطيء) مطبّق عبر CSS: `.swiper-slide-active > div { transform: scale(1.08) }` مع `transition: transform 8s`

#### القسم 2: Stats Section (الإحصائيات)
- **الخلفية:** `bg-bg-navy border-y border-white/10 py-16`
- **التخطيط:** شبكة 4 أعمدة
- **الإحصائيات** (قيم ثابتة، ليست counter animation):

| الرقم | الوصف | لون الأيقونة | Lordicon |
|-------|-------|-------------|---------|
| 15,000+ | مستفيد | accent | `bhfjfgqz.json` |
| 120+ | مشروع منجز | primary | `iltqorsz.json` |
| 500+ | متطوع | gold | `ohfmmfhn.json` |
| 12+ | سنوات من العطاء | accent | `kbtmbyzy.json` |

> **ملاحظة:** الأرقام هنا ثابتة في HTML. مكوّن `counter` معرّف في main.js لكنه غير مستخدم في هذه الصفحة.

#### القسم 3: من نحن (About Brief)
- **الخلفية:** `bg-primary-deeper py-20`
- نص تعريفي موجز عن الجمعية
- رابط "اعرف المزيد عنّا" إلى about.html

#### القسم 4: البرامج (Programs Grid)
- **الخلفية:** `bg-bg-navy py-20`
- 4 بطاقات برامج (وليس 8 كما في programs.html):

| البرنامج | لون الشريط العلوي | لون الأيقونة | Lordicon |
|----------|-------------------|-------------|---------|
| كفالة الأيتام | accent | accent | `ohfmmfhn.json` |
| سقيا الماء | primary | primary | `dfxesbyu.json` |
| التعليم والتدريب | gold | gold | `kipaqhoz.json` |
| الإغاثة العاجلة | red-500 | red-500 | `nkmsrxys.json` |

- كل بطاقة: شريط ملوّن 1px أعلاها + أيقونة + عنوان + وصف + رابط "التفاصيل"
- زر "عرض جميع البرامج" أسفل الشبكة

#### القسم 5: CTA التبرع (Donation CTA)
- **الخلفية:** تدرج `from-primary to-primary-dark` + نمط نجمي SVG
- أزرار مبالغ: 50, 100, 250, 500, 1000 ر.س (أزرار ديكورية فقط، بدون وظيفة)
- زر "تبرع الآن" يشير إلى `donate.html` ⚠️

#### القسم 6: آخر الأخبار (Latest News)
- **الخلفية:** `bg-primary-deeper py-20`
- 3 بطاقات أخبار:

| الخبر | التصنيف | التاريخ |
|-------|---------|---------|
| حملة "شتاء دافئ" 2026 | أخبار (accent) | 15 يناير 2026 |
| التقرير السنوي 2025 | تقرير (primary) | 8 يناير 2026 |
| افتتاح 5 آبار مياه | مشاريع (gold) | 2 يناير 2026 |

- الصور placeholder (Lordicon بدلاً من صور حقيقية)
- زر "جميع الأخبار" يشير إلى news-media.html

#### السكريبتات الخاصة:
- Swiper JS CDN مُحمّل
- تهيئة Hero Swiper inline في `<script>` بأسفل الصفحة

---

### 3.2 عن الجمعية (about.html) - 582 سطر

#### القسم 1: Page Hero
- **الخلفية:** `gradient(135deg, primary-deeper → bg-navy)` عبر class `.page-hero`
- **Breadcrumb:** الرئيسية > عن الجمعية
- عنوان "عن الجمعية" + وصف فرعي

#### القسم 2: التعريف بالجمعية
- تخطيط عمودين: نص تعريفي + صورة placeholder
- تأسست عام 2014
- مرخّصة من وزارة الموارد البشرية (ذكر بدون رقم ترخيص)

#### القسم 3: الرؤية والرسالة
- بطاقتان:
  - **الرؤية:** أيقونة Lordicon `tyyldlbn.json` - "مجتمع متكافل..."
  - **الرسالة:** أيقونة Lordicon `lewtedlh.json` - "تقديم العون..."

#### القسم 4: القيم (6 قيم)
شبكة 3 أعمدة:

| القيمة | الأيقونة |
|--------|----------|
| الشفافية | `fa-eye` |
| التخصص | `fa-bullseye` |
| الالتزام | `fa-handshake` |
| التركيز على المستفيد | `fa-users` |
| الابتكار | `fa-lightbulb` |
| العمل الجماعي | `fa-people-group` |

#### القسم 5: CTA
- نص تحفيزي + زر "ساهم معنا" → `donate.html` ⚠️

---

### 3.3 البرامج (programs.html) - 636 سطر

#### القسم 1: Page Hero
- Breadcrumb + عنوان + وصف

#### القسم 2: فلتر وشبكة البرامج
- **المكوّن:** `x-data="programsFilter"` (معرّف في main.js)
- **تبويبات الفلتر:** 5 تصنيفات

| التبويب | القيمة |
|---------|--------|
| الكل | all |
| التعليم | education |
| الصحة | health |
| الرعاية الاجتماعية | social |
| الطوارئ | emergency |

- **البرامج** (8 برامج معرّفة في main.js):

| البرنامج | التصنيف | الأيقونة |
|----------|---------|----------|
| كفالة الأيتام | social | `fa-heart` |
| بناء المساجد | education | `fa-mosque` |
| سقيا الماء | health | `fa-droplet` |
| الإغاثة العاجلة | emergency | `fa-truck-medical` |
| التعليم والتدريب | education | `fa-graduation-cap` |
| العيادات الصحية | health | `fa-stethoscope` |
| الأضاحي والعقيقة | social | `fa-hand-holding-heart` |
| الإسكان الخيري | social | `fa-house` |

- كل بطاقة برنامج: أيقونة + شارة تصنيف + عنوان + وصف + زران (تبرع + تفاصيل)
- **ملاحظة:** بطاقات programs.html تحتوي على أشرطة تقدم (progress bars) في HTML ثابت بقيم عشوائية، لكن البيانات في Alpine JS لا تتضمن بيانات تقدم.

---

### 3.4 المركز الإعلامي (news-media.html) - 895 سطر

#### القسم 1: Page Hero
- Breadcrumb + عنوان "المركز الإعلامي"

#### القسم 2: Featured Slider
- **Swiper** بإعدادات مختلفة عن الرئيسية:
  - `centeredSlides: true`
  - `slidesPerView: 1.15` (مع breakpoints)
  - `loop: true`, `autoplay: { delay: 4000 }`
  - `spaceBetween: 24`
- 4 شرائح أخبار مميزة بخلفيات placeholder

#### القسم 3: تبويبات المحتوى
- 4 تبويبات (HTML ثابت، بدون فلترة ديناميكية):
  - أخبار | صور | فيديو | تقارير
- **ملاحظة:** التبويبات ديكورية فقط، لا تفلتر المحتوى

#### القسم 4: شبكة الأخبار
- 6 بطاقات أخبار بتخطيط `grid sm:grid-cols-2 lg:grid-cols-3`
- كل بطاقة: صورة placeholder + شارة تصنيف + تاريخ + عنوان + وصف مختصر

#### القسم 5: تحميل المزيد
- زر "تحميل المزيد" (بدون وظيفة)

#### أنماط مخصصة:
- أنماط Swiper مخصصة في `<style>` داخل الصفحة (inline styles)

---

### 3.5 تواصل معنا (contact.html) - 572 سطر

#### القسم 1: Page Hero
- Breadcrumb + عنوان + وصف

#### القسم 2: معلومات التواصل
- تخطيط عمودين: معلومات + نموذج

**بطاقات المعلومات (4 بطاقات):**

| العنوان | الأيقونة | المحتوى |
|---------|----------|---------|
| الهاتف | `fa-phone` | +966 XX XXX XXXX |
| البريد | `fa-envelope` | info@alkhair.org.sa |
| العنوان | `fa-location-dot` | الرياض، حي الملقا |
| ساعات العمل | `fa-clock` | الأحد - الخميس، 8ص - 4م |

**وسائل التواصل (4 أيقونات):**
- تويتر/X (`fa-x-twitter`)
- إنستقرام (`fa-instagram`)
- سناب شات (`fa-snapchat`)
- يوتيوب (`fa-youtube`)

#### القسم 3: نموذج التواصل
- 5 حقول: الاسم، البريد، الجوال، الموضوع (dropdown)، الرسالة
- **خيارات الموضوع:** استفسار عام، اقتراح، شكوى، تطوع، تبرع، أخرى
- زر إرسال (بدون وظيفة `action`)

#### القسم 4: الخريطة
- Placeholder فقط (لا يوجد Google Maps أو خريطة فعلية)

---

### 3.6 سلة التبرعات (cart.html) - 528 سطر

#### المكوّن: `x-data="cartPage"` (معرّف في main.js)

#### القسم 1: Page Hero
- Breadcrumb + عنوان "سلة التبرعات"
- أيقونة السلة في الهيدر مميزة بلون accent

#### القسم 2: محتوى السلة
- **الحالة الفارغة** (`x-show="isEmpty"`):
  - أيقونة Lordicon كبيرة
  - نص "سلة التبرعات فارغة"
  - زر "تصفّح المتجر" → store-cases.html
- **الحالة ممتلئة:**
  - قائمة العناصر (`x-for`) مع: اسم البرنامج + أيقونة + المبلغ + زر حذف
  - **الملخص الجانبي** (sticky):
    - عدد العناصر
    - المبلغ الإجمالي
    - زر "إتمام التبرع" → `alert('جاري التحويل لبوابة الدفع...')`
    - زر "إفراغ السلة"

---

## 4. صفحات المتجر (6 صفحات)

### 4.1 الحالات الإنسانية (store-cases.html) - 510 سطر

#### المكوّن: `x-data="storeCases"` (معرّف في main.js)

#### القسم 1: Page Hero
- Breadcrumb: الرئيسية > متجر الجمعية > الحالات الإنسانية
- عنوان + وصف

#### القسم 2: فلتر الحالات
- **تبويبات (5):**

| التبويب | القيمة |
|---------|--------|
| جميع الحالات | all |
| طبية | medical |
| تعليمية | education |
| سكنية | housing |
| إغاثية | relief |

- تبديل ديناميكي عبر Alpine `setTab()`

#### القسم 3: شبكة الحالات
- 6 حالات معرّفة في main.js:

| الحالة | التصنيف | الهدف | المحصّل | الصورة |
|--------|---------|-------|---------|--------|
| علاج طفل بالقلب | medical | 80,000 | 52,000 | Unsplash |
| منحة دراسية جامعية | education | 45,000 | 31,000 | Unsplash |
| ترميم منزل | housing | 120,000 | 78,000 | Unsplash |
| إغاثة فيضانات | relief | 200,000 | 145,000 | Unsplash |
| عملية جراحية لمسنّة | medical | 65,000 | 20,000 | Unsplash |
| تجهيز فصل دراسي | education | 35,000 | 28,000 | Unsplash |

- كل بطاقة تتضمن:
  - صورة مع أزرار مشاركة ♡ / مفضلة (Web Share API)
  - شارة تصنيف
  - عنوان + وصف
  - شريط تقدم مع نسبة مئوية
  - المبلغ المحصّل / الهدف
  - حقل إدخال مبلغ مخصص + زر "تبرع" (يضيف للسلة)

#### القسم 4: إحصائيات
- شبكة 4 أعمدة:

| الرقم | الوصف |
|-------|-------|
| 156 | حالة إنسانية |
| 2.45M | ريال تبرعات |
| 89 | حالة مكتملة |
| 3,200 | متبرع |

---

### 4.2 الكفالات (store-sponsorships.html) - 520 سطر

#### القسم 1: Page Hero
- Breadcrumb + عنوان "الكفالات"

#### القسم 2: بطاقات الكفالات (3 أنواع)

| النوع | المبلغ/شهر | الأيقونة | ملاحظات |
|-------|-----------|----------|---------|
| كفالة يتيم | 300 ر.س | `fa-heart` | - |
| كفالة طالب علم | 500 ر.س | `fa-graduation-cap` | - |
| كفالة أسرة | 1,000 ر.س | `fa-house-chimney` | - |

- كل بطاقة: أيقونة + عنوان + سعر + وصف + زر "اكفل الآن"
- الزر يستدعي `$store.cart.add()` مباشرة

#### القسم 3: كيف تعمل الكفالة (4 خطوات)

| الخطوة | الوصف |
|--------|-------|
| 1 | اختر نوع الكفالة |
| 2 | حدد المبلغ والمدة |
| 3 | أكمل عملية الدفع |
| 4 | تابع تقارير المستفيد |

#### القسم 4: إحصائيات

| الرقم | الوصف |
|-------|-------|
| 1,250 | يتيم مكفول |
| 680 | كافل ومحسن |
| 95 | طالب علم |
| 45 | أسرة مكفولة |

---

### 4.3 حاسبة الزكاة (store-zakat.html) - 536 سطر

#### المكوّن: `x-data="zakatCalculator"` (معرّف في main.js)

#### القسم 1: Page Hero
- Breadcrumb + عنوان "حاسبة الزكاة"

#### القسم 2: الحاسبة
- **7 حقول إدخال** (كل حقل بأيقونة وعنوان):

| الحقل | الأيقونة | الوصف |
|-------|----------|-------|
| النقد والحسابات البنكية | `fa-money-bill-wave` | cash |
| الذهب (قيمة بالريال) | `fa-ring` | gold |
| الفضة (قيمة بالريال) | `fa-coins` | silver |
| الأسهم والصناديق | `fa-chart-line` | stocks |
| عروض التجارة | `fa-store` | trade |
| الديون لك على الغير | `fa-hand-holding-dollar` | debtsOwed |
| الديون عليك للغير | `fa-file-invoice-dollar` | debtsYouOwe |

- **النتيجة:**
  - إجمالي الثروة (`totalWealth`) = مجموع الأصول - الديون عليك
  - مؤشر النصاب: هل الثروة ≥ 3,500 ر.س (nisab)
  - مبلغ الزكاة = `totalWealth × 2.5%` (إذا فوق النصاب)
  - زر "أخرج زكاتك" → يضيف للسلة عبر `$store.cart.add()`

#### القسم 3: بطاقات معلومات (3 بطاقات)

| العنوان | الأيقونة |
|---------|----------|
| شروط وجوب الزكاة | `fa-list-check` |
| مصارف الزكاة | `fa-users` |
| فضل الزكاة | `fa-star` |

- **تنسيق حقول الإدخال:** CSS class `zakat-input-group` مع خلفية `primary-deeper` وحدود بيضاء شفافة

---

### 4.4 الأضاحي والعقيقة (store-sacrifices.html) - 548 سطر

#### القسم 1: Page Hero
- Breadcrumb + عنوان

#### القسم 2: بطاقات الأضاحي (3 بطاقات `price-card`)

| النوع | السعر | ملاحظات |
|-------|-------|---------|
| خروف | 800 ر.س | - |
| بقرة (سُبع) | 550 ر.س | `featured` - شارة "الأكثر طلباً" |
| بقرة كاملة | 3,500 ر.س | - |

- الـ `featured` card يحتوي شارة CSS `::before` بنص "الأكثر طلباً" بزاوية -45°

#### القسم 3: بطاقات العقيقة (2 بطاقتان)

| النوع | السعر |
|-------|-------|
| عقيقة ذكر | 1,600 ر.س |
| عقيقة أنثى | 800 ر.س |

#### القسم 4: دول التوزيع (6 دول)

| الدولة | الأيقونة |
|--------|----------|
| اليمن | - |
| السودان | - |
| الصومال | - |
| فلسطين | - |
| سوريا | - |
| بنغلاديش | - |

- جميع الأزرار تستدعي `$store.cart.add()` مباشرة

---

### 4.5 التبرعات العينية (store-inkind.html) - 562 سطر

#### القسم 1: Page Hero
- Breadcrumb + عنوان

#### القسم 2: أنواع التبرعات (6 بطاقات)

| النوع | الأيقونة | الحالة |
|-------|----------|--------|
| ملابس | `fa-shirt` | متاح |
| أثاث | `fa-couch` | متاح |
| أجهزة إلكترونية | `fa-laptop` | متاح |
| مواد غذائية | `fa-utensils` | متاح |
| كتب ومستلزمات | `fa-book` | متاح |
| أجهزة طبية | `fa-stethoscope` | **مكتمل** |

- كل بطاقة: أيقونة + عنوان + وصف + زر "تبرع الآن"
- البطاقة المكتملة لها شارة "مكتمل" وزر معطّل

#### القسم 3: خطوات التبرع العيني (3 خطوات)

| الخطوة | الوصف |
|--------|-------|
| تواصل | تواصل معنا عبر النموذج أو الهاتف |
| فحص | فريقنا يزور ويفحص التبرع |
| استلام وتوزيع | نستلم ونوزع على المستحقين |

#### القسم 4: نقاط الاستلام (2 نقطتان)

| النقطة | العنوان |
|--------|---------|
| الرياض | حي الملقا، شارع الملك فهد |
| جدة | حي الروضة، شارع فلسطين |

---

### 4.6 الأوقاف والصدقات (store-endowments.html) - 583 سطر

#### القسم 1: Page Hero
- Breadcrumb + عنوان

#### القسم 2: مشاريع الأوقاف (4 مشاريع مع شرائط تقدم)

| المشروع | التقدم | الهدف | المحصّل |
|---------|--------|-------|---------|
| وقف المساجد | 45% | 5,000,000 | 2,250,000 |
| وقف التعليم | 56% | 3,000,000 | 1,680,000 |
| وقف الصحة | 77.5% | 2,000,000 | 1,550,000 |
| وقف المياه | 58% | 4,000,000 | 2,320,000 |

#### القسم 3: أسهم الخير (4 بطاقات)

| النوع | السعر/سهم |
|-------|-----------|
| سقيا ماء | 100 ر.س |
| بناء مسجد | 500 ر.س |
| كفالة يتيم | 1,000 ر.س |
| مشروع تعليمي | 5,000 ر.س |

- جميع الأزرار تستدعي `$store.cart.add()`

---

## 5. صفحات الحوكمة (5 صفحات)

### 5.1 مجلس الإدارة (governance-board.html) - 585 سطر

#### القسم 1: Page Hero
- Breadcrumb: الرئيسية > الحوكمة > مجلس الإدارة

#### القسم 2: أعضاء المجلس (6 أعضاء)

| الاسم | المنصب | الأيقونة |
|-------|--------|----------|
| د. عبدالله بن محمد | رئيس مجلس الإدارة | Lordicon placeholder |
| أ. فهد بن سعد | نائب الرئيس | Lordicon placeholder |
| د. نورة بنت خالد | أمين عام المجلس | Lordicon placeholder |
| أ. سلطان بن عبدالعزيز | عضو المجلس | Lordicon placeholder |
| د. ريم بنت صالح | عضو المجلس | Lordicon placeholder |
| أ. يوسف بن أحمد | عضو المجلس | Lordicon placeholder |

- بطاقات بنمط: صورة placeholder (Lordicon avatar) + اسم + منصب + وصف موجز
- لا توجد صور حقيقية (كلها أيقونات Lordicon)

#### القسم 3: معلومات المجلس
- عدد الاجتماعات السنوية
- تشكيل اللجان

> ⚠️ **خلل:** dropdown المتجر في هذه الصفحة يستخدم `lord-icon` لعنصر "الحالات الإنسانية" بدلاً من `fa-icon` المستخدم في باقي الصفحات

---

### 5.2 اللوائح والسياسات (governance-policies.html) - 626 سطر

#### القسم 1: Page Hero
- Breadcrumb + عنوان

#### القسم 2: اللوائح (6 وثائق)

| الوثيقة | الأيقونة | رابط التحميل |
|---------|----------|-------------|
| النظام الأساسي | `fa-gavel` | `#` (placeholder) |
| لائحة الحوكمة | `fa-shield-halved` | `#` |
| سياسة الخصوصية | `fa-lock` | `#` |
| لائحة الموارد البشرية | `fa-users-gear` | `#` |
| سياسة إدارة المخاطر | `fa-triangle-exclamation` | `#` |
| سياسة تعارض المصالح | `fa-scale-balanced` | `#` |

- كل بطاقة: أيقونة + عنوان + وصف + زر "عرض الملف" (PDF)
- جميع الروابط `href="#"` (placeholder)

---

### 5.3 التقارير المالية (governance-reports.html) - 610 سطر

#### القسم 1: Page Hero
- Breadcrumb + عنوان

#### القسم 2: التقارير (6 تقارير)

| التقرير | الفترة | الأيقونة | لون |
|---------|--------|----------|-----|
| التقرير السنوي 2024 | سنوي | `fa-file-pdf` | red-500 |
| التقرير النصفي 2024 | نصف سنوي | `fa-file-pdf` | red-500 |
| التقرير السنوي 2023 | سنوي | `fa-file-pdf` | red-500 |
| التقرير النصفي 2023 | نصف سنوي | `fa-file-pdf` | red-500 |
| التقرير السنوي 2022 | سنوي | `fa-file-pdf` | red-500 |
| التقرير النصفي 2022 | نصف سنوي | `fa-file-pdf` | red-500 |

- جميع روابط التحميل `href="#"` (placeholder)

---

### 5.4 الشفافية والإفصاح (governance-transparency.html) - 665 سطر

#### القسم 1: Page Hero
- Breadcrumb + عنوان

#### القسم 2: مبادئ الشفافية (6 مبادئ)

| المبدأ | الأيقونة |
|--------|----------|
| الإفصاح المالي | `fa-chart-pie` |
| المساءلة | `fa-clipboard-check` |
| حق الاطلاع | `fa-eye` |
| النزاهة | `fa-shield-halved` |
| الاستقلالية | `fa-building-columns` |
| التحسين المستمر | `fa-arrows-rotate` |

#### القسم 3: وثائق الإفصاح (4 وثائق)

| الوثيقة | رابط |
|---------|------|
| شهادة التسجيل | `#` |
| التراخيص | `#` |
| تقرير المراجع الخارجي | `#` |
| بيان الأثر الاجتماعي | `#` |

---

### 5.5 الهيكل التنظيمي (governance-structure.html) - 697 سطر

#### القسم 1: Page Hero
- Breadcrumb + عنوان

#### القسم 2: الهيكل التنظيمي (Org Chart)
هيكل تنظيمي مرئي باستخدام CSS (`.org-chart`):

```
مجلس الإدارة (level-top)
       │
المدير التنفيذي (level-mid)
       │
  ┌────┼────┬────┐
  │    │    │    │
المالية  البرامج  الموارد  التسويق
(dept-finance) (dept-programs) (dept-hr) (dept-marketing)
```

- كل عقدة لها لون فريد:
  - المالية: ذهبي (`gold`)
  - البرامج: تيل (`accent`)
  - الموارد البشرية: أزرق (`primary`)
  - التسويق والتواصل: أحمر (`#f87171`)

#### القسم 3: تفاصيل الأقسام
- 4 بطاقات بقوائم نقطية لمهام كل قسم

#### CSS مخصص للهيكل التنظيمي:
- `.org-chart-node` مع مستويات: `level-top`, `level-mid`, `level-dept`
- خطوط ربط عمودية `.org-chart-vline` مع نقاط مضيئة
- خطوط ربط أفقية `.org-chart-branches::before`
- **Responsive:** ينتقل لعمود واحد على الموبايل (`max-width: 768px`)

---

## 6. تحليل CSS (style.css) - 1,561 سطر

### 6.1 المتغيرات المخصصة (CSS Custom Properties)

```css
:root {
  --primary: #0a66c2;
  --primary-dark: #004182;
  --primary-deeper: #0c1b2e;
  --accent: #00a9a3;
  --accent-light: #e6f7f6;
  --accent-dark: #008a85;
  --bg-light: #fafbfc;
  --bg-subtle: #f5f7fa;
  --bg-navy: #0f2440;
  --text-primary: #1a1d29;
  --text-secondary: #5f6c7b;
  --text-on-dark: #e8ecf1;
  --border: #e4e9f0;
  --gold: #c9a84c;
  --gold-light: #f5ecd7;
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.1);
  --shadow-lg: 0 8px 30px rgba(0,0,0,0.12);
  --radius: 0.75rem;
  --radius-lg: 1rem;
  --transition: all 0.3s ease;
}
```

**المجموع:** 16 لون + 3 ظلال + 2 نصف قطر + 1 انتقال = **22 متغيراً**

### 6.2 الخط المخصص (@font-face)

```css
@font-face {
  font-family: 'IPMX';
  src: url('../fonts/IBMPlexSansArabic-Regular.ttf') format('truetype');
}
```

- خط IBM Plex Sans Arabic
- وزن واحد فقط (Regular) - لا يوجد Bold أو Light

### 6.3 الحركات (Animations) - 6 keyframes

| الاسم | الوصف | المدة | الاستخدام |
|-------|-------|-------|-----------|
| `fadeIn` | تلاشي + ارتفاع 8px | 0.5s | تحميل الصفحة (body) |
| `pulse-donate` | نبض خارجي (box-shadow) | 2.5s ∞ | زر التبرع العائم |
| `heartbeat` | نبض قلب (scale) | 1.8s ∞ | أيقونة القلب في زر التبرع |
| `iconBounce` | ارتداد عمودي | 0.6s | hover على `.icon-box-animated` |
| `iconShimmer` | لمعان متحرك | 0.8s | hover على `.icon-box-animated` |
| `fadeSlideIn` | تلاشي + انزلاق أفقي 8px | 0.25s | خطوات المودال |

### 6.4 الأنماط الإسلامية (Islamic Patterns) - 3 أنماط SVG

| الكلاس | النمط | الشفافية | الاستخدام |
|--------|-------|----------|-----------|
| `.pattern-geometric` | ماسات هندسية متداخلة | 4% | أقسام داكنة |
| `.pattern-arabesque` | نجوم عربية ثمانية | 5% | أقسام accent |
| `.pattern-dots` | نقاط بسيطة | 3% | أقسام فاتحة |

- جميعها تستخدم `::before` pseudo-element مع inline SVG data URI
- `pointer-events: none` و `z-index: 0` لعدم التداخل مع المحتوى

### 6.5 المكوّنات الرئيسية

#### أزرار (4 أنواع):
| الكلاس | الخلفية | Hover |
|--------|---------|-------|
| `.btn-primary` | `--primary` | translateY(-2px) + shadow |
| `.btn-accent` | `--accent` | translateY(-2px) + shadow |
| `.btn-outline` | شفاف + حدود primary | ملء اللون |
| `.btn-white` | أبيض | bg-subtle + shadow |

#### بطاقات:
- `.card-hover`: translateY(-6px) + shadow-lg عند hover
- `.case-card`: translateY(-4px) + shadow accent عند hover

#### التبويبات:
- `.tab-btn`: حدود + hover → لون primary | `.active` → ملء primary

#### شارات التصنيف (3 ألوان):
- `.badge-blue`: خلفية primary شفافة
- `.badge-teal`: خلفية accent فاتحة
- `.badge-gold`: خلفية ذهبية فاتحة

#### شريط التقدم:
- `.progress-bar`: ارتفاع 6px، خلفية border
- `.progress-bar-fill`: تدرج `accent → primary`، transition width 1s

#### نموذج الإدخال:
- `.form-input`: حدود 1.5px، focus → border-primary + box-shadow

### 6.6 Responsive Breakpoints

| النقطة | الاستخدامات |
|--------|-------------|
| 640px (`max-width`) | hero-section (70vh)، stat-number (2rem)، section-heading مركز، floating-donate-btn أصغر، modal أصغر |
| 768px (`max-width`) | org-chart عمودي |

- لا يوجد breakpoint لـ 1024px أو 1280px في CSS المخصص (يعتمد على Tailwind)

### 6.7 Custom Scrollbar (WebKit)
```css
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: var(--bg-subtle); }
::-webkit-scrollbar-thumb { background: var(--text-secondary); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: var(--primary); }
```

### 6.8 Selection Color
```css
::selection { background: var(--accent); color: white; }
```

---

## 7. تحليل JavaScript (main.js) - 372 سطر

### 7.1 Alpine.js Store: Cart

```javascript
Alpine.store('cart', {
  items: JSON.parse(localStorage.getItem('donationCart') || '[]'),
  get count() { return this.items.length; },
  get total() { return this.items.reduce((sum, item) => sum + item.amount, 0); },
  add(item) { /* id: Date.now(), program, icon, amount */ },
  remove(id) { /* filter */ },
  clear() { /* empty array */ },
  save() { localStorage.setItem('donationCart', JSON.stringify(this.items)); }
});
```

- تخزين في `localStorage` باسم `donationCart`
- كل عنصر: `{ id, program, icon, amount }`
- ID يستخدم `Date.now()` (timestamp)

### 7.2 Alpine.js Components (7 مكوّنات)

| المكوّن | الصفحة | الأسطر | الوظيفة |
|---------|--------|--------|---------|
| `searchModal` | جميعها | 46-71 | فتح/إغلاق + focus + submit |
| `navigation` | جميعها | 74-88 | mobile toggle + scroll detection |
| `counter` | (غير مستخدم) | 91-123 | عداد متحرك بـ IntersectionObserver |
| `quickDonateModal` | جميعها | 126-220 | 3 خطوات + 7 برامج + 6 مبالغ + 3 طرق دفع |
| `cartPage` | cart.html | 223-248 | عرض/حذف/إفراغ/checkout |
| `storeCases` | store-cases.html | 251-287 | 6 حالات + فلتر + مفضلة + مشاركة |
| `zakatCalculator` | store-zakat.html | 290-318 | 7 حقول + nisab 3500 + 2.5% |
| `programsFilter` | programs.html | 321-340 | 8 برامج + فلتر بالتصنيف |

### 7.3 وظائف Vanilla JS

**Scroll to Top (سطر 344-359):**
- يستمع لـ DOMContentLoaded
- يراقب scroll > 400px
- يضيف/يزيل class `visible`
- smooth scroll إلى الأعلى

**AOS Init (سطر 362-371):**
- دالة `initAOS()` تُستدعى من HTML
- duration: 700, offset: 80, once: true, easing: ease-out-cubic
- **ملاحظة:** AOS غير مُحمّل في أي صفحة حالياً - الدالة معرّفة لكنها غير مستخدمة

### 7.4 ملاحظات تقنية على JS:

1. **مكوّن `counter` غير مستخدم** - معرّف في main.js لكن لا توجد صفحة تستدعيه
2. **مكوّن `navigation`** - يتتبع scroll لكن لا يوجد تغيير مرئي على الهيدر (لا يوجد ربط بـ `.nav-sticky.scrolled` في HTML)
3. **البحث وهمي** - يعرض alert فقط
4. **الدفع وهمي** - يعرض alert فقط
5. **الشراء الحقيقي الوحيد** هو إضافة عناصر للسلة في localStorage

---

## 8. الأخطاء والملاحظات التقنية

### 8.1 أخطاء وظيفية

| # | الوصف | الملف | الخطورة |
|---|-------|-------|---------|
| 1 | رابط `donate.html` غير موجود (مستخدم في CTA + footer) | index, about, جميع governance | ⛔ عالية |
| 2 | زر القائمة المحمولة بدون وظيفة | جميع الصفحات | ⛔ عالية |
| 3 | البحث يعرض alert فقط | جميع الصفحات | ⚠️ متوسطة |
| 4 | عملية الدفع تعرض alert فقط | cart.html, quickDonateModal | ⚠️ متوسطة |
| 5 | تبويبات news-media غير وظيفية | news-media.html | ⚠️ متوسطة |
| 6 | زر "تحميل المزيد" بدون وظيفة | news-media.html | ⚠️ متوسطة |
| 7 | نموذج التواصل بدون action | contact.html | ⚠️ متوسطة |
| 8 | النشرة البريدية بدون وظيفة | جميع الصفحات (footer) | ⚠️ متوسطة |
| 9 | جميع روابط PDF placeholder (#) | governance | ⚠️ متوسطة |
| 10 | جميع روابط السوشيال placeholder (#) | جميع الصفحات | ⚠️ متوسطة |

### 8.2 عدم اتساق (Inconsistencies)

| # | الوصف | التفصيل |
|---|-------|---------|
| 1 | Tailwind config مختلف بين الصفحات | about.html تفتقد بعض الألوان (bg-light, bg-subtle, text-primary, text-secondary, border-color) |
| 2 | footer governance مختلف | يشير إلى donate.html بينما باقي الصفحات تشير إلى contact.html |
| 3 | أيقونة store-cases في governance-board | تستخدم lord-icon بدلاً من fa-icon |
| 4 | أرقام الإحصائيات ثابتة في index.html | بينما مكوّن counter الديناميكي متاح في main.js لكنه غير مستخدم |
| 5 | تنسيق HTML غير متسق | بعض الصفحات مُنسّقة (index.html) وبعضها مضغوطة (about.html) |

### 8.3 ملاحظات معمارية

| # | الملاحظة |
|---|---------|
| 1 | **لا يوجد templating** - الهيدر والفوتر والمودالات مكررة في 17 صفحة (~250 سطر × 17 = ~4,250 سطر مكرر) |
| 2 | **لا يوجد build system** - Tailwind CDN بدون purge/minification |
| 3 | **لا يوجد تحسين صور** - صور Unsplash مباشرة (وبعضها placeholder icons) |
| 4 | **لا يوجد SEO** - meta descriptions و Open Graph غير موجودة |
| 5 | **لا يوجد accessibility** - لا يوجد aria-labels أو roles أو skip-nav |
| 6 | **لا يوجد favicon** |
| 7 | **لا يوجد 404 page** |
| 8 | **لا يوجد sitemap.xml أو robots.txt** |
| 9 | **لا يوجد service worker أو PWA** |
| 10 | **AOS مُعرّف لكنه غير مُحمّل** - دالة `initAOS()` بدون مكتبة AOS |
| 11 | **Material Symbols مُحمّلة لكنها غير مستخدمة** في أي صفحة |
| 12 | **خط واحد فقط** - IPMX Regular بدون أوزان إضافية (يعتمد Tailwind على font-weight) |

---

## 9. ملخص CDN والاعتماديات الخارجية

| المكتبة | CDN | مُحمّلة في |
|---------|-----|-----------|
| Tailwind CSS + plugins | cdn.tailwindcss.com | جميع الصفحات |
| Alpine.js 3.x | cdn.jsdelivr.net | جميع الصفحات (defer) |
| Font Awesome 6.5.1 | cdnjs.cloudflare.com | جميع الصفحات |
| Lordicon | cdn.lordicon.com | جميع الصفحات |
| Swiper 11 | cdn.jsdelivr.net | index.html, news-media.html |
| Google Fonts (Material Symbols) | fonts.googleapis.com | جميع الصفحات ⚠️ (غير مستخدمة) |
| AOS | - | غير مُحمّلة ⚠️ (مُعرّفة فقط) |

---

## 10. ملخص الإحصائيات

| المقياس | القيمة |
|---------|--------|
| إجمالي الصفحات | 17 |
| إجمالي الأسطر (HTML) | 10,540 |
| أسطر CSS مخصصة | 1,561 |
| أسطر JS مخصصة | 372 |
| إجمالي أسطر المشروع | 12,473 |
| عدد متغيرات CSS | 22 |
| عدد keyframe animations | 6 |
| عدد Alpine components | 8 (7 مستخدمة + counter غير مستخدم) |
| عدد Alpine stores | 1 (cart) |
| عدد أنماط إسلامية SVG | 3 |
| عدد CDN خارجية | 6 (5 مستخدمة + 1 غير مستخدمة) |
| عدد الأيقونات Lordicon المستخدمة | ~25+ |
| عدد الأيقونات Font Awesome | ~60+ |
| عدد الروابط المعطلة | 1 (donate.html) |
| عدد الوظائف غير المكتملة | 10 |
