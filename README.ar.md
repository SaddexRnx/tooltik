<p align="center"><a href="README.md">English</a> · <b>العربية</b> · <a href="README.fr.md">Français</a></p>

<div align="center">

<img src="docs/logo.svg" width="112" height="112" alt="ToolTik logo">

# ToolTik

<p dir="rtl"><b>جهّز الفيديو لتيك توك داخل متصفحك. لا يُرفع أي شيء.</b></p>

<p><a href="https://tooltik.sdxrnx.xyz"><b>افتح ToolTik</b></a> &nbsp;|&nbsp; <a href="https://t.me/Saddex_x">تيليغرام</a> &nbsp;|&nbsp; <a href="https://sdxrnx.xyz">مشاريعي الأخرى</a></p>

</div>

<p align="center">
  <img src="docs/home.webp" width="100%" alt="صفحة ToolTik الرئيسية">
</p>

<div dir="rtl">

## بصراحة أولًا

لا يوجد ضمان. تيك توك يضغط كل فيديو بطريقته ويغيّر نظامه كثيرًا. يصلح ToolTik الملف الذي ترفعه، لكنه لا يوقف ضغط تيك توك، والنتيجة تختلف من فيديو إلى آخر.

## لماذا صنعته؟

لاحظت كم من التفاصيل يفقدها الفيديو بعد الرفع. لا أتحكم فيما يحدث بعد ذلك، لكنني أتحكم في الملف الذي أرفعه.

## كيف يعمل؟

1. **التحويل، عند الحاجة فقط.** إذا كان الفيديو بصيغة يرفضها تيك توك، يحوّله إلى H.264 على جهازك. وإذا كان سليمًا فلا يعيد ضغطه.
2. **التحضير.** ينظّف الملف ويحذف التاريخ والموقع والبيانات الزائدة، وتبقى الصورة والصوت كما هما.
3. **الفحص.** يفحص الملف الجديد بأربع طرق قبل أن يظهر زر التنزيل. إذا فشل فحص واحد فلا يوجد تنزيل.

## جيد أن تعرف

- يعمل جيدًا على Chrome وEdge، حتى 4 غيغابايت.
- تسع لغات، منها العربية.
- المشروع غير مرتبط بتيك توك.

## تشغيله على جهازك

```sh
git clone https://github.com/SaddexRnx/tooltik.git
cd tooltik
npm install
npm run dev
```

## الرخصة

MIT.

## تواصل معي

وجدت مشكلة أو عندك فكرة؟ راسلني على **[تيليغرام: ‎@Saddex_x](https://t.me/Saddex_x)**.

من تطوير [Saddek Renane](https://github.com/SaddexRnx)، مطوّر جزائري يعيش في الدوحة.

</div>
