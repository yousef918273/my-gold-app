# إعداد Supabase للحسابات (كل مستخدم له حسابه)

أهم نقطة: مشروع Supabase القديم (qgilfubcnavitfhqmidj.supabase.co) مش بيفتح من أي مكان، غالبًا اتمسح. لو كده لازم تعمل مشروع جديد.

1. supabase.com > New project (مجاني). بعد ما يجهز: Project Settings > API، وانسخ Project URL و publishable (anon) key.
2. افتح الملف auth-client.js وحط الرابط والمفتاح مكان القديمين (أول سطرين). ده المكان الوحيد.
3. SQL Editor > New query: الصق محتوى supabase-setup.sql واضغط Run. بيعمل جدولي profiles و portfolios وحماية كل مستخدم لبياناته.
4. Authentication > URL Configuration:
   - Site URL: https://seary-elnaharda.vercel.app (أو رابط موقعك)
   - Redirect URLs (أضف):
     https://seary-elnaharda.vercel.app/**
     soralnaharda://auth-callback
5. Authentication > Providers > Email: شغّله. "Confirm email": لو مقفول التسجيل يدخل علطول، ولو مفتوح لازم المستخدم يفتح رابط الإيميل أول مرة. (للإيميلات الكتير ركّب SMTP خاص بيك، الافتراضي محدود بعدد قليل في الساعة.)
6. دخول جوجل (اختياري): Providers > Google: شغّله وحط Client ID و Secret من Google Cloud Console. في Google Cloud ضيف Authorized redirect URI: https://<مشروعك>.supabase.co/auth/v1/callback
7. ارفع مجلد my-gold-app (بعد تعديل auth-client.js) على Vercel، عشان صفحة إعادة تعيين كلمة المرور وتأكيد الإيميل تشتغل. ولو استخدمت رابط تاني غير seary-elnaharda.vercel.app غيّره في auth-client.js (WEB_URL) وفي الخطوة 4.
8. أعد بناء الـ APK بعد تغيير المفاتيح (npx cap sync android ثم Build في Android Studio)، أو ابعتلي المفاتيح وأنا أبنيه.

المحفوظ على حساب كل مستخدم حاليًا: الاسم (profiles) والمحفظة (portfolios). التنبيهات وتاريخ الأسعار محفوظين على الجهاز نفسه (localStorage)، مش على الحساب.
