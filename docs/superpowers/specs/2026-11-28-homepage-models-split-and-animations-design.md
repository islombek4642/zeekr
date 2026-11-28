# Zeekr Uzbekistan — Bosh Sahifani Ajratish, `/models` Katalogi va Kinetic Motion Dizayni

**Sana:** 2026-11-28  
**Holat:** Tasdiqlash kutilmoqda  
**Tanlangan yondashuv:** 1-yondashuv (Zero-Dependency Custom GPU Motion Engine + `/models` alohida katalog sahifasi + Bosh sahifada 4 ta flagman vitrinasi)

---

## 1. Maqsad va Muammo (Intent & Why)
Hozirda `src/app/(public)/page.tsx` bosh sahifasi ham brend taqdimoti, ham barcha 10 ta modeldan iborat to'liq katalog (`ModelShowcase.tsx`: kategoriya filtrlari, AWD/RWD filtri, 3 talik taqqoslash modali) vazifasini bittada bajarmoqda. Alohida `/models` sahifasi mavjud emas.

**Maqsad:**
1. **Bosh sahifa (`/`)** ni yengil, yuqori konversiyali, noodatiy va nafis **Nordic Architectural + Kinetic Motion** brend vitrinasiga aylantirish.
2. **Modellar sahifasi (`/models`)** ni alohida, to'liq 10 modelli katalog, filtrlar va yonma-yon taqqoslash maydoniga ajratish.

---

## 2. Cheklovlar va Qoidalar (Constraints & Non-Goals)
- **Zero new dependencies:** `framer-motion` kabi tashqi kutubxonalar qo'shilmaydi; barcha animatsiyalar React (`IntersectionObserver`, `requestAnimationFrame`, pointer tracking) va CSS/Tailwind v4 GPU xossalari (`transform`, `opacity`, `clip-path`) bilan quriladi.
- **Accessibility (`prefers-reduced-motion`):** Harakatni kamaytirish tizim sozlamasi yoqilgan foydalanuvchilar uchun barcha skroll/parallax/ticker animatsiyalari avtomatik o'chiriladi (`motion-reduce:*` va CSS `@media (prefers-reduced-motion: reduce)`).
- **Dynamic Data:** Barcha modellar, narxlar, kurs va kontaktlar `data-provider.ts` hamda `settings.ts` orqali dinamik olinadi (hardcode qilinmaydi).
- **Non-Goals:** Admin panel, `/inventory`, `/test-drive`, `/service`, `/contacts` va `/models/[slug]` ning asosiy biznes mantiqi o'zgartirilmaydi (faqat `/models/[slug]` dagi "Barcha modellar" qaytish havolasi `/models` ga yo'naltiriladi).

---

## 3. Arxitektura va Komponentlar Dizayni

### 3.1. Alohida `/models` Katalog Sahifasi
- **Yangi sahifa:** `src/app/(public)/models/page.tsx` (`export const dynamic = 'force-dynamic'`).
  - `getCarModels()` va `getSiteSettings()` orqali barcha faol modellarni (10 ta) va valyuta kursini oladi.
  - Sahifa sarlavhasi (Editorial header) + mavjud to'liq `ModelShowcase` (kategoriya filtrlari: *Barchasi, SUV & Krossover, Shooting Brake & GT, Sedan, MPV*; privod filtri: *AWD / RWD*; 3 talik interaktiv taqqoslash modali) ni ko'rsatadi.
- **Navigatsiya yangilanishlari:**
  - `src/components/layout/Header.tsx` (`/#models` → `/models`)
  - `src/components/layout/MobileMenu.tsx` (`/#models` → `/models`)
  - `src/components/home/HeroSection.tsx` (`#models` → `/models`)
  - `src/app/(public)/models/[slug]/page.tsx` (`/#models` → `/models`)

