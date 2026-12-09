# موقع NEXUS

ملفات الموقع الثابتة، بما فيها الصفحة الرئيسية وNEXUS Life.

## بناء ملفات الإنتاج

يتطلب البناء Node.js 18 أو أحدث. بعد تثبيته، شغّل في PowerShell من هذا المجلد:

```powershell
npm install
npm run build
```

ينشئ الأمر ملف `tailwind.min.css` محليًا، وتستخدمه صفحتا HTML بدل تحميل Tailwind من CDN.
