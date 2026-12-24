# دليل هيكل الملفات وعملية البناء — لمنع تكرار الخطأ

## الغرض من هذا الملف

هذا الملف يوضح العلاقات بين ملفات المشروع وكيفية تدفق التعديلات من الكود المصدري (`src/`) إلى الملفات التي يحملها المتصفح على اللوكل هوست أو الاستضافة (هوستنجر)، ताकي لا يتكرر خطأ عرض صورة التوقيع القديمة (`Signature-4.png`) بدلاً من الجديدة (`Signature.png`).

---

## 1. مسار تدفق الملفات (Build Flow)

```mermaid
flowchart TD
    A[src/components/Footer.tsx] -->|تعديل المسار| B[npm run build]
    B --> C[dist/]
    C --> D[نسخ dist/assets → assets/]
    C --> E[نسخ dist/index.html → index.html]
    D --> F[index.html يشاور على /assets/index-ZgF4VLk8.js]
    E --> F
    F --> G[المتصفح يحمل الأصول المبنية]
    G --> H[الأصول تحتوي على src="/images/Signature.png"]
    H --> I[صورة التوقيع تظهر بشكل صحيح]
```

---

## 2. العلاقات بين الملفات

| الملف | ما يشاور إليه | الوصف |
|-------|--------------|-------|
| `index.html` (في الجذر) | `/assets/index-ZgF4VLk8.js` | نقطة الدخول للمتصفح، تحمل الحزمة المبنية |
| `/assets/index-ZgF4VLk8.js` | `/images/Signature.png` | الحزمة المبنية تحتوي على مرجع صورة التوقيع المحدثة |
| `/images/Signature.png` | (ملف الصورة نفسه) | صورة التوقيع الجديدة في مجلد `public/images/` و `images/` |

---

## 3. لماذا حدث الخطأ من قبل

1. ملف `index.html` في الجذر كان يشاور إلى أصل قديم: `/assets/index-D4tKY0X_.js`
2. هذا الأصل القديم كان يحتوي على `src="/images/Signature-4.png"`
3. حتى بعد تعديل `src/components/Footer.tsx` ليشاور إلى `Signature.png`، لم يتم إعادة بناء المشروع ونسخ الأصول الجديدة إلى الجذر
4. لذلك استمر المتصفح في تحميل الحزمة القديمة التي تشير إلى الملف غير الموجود `Signature-4.png`

---

## 4. الخطوات الصحيحة بعد أي تعديل على `src/`

عندما تقوم بأي تعديل على ملفات الكود في مجلد `src/` (مثل `Footer.tsx`، `App.tsx`، إلخ)، يجب تنفيذ هذه الخطاة بالتسلسل:

```powershell
# الخطوة 1: سحب أحدث التغييرات من جيت هاب (إذا كنت تعمل مع فريق)
git pull origin main

# الخطوة 2: إعادة بناء المشروع
npm run build

# الخطوة 3: حذف الأصول القديمة في الجذر
Remove-Item -Recurse -Force assets

# الخطوة 4: نسخ الأصول الجديدة من dist/ إلى الجذر
xcopy /E /I /Y dist\assets assets

# الخطوة 5: نسخ index.html الجديد من dist/ إلى الجذر
Copy-Item dist\index.html index.html

# الخطوة 6: رفع التغييرات إلى جيت هاب
git add -A
git commit -m "توضيح التعديل الجديد"
git push origin main
```

---

## 5. كيف تتحقق من أن البناء الجديد سليم

بعد تشغيل `npm run build` ونسخ الملفات إلى الجذر، تأكد من الآتي:

1. افتح `index.html` في الجذر وتأكد من أنه يحتوي على:
   ```html
   <script type="module" crossorigin src="/assets/index-ZgF4VLk8.js"></script>
   ```
   (يجب أن يكون اسم الملف مطابقاً للملف الموجود في مجلد `assets/`)

2. افتح ملف `assets/index-ZgF4VLk8.js` وابحث عن نص `Signature.png` — يجب أن يظهر فيه:
   - `Signature.png` ✅ (الجديد)
   - `Signature-4.png` ❌ (القديم — إذا ظهر، لم يتم البناء بشكل صحيح)

3. افتح المتصفح على `localhost:5173` واعمل **Hard Refresh** (`Ctrl + F5`) وتحقق من ظهور صورة التوقيع الجديدة.

---

## 6. تحذير مهم

> بعد نسخ الملفات المبنية إلى الجذر (الخطوة 4 و 5 أعلاه)، يتم عزل الكود المصدري في `src/` عن الملفات التي يحملها المتصفح. أي تعديل جديد على `src/` لن يظهر إلا بعد إعادة تنفيذ خطوات البناء والنسخ والرفع مرة أخرى.

---

## 7. ملخص الملفات المعنية

```
المشروع/
├── index.html                 ← يشير إلى الأصل المبني في assets/
├── assets/                    ← الأصول المبنية (من dist/)
│   ├── index-ZgF4VLk8.js      ← الحزمة المبنية الرئيسية
│   ├── index-BXDaoo7p.css
│   ├── layout-fetched-Dy9xfzVN.js
│   ├── drag-measure-CV-1LuSm.js
│   └── measure-DFdJCYdW.js
├── images/                    ← صور المشروع
│   └── Signature.png          ← صورة التوقيع الجديدة
├── public/
│   └── images/
│       └── Signature.png     ← نسخة مكررة للنسخ الاحتياطي
├── src/
│   └── components/
│       └── Footer.tsx         ← الكود المصدري الذي يشاور إلى Signature.png
└── dist/                      ← مخرجات البناء المؤقتة (لا تُرفع عادة إلى جيت هاب)
```

---

**تاريخ الإنشاء:** 2025-12-25  
**المشروع:** dr-tharwat-dental  
**المستودع:** https://github.com/ahmedtharwat20202013/dr.git
