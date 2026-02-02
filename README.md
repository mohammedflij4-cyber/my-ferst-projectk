# مبرمج الحاضر

مشروع Next.js بسيط بصفحة واحدة بتصميم أسود وذهبي.

## التشغيل

```bash
npm install
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000) في المتصفح.

## رفع المشروع إلى GitHub

1. أنشئ حساباً على [github.com](https://github.com) إن لم يكن لديك.
2. اضغط **+** ثم **New repository**.
3. اختر اسماً للمستودع (مثل `my-ferst-project`) واختر **Public** ثم **Create repository**.
4. افتح الطرفية (Terminal أو PowerShell) في مجلد المشروع ونفّذ:

```bash
git init
git add .
git commit -m "أول رفع للمشروع"
git branch -M main
git remote add origin https://github.com/اسم-المستخدم/اسم-المستودع.git
git push -u origin main
```

استبدل `اسم-المستخدم` و`اسم-المستودع` بقيمك من GitHub. إذا طلب منك GitHub تسجيل الدخول، استخدم **Personal Access Token** بدل كلمة المرور (من GitHub: Settings → Developer settings → Personal access tokens).

## الحصول على رابط خاص للموقع (نشره على الإنترنت)

لأن يصبح للموقع **رابط خاص** يمكن لأي شخص فتحه من أي مكان:

### الطريقة الأسهل: Vercel (مجاني)

1. أنشئ حساباً مجانياً على [vercel.com](https://vercel.com).
2. ارفع المشروع إلى **GitHub** (الخطوات أعلاه).
3. في Vercel اضغط **Add New Project** واختر المستودع من GitHub.
4. اضغط **Deploy** — سيعطيك Vercel رابطاً مثل:  
   `https://اسم-المشروع.vercel.app`

يمكنك لاحقاً ربط دومين خاص بك (مثل `mypage.com`) من إعدادات المشروع في Vercel.

### بدائل أخرى

- **Netlify:** شبيه بـ Vercel، يدعم Next.js ويمنح رابطاً مثل `اسم-المشروع.netlify.app`.
- **استضافة VPS أو سيرفر:** تشغيل `npm run build` ثم `npm run start` على السيرفر وربط الدومين به.

## إضافة صورتك

ضع صورتك في المجلد `public` باسم `avatar.jpg` أو `avatar.png` وسيتم عرضها تلقائياً في القسم الترحيبي. إن لم توجد الصورة، يظهر حرف "م" كبديل.

## البنية

- **شريط التنقل (Navbar):** ثابت في الأعلى مع روابط للرئيسية، عني، مهاراتي، تواصل.
- **القسم الترحيبي:** صورة + الاسم "مبرمج الحاضر" مع نص ترحيبي وأزرار.
- **التصميم:** Tailwind CSS بألوان أسود وذهبي وخط Cairo للعربية.