### 3.2. Custom GPU Motion Primitives (`src/components/ui/MotionPrimitives.tsx` & `src/app/globals.css`)
1. **`RevealOnScroll`**: `IntersectionObserver` (`threshold: 0.12`, `once: true`) asosida GPU `transform` + `opacity` + ixtiyoriy `clip-path` va `staggerDelay` bilan ochilish.
2. **`KineticCounter`**: `requestAnimationFrame` bilan raqamlarni (`2.84`, `870`, `800`) 0 dan maqsadli qiymatgacha silliq sanalib chiqish effekti.
3. **`SpotlightCard`**: Pointer koordinatalarini (`--mouse-x`, `--mouse-y`) CSS custom property sifatida kuzatuvchi karta — kursor ortidan radial metall/havorang nur va nozik 3D `perspective` og'ish (touch qurilmalarda va `reduced-motion` da o'chiriladi).
4. **CSS Keyframes (`globals.css`)**:
   - `zeekr-ticker`: Uzuksiz, hover'da to'xtaydigan texnik ko'rsatkichlar lentasi.
   - `zeekr-hero-reveal`: Matnlar uchun `clip-path` + `blur` dan tiniqlashuvchi kirish animatsiyasi.
   - `zeekr-border-beam`: Texnologiya kartalari cheti bo'ylab nozik yorug'lik oqimi.

### 3.3. Bosh Sahifa (`/`) Yangi Strukturasi (`src/app/(public)/page.tsx`)
1. **`HeroSection` (yangilangan):**
   - Video fon uchun skroll-parallax (`scrollY` asosida yengil `translateY` va `scale`, `requestAnimationFrame` throttle bilan).
   - Sarlavha va CTA lar uchun editorial clip-path reveal.
   - Pastki 3 ta spetsifikatsiya (`2.84 s`, `870 km`, `800V`) uchun `KineticCounter`.
   - *"Modellar katalogi"* tugmasi `/models` ga olib boradi.
2. **`KineticSpecTicker` (yangi, `src/components/home/KineticSpecTicker.tsx`):**
   - Hero va Flagmanlar o'rtasida minimalistik qora/slate tasmada Zeekr muhandislik rekordlari (*800V ARCHITECTURE • 2.84S 0–100 KM/H • 15 MIN CHARGING • CATL QILIN BATTERY • 8 YIL KAFOLAT*).
3. **`FlagshipShowcase` (yangi, `src/components/home/FlagshipShowcase.tsx`):**
   - Faqat **4 ta tanlangan flagman model**: `zeekr-9x`, `zeekr-001`, `zeekr-7x`, `zeekr-007` (agar DB/JSON da ularning birortasi topilmasa, birinchi 4 ta faol model fallback sifatida olinadi).
   - Filtrlar va taqqoslash modalisiz — toza 2x2 yirik editorial `SpotlightCard` panjarasi, stagger reveal, kursor nuri, rasm zoom va yonma-yon telemetriya ko'rsatkichlari.
   - Blok ostida katta, aniq CTA tugma: **"Barcha {models.length} ta modelni ko'rish →"** (`/models` ga).
4. **`InStockCarousel`:** `RevealOnScroll` bilan silliq kirish.
5. **`TechnologySection`:** Qora fonda `SpotlightCard` + nozik `border-beam` hover effekti va stagger reveal.
6. **`ShowroomSection` & `QuickBookingSection`:** `RevealOnScroll` bilan uyg'unlashtiriladi.

---

## 4. Test va Verifikatsiya Rejasi
- `tests/components/home.test.ts` va `tests/components/layout.test.ts`:
  - Flagman modellar tanlash helperi (`selectFlagshipModels`) aniq 4 ta flagman (`zeekr-9x`, `zeekr-001`, `zeekr-7x`, `zeekr-007`) va fallback holatlarini tekshiradi.
  - `Header` va `HeroSection` havolalari `/models` ga ishora qilishi tekshiriladi.
- To'liq `npm test`, `npx tsc --noEmit` va `npm run build` muvaffaqiyatli o'tishi shart.

