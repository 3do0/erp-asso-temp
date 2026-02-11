# دليل استخدام AI Chatbot

## نظرة عامة

تم إضافة مساعد ذكي عائم (AI Chatbot) لجميع صفحات موقع الجمعية الخيرية (40 صفحة). المساعد متاح 24/7 ويوفر ردوداً تلقائية للأسئلة الشائعة.

---

## الملفات المحدثة

### 1. `/assets/css/style.css`
تمت إضافة animations للـ chatbot في نهاية الملف:
```css
@keyframes chatbotPulse { ... }
@keyframes fadeIn { ... }
.animate-fadeIn { ... }
```

### 2. `/assets/js/main.js`
تمت إضافة Alpine.js component للـ chatbot:
```javascript
Alpine.data('chatbot', () => ({ ... }))
```

### 3. جميع صفحات HTML (40 صفحة)
تم إضافة كود HTML قبل `</body>` tag في كل صفحة.

---

## المزايا

### 1. الزر العائم
- موقع ثابت: أسفل يسار الشاشة
- أنيميشن نبضي (pulse) مستمر
- أيقونة Lordicon متحركة
- يختفي تلقائياً عند فتح نافذة الدردشة

### 2. نافذة الدردشة
- تصميم داكن متناسق مع الموقع
- رأس ملون بـ gradient (accent → primary)
- حالة الاتصال (متصل الآن)
- زر إغلاق واضح

### 3. المحادثة
- رسالة ترحيب تلقائية
- 4 أزرار سريعة للأسئلة الشائعة:
  - 💳 كيف أتبرع؟
  - 🤝 أريد التطوع
  - 📋 البرامج المتاحة
  - 📞 تواصل معنا

### 4. مؤشر الكتابة
- نقاط متحركة عند انتظار الرد
- Delay عشوائي (1-2 ثانية) لمحاكاة الكتابة البشرية

### 5. الردود التلقائية
```javascript
// التبرعات
if (question.includes('تبرع'))
  → "يمكنك التبرع بسهولة من خلال..."

// التطوع
if (question.includes('تطوع'))
  → "رائع! يمكنك التسجيل كمتطوع..."

// البرامج
if (question.includes('برامج'))
  → "لدينا العديد من البرامج..."

// التواصل
if (question.includes('تواصل'))
  → "يمكنك التواصل معنا عبر..."

// افتراضي
else
  → "شكراً لتواصلك! يمكنني مساعدتك..."
```

---

## التخصيص

### إضافة ردود جديدة
افتح `/assets/js/main.js` وعدّل دالة `getBotResponse()`:

```javascript
getBotResponse(question) {
  // أضف شرط جديد
  if (question.includes('كلمة_البحث')) {
    return 'الرد المناسب هنا';
  }
  // ... بقية الشروط
}
```

### تغيير الأزرار السريعة
في أي صفحة HTML، ابحث عن:
```html
<button @click="sendQuickMessage('كيف أتبرع؟')">
  💳 كيف أتبرع؟
</button>
```
غيّر النص والأيقونة حسب الحاجة.

### تغيير الموقع
في `/assets/css/style.css` أو في HTML مباشرة:
```html
<!-- من اليسار إلى اليمين -->
class="fixed bottom-6 left-6 ..."
↓
class="fixed bottom-6 right-6 ..."
```

### تغيير الألوان
الـ Chatbot يستخدم متغيرات CSS الموجودة:
- `--accent` → #00a9a3
- `--primary` → #0a66c2
- `--bg-navy` → #0f2440

لا حاجة لتغيير شيء إلا إذا أردت ألوان مخصصة.

---

## الأيقونات المستخدمة

### Lordicon (متحركة)
```html
<lord-icon
  src="https://cdn.lordicon.com/zpxybbhl.json"
  trigger="loop"
  colors="primary:#ffffff"
  style="width:32px;height:32px">
</lord-icon>
```

### Font Awesome
- `fa-times` → زر الإغلاق
- `fa-robot` → أيقونة البوت
- `fa-user` → أيقونة المستخدم
- `fa-paper-plane` → زر الإرسال

---

## التوافق

### Desktop
- عرض النافذة: 384px (w-96)
- ارتفاع: max 600px
- موقع: bottom-6 left-6

### Mobile
- عرض النافذة: calc(100vw - 3rem)
- تناسب تلقائي مع الشاشات الصغيرة
- نفس الموقع على جميع الأجهزة

---

## الـ Z-Index

```
Chatbot Button: z-50
Chat Window: z-50
Donate Modal: z-9999
Search Modal: z-9999
```

الـ Chatbot لن يتعارض مع الـ Modals الأخرى.

---

## الـ Alpine.js State

```javascript
{
  isOpen: false,        // حالة النافذة
  isTyping: false,      // مؤشر الكتابة
  userMessage: '',      // رسالة المستخدم الحالية
  messages: []          // سجل المحادثة
}
```

### Methods
- `toggleChat()` → فتح/إغلاق النافذة
- `sendMessage()` → إرسال رسالة
- `sendQuickMessage(msg)` → إرسال رسالة من الأزرار السريعة
- `getBotResponse(question)` → الحصول على رد تلقائي

---

## استكشاف الأخطاء

### الـ Chatbot لا يظهر
1. تأكد من تحميل Alpine.js:
   ```html
   <script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>
   ```

2. تأكد من تحميل `main.js` قبل Alpine:
   ```html
   <script src="assets/js/main.js"></script>
   <script defer src="...alpinejs..."></script>
   ```

### الأيقونات لا تظهر
1. تأكد من تحميل Lordicon:
   ```html
   <script src="https://cdn.lordicon.com/lordicon.js"></script>
   ```

2. تأكد من تحميل Font Awesome:
   ```html
   <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
   ```

### الـ Animations لا تعمل
تأكد من إضافة الـ CSS في `/assets/css/style.css`:
```css
@keyframes chatbotPulse { ... }
@keyframes fadeIn { ... }
.animate-fadeIn { ... }
```

---

## ملاحظات مهمة

1. **الردود التلقائية محدودة** → يمكن توسيعها في `getBotResponse()`
2. **لا يوجد حفظ للمحادثات** → تُمسح عند إغلاق النافذة
3. **لا يوجد اتصال بـ Backend** → جميع الردود من Frontend
4. **يمكن ربطه بـ API** → عدّل `sendMessage()` لإرسال طلب للسيرفر

---

## التطوير المستقبلي

### أفكار للتحسين:
1. ربط بـ AI API حقيقي (OpenAI, Google AI, etc.)
2. حفظ سجل المحادثات في localStorage
3. إضافة ردود أكثر ذكاءً
4. دعم الملفات والصور
5. إشعارات صوتية
6. دعم اللغات المتعددة
7. تحليلات للأسئلة الشائعة

---

## الدعم

للمساعدة أو الاستفسارات:
- البريد: dev@alkhair.org.sa
- الوثائق: `/CHATBOT-GUIDE.md`

---

**تم التطوير بواسطة:** Claude Sonnet 4.5
**التاريخ:** 2026-02-09
**الإصدار:** 1.0.0
