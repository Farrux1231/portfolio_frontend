# Portfolio Frontend

Dark mode dasturchi portfoliosi: **React 19 + TypeScript + Vite + Tailwind CSS v4**. Ma'lumotlar [portfolio-backend](../portfolio-backend) REST API'sidan olinadi (profil, loyihalar, ko'nikmalar, tajriba, aloqa). Interfeys ikki tilda (UZ/EN).

## Tezkor boshlash

Talab: Node.js 20+.

```bash
npm install
cp .env.example .env   # VITE_API_URL ni to'ldiring
npm run dev            # http://localhost:5173
```

## Skriptlar

| Buyruq            | Vazifasi                                  |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Dev server (HMR)                          |
| `npm run build`   | Tip tekshiruvi va `dist/` ga production build |
| `npm run preview` | Build'ni lokal ko'rish                    |
| `npm run icons`   | Backend'dagi ko'nikmalar ikonkalarini SVG qilib `src/lib/skillIcons.generated.ts` ga yozadi (`build` oldidan avtomatik ishlaydi) |
| `npm test`        | Vitest testlari (yordamchi funksiyalar, API klient) |

## Muhit o'zgaruvchisi

| O'zgaruvchi    | Tavsif                                                         |
| -------------- | -------------------------------------------------------------- |
| `VITE_API_URL` | Backend manzili, oxirida `/` bo'lmasin (masalan `https://portfolio-backend-vmnq.onrender.com`) |

Vite o'zgaruvchilari **build vaqtida** kodga yoziladi. Qiymatni o'zgartirsangiz, qayta build/deploy qiling. Maxfiy kalitlarni `VITE_` bilan boshlamang: ular brauzerga chiqadi.

## Deploy

Statik sayt, server kerak emas. Loyiha havolalari `?project=slug` ko'rinishida, shuning uchun hostingda qo'shimcha yo'naltirish (rewrite) shart emas.

**Vercel:** repoga ulang. Framework Vite avtomatik aniqlanadi. Environment Variables ga `VITE_API_URL` ni qo'shing. Xavfsizlik sarlavhalari `vercel.json` da.

**Netlify:** repoga ulang. Build sozlamalari `netlify.toml` da. `VITE_API_URL` ni Site settings → Environment variables ga qo'shing.

**Boshqa hosting:** `npm run build`, so'ng `dist/` papkasini yuklang.

### Deploydan keyin

1. **CORS:** backend hozir `cors()` bilan hammaga ochiq. Cheklasangiz, sayt domenini ruxsat ro'yxatiga qo'shing.
2. **Havola kartasi (Open Graph):** `index.html` dagi `og:title`, `og:description`, `og:image` qo'lda yozilgan, chunki ijtimoiy tarmoq botlari JavaScript ishga tushirmaydi. Ism yoki rasm o'zgarsa, ularni yangilang. Yaxshisi 1200×630 JPG/PNG ni `public/og.jpg` ga qo'yib, `og:image` ni to'liq URL (`https://<domen>/og.jpg`) qiling va `og:url` qo'shing.
3. **Yuklanish tartibi:** avval faqat profil (birinchi ekran) olinadi, qolgan bo'limlar keyin parallel keladi va qaysi biri birinchi kelsa, o'sha chiqadi. Javoblar `localStorage` da saqlanadi (`cache:v1:*`): qayta kirganda sayt darrov chiqadi va fonda yangilanadi.
4. **Render sovuq start:** bepul tarifda backend uxlab qoladi, birinchi so'rov 30–60 soniya oladi. Shu vaqt davomida sayt yuklanish ekranini ko'rsatadi, ma'lumot kelgach u yumshoq yo'qoladi.

## Tuzilma

```
src/
  api/          client.ts (fetch + ApiError), types.ts
  components/   Header, Hero, Projects, ProjectModal, Experience, ContactSection, ...
  hooks/        useApi, useActiveSection
  lib/          i18n.tsx (UZ/EN), utils.ts
  __tests__/    vitest testlari
```

## Backend bilan bog'liqlik

| Bo'lim            | Endpoint                            |
| ----------------- | ----------------------------------- |
| Hero              | `GET /api/profile?lang=`            |
| Rezyume           | `GET /api/profile/resume`           |
| Loyihalar         | `GET /api/projects?lang=&limit=50`  |
| Tajriba           | `GET /api/experience?lang=`         |
| Ko'nikmalar       | `GET /api/skills`                   |
| Aloqa ma'lumotlari | `GET /api/contact`                 |
| Aloqa formasi     | `POST /api/contact_m`               |

Ko'nikma ikonkalari backend'dagi `icon` maydonidan (`react-icons` komponent nomi, masalan `FaReact`) olinadi. Brauzer `react-icons` paketlarini (har biri 1–5 MB) yuklamasligi uchun ikonkalar oldindan SVG qilib kodga yoziladi: `npm run icons` (`src/lib/skillIcons.generated.ts`, qo'lda tahrirlamang). **Backend'ga yangi ikonka qo'shsangiz, `npm run icons` ni ishga tushiring**, aks holda uning joyi bo'sh qoladi. Qo'llab-quvvatlanadigan paketlar: `scripts/generate-icons.mjs`.
