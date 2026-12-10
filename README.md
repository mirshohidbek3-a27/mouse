# MouseZone — professional mouse store

HTML5, CSS3 va Vanilla JavaScript asosidagi moslashuvchan internet-do‘kon. Vercel serverless API orqali Telegram buyurtma yuborish qo‘llab-quvvatlanadi.

## 1. Loyihani lokal ishga tushirish
1. Node.js LTS o‘rnating.
2. Terminalda loyiha papkasiga kiring.
3. `npm install -g vercel` buyrug‘ini bajaring.
4. `vercel dev` bilan ishga tushiring. Telegram API uchun `.env.local` faylida `BOT_TOKEN` va `CHAT_ID` kiriting.

> `index.html` ni oddiy ikki marta bosib ochish dizaynni ko‘rsatadi, ammo `/api/order` serverless endpointi oddiy `file://` rejimida ishlamaydi.

## 2. Telegram bot yaratish
1. Telegram'da **@BotFather** ni oching.
2. `/newbot` yuboring va bot nomi hamda username tanlang.
3. BotFather bergan tokenni maxfiy saqlang.
4. Yangi botga o‘zingiz `/start` yuboring.
5. Chat ID olish uchun bot bilan ishlashga mo‘ljallangan ishonchli Telegram usulidan foydalaning yoki botingizga kelgan update ichidagi `message.chat.id` qiymatini tekshiring. Tokenni hech kimga bermang.

## 3. Vercel Environment Variables
1. Loyihani GitHub repository'ga yuklang.
2. Vercel'da **Add New → Project** orqali repository'ni import qiling.
3. **Project → Settings → Environment Variables** bo‘limiga kiring.
4. `BOT_TOKEN` nomiga BotFather tokenini, `CHAT_ID` nomiga shaxsiy chat ID qiymatini kiriting.
5. Production, Preview va Development muhitlari uchun keraklisini belgilang.
6. Save qiling va loyihani qayta deploy qiling.

**MUHIM:** haqiqiy tokenni GitHub'ga, frontend JavaScript'ga yoki ommaviy faylga yozmang. `.env.example` faqat namuna. Mahalliy testda `.env.local` ishlating va uni Git'ga yuklamang.

## 4. GitHub'ga yuklash
```bash
git init
git add .
git commit -m "Create MouseZone store"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```
`USERNAME` va `REPOSITORY` o‘rniga o‘zingizning GitHub ma’lumotlaringizni yozing.

## 5. Vercel deploy
GitHub repository'ni Vercel'ga ulang. Framework preset sifatida **Other** tanlang. Build command talab qilinmaydi. Environment Variables'ni qo‘shib Deploy qiling. Har yangi commitdan keyin Vercel avtomatik deploy qiladi.

## 6. Test buyurtma
Saytni oching, mahsulotni savatchaga qo‘shing, buyurtma formasini to‘ldiring va tasdiqlang. Telegram'da xabar kelganini tekshiring. Xatolik bo‘lsa Vercel → Project → Logs bo‘limini tekshiring.

## Funksiyalar
- 38 ta yuborilgan rasm — 38 ta alohida mahsulot.
- Kategoriya, matn qidiruvi, narx chegarasi va saralash.
- Savatcha, miqdor boshqaruvi, LocalStorage.
- Sevimlilar va mahsulot tafsilotlari.
- Dark/Light mode.
- Til tanlash: o‘zbek lotin, o‘zbek kirill, rus, ingliz (hozirgi buildda asosiy navbar va qidiruv matnlari tarjima qilinadi; katalog va barcha bo‘limlar to‘liq lokalizatsiya qilinmagan).
- Responsive dizayn.
- Telegram buyurtma API (`api/order.js`).

## Muhim eslatmalar
- Mahsulot nomlari, narxlari va qisqa tavsiflari demo katalog uchun tayyorlangan. Narxlar haqiqiy sotuv narxi sifatida tasdiqlanmagan.
- Rasmdan aniq bilib bo‘lmaydigan DPI, tugmalar soni, RGB texnik tafsilotlari taxmin qilinmagan.
- Login oynasi demo rejimda. Haqiqiy ro‘yxatdan o‘tish/kirish uchun Firebase Auth, Supabase Auth yoki boshqa backend autentifikatsiya xizmatini ulash zarur. Demo login parolni saqlamaydi.
- Saytdagi Telegram aloqa havolasi umumiy `https://t.me/` ko‘rinishida; o‘zingizning username'ingiz bilan almashtiring.
- API Telegram xabar yuborishdan avval kerakli maydonlarni tekshiradi. Bot foydalanuvchiga xabar yuborishi uchun bot bilan avval `/start` orqali muloqot boshlangan bo‘lishi kerak.
