# Gaza Youth Talk & Smart Coach (Cloudflare Edition)
إعداد وتصميم المعلمة: **أ. عبير محمود تنيرة** | الصف السابع الأساسي - الفصل الثاني (CEFR A1-A2)

## طريقة النشر السريعة على Cloudflare:
1. ارفعي محتويات هذا المجلد إلى مستودع جديد على **GitHub**.
2. افتحي لوحة تحكم **Cloudflare** (`dash.cloudflare.com`) -> **Workers & Pages** -> **Create** -> **Import a repository**.
3. اختاري المستودع، واضبطي أمر البناء:
   - **Build command:** `npm run build`
   - **Deploy command / Output:** `npx wrangler deploy` (أو مجلد `dist`)
4. من **Settings -> Variables and Secrets** أضيفي المتغير:
   - الاسم: `GEMINI_API_KEY`
   - القيمة: مفتاح Gemini API الخاص بكِ.
5. الرمز الافتراضي لصندوق المعلمة عبير: `2026` (يمكن تغييره من `src/App.tsx`).
