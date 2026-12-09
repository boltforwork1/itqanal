# Project memory

## Product intent & audience

- Multi-page bilingual corporate website for "Itqan Al Riyada" (إتقان الريادة), a premium plumbing contracting company in Dubai & Sharjah, UAE.
- Audience: UAE property owners/clients seeking high-end plumbing contracting; content in Arabic and English.
- Pages: Home, About, Services grid + 6 service detail pages (slug routes), Contact, Smart Assistant widget (global); catch-all route redirects to `/`.
- About page: dark navy header with breadcrumb, 3-paragraph company story, Mission/Vision/Quality Philosophy 3-card section, "Engineering Approach & Authority Compliance" section, full-width stats banner, core values, Dubai & Sharjah coverage banner, CTA banner.
- Contact page: info cards + quote form → confirmation state + auto-redirect to pre-filled WhatsApp message, with reopen-chat and "New Request" reset.

## Brand personality & voice

- High-end, professional, trustworthy contractor positioning; authoritative tone citing DEWA/SEWA compliance and 12+ years experience.
- Bilingual: Arabic-first (`ar`, RTL default) with EN toggle; all copy flips with the language switch.
- Unmatched assistant questions get a professional fallback reply plus a direct WhatsApp support button (`bg-[#25D366] text-white`).

## Visual design & UX direction

- Palette: navy `#0E2440`, deep navy `#09182B` (dark sections), accent orange `#EA6625` (hover `#D45518`), light neutral `#F8FAFC`, WhatsApp green `#25D366` for chat CTAs.
- Typography: `Plus Jakarta Sans` (EN), `Cairo` (AR) via Google Fonts. Arabic headings use `leading-[1.45]` to prevent diacritic overlap — apply on all new headings.
- Architectural `.bg-grid-pattern` overlays; Footer uses a subtle light grid pattern on white.
- Motion: `BlurReveal` wraps every section/card (`once: true, amount: 0.1`, `0.6s`); no marquees.
- Counters: `AnimatedCounter` starts on viewport entry (IntersectionObserver `threshold: 0.15`, `rootMargin: "0px 0px -30px 0px"`); 3500ms rAF ease-out count-up is the standard.
- Hero slider: `h-screen min-h-[700px]`, 4 slides, dark navy gradient overlay, 6s linear progress bar keyed with `key={currentSlide}`; never pauses on hover; arrows `hidden md:flex`.
- Navbar: ALWAYS solid frosted white (`bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-100`) with navy text from page top on every page. Orange "Get a Quote" CTA; transparent logo.
- Stats banner pattern (Home + About): full-width deep navy `#09182B`; centered orange eyebrow + white heading; borderless `grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center`; orange animated numbers, no boxed cards.
- Footer: crisp white, subtle light grid; navy headings, slate body/links (`hover:text-[#EA6625]`), orange icons, transparent logo (`h-14 md:h-16`), quick links + all 6 service links + office address card.
- Services page: top 6-card overview grid (image header `h-52`, hover zoom, icon badge) followed by 6 full-width alternating editorial showcases in `BlurReveal`: `grid-cols-1 lg:grid-cols-12 gap-12 items-center`, text/image columns `lg:col-span-6`, odd = text left, even = image left (adapts in RTL). Text column: soft-orange icon badge + muted step number (`text-[#EA6625]/40 text-2xl font-extrabold`), "KEY CAPABILITIES / أبرز القدرات" micro-label with 4 orange-check items, orange pill CTA. Image column: `rounded-2xl shadow-xl aspect-[16/11]` photo with dark-navy floating brand tag at bottom corner.
- Service detail pages stay clean with no inline body images.
- Mobile drawer via `createPortal` to `document.body` as solid white overlay (`z-[9999]`) — preserve this overlay pattern.
- CTA pattern: orange button never on orange background; dark navy banners pair with orange buttons.
- RTL-aware arrows/icons and mirrored widget positioning (`right-6` LTR, `left-6` RTL).
- **Phone display rule**: always wrap displayed phone numbers in `<span dir="ltr">` so `+` and digits never reverse in Arabic mode.
- Smart Assistant: `fixed bottom-6 z-50` widget mounted in `App.tsx`; navy header, 9 FAQ chips, 800ms typing dots, related page link pill per answer; replaces any floating WhatsApp button.

## Decisions, constraints & rationale

- Stack: Vite + React + TS + Tailwind, `react-router-dom`, `framer-motion`, `lucide-react`; no extra UI/icon packages (per `.bolt/prompt`).
- Service slugs (authoritative): `water-supply-networks`, `drainage-sewage-networks`, `sanitary-ware-installation`, `heaters-pumps-water-tanks`, `testing-commissioning-handover`, `maintenance-repair`. `src/data/servicesData.ts` includes per-service `image` URLs and is shared by Footer, Services pages, Home grid, Contact form, Assistant.
- `LanguageContext` (`src/context/LanguageContext.tsx`) drives `dir`, `lang`, font class on `<html>`. Site config in `src/data/siteConfig.ts` — single source of truth for contact details across top bar, Footer, Contact, ServiceDetail sidebar, SmartAssistant.
- **Official contact details (final, replaced all placeholders)**: Phone/WhatsApp `+971 55 212 7082` (`tel:+971552127082`, `https://wa.me/971552127082` — used for form redirect, assistant button, all WhatsApp CTAs); email `info@itqanalriyadah.com` (user confirmed the extra "h" spelling); office address bilingual (EN: `Office 102-346, Al Mararr 2 - 102, Al Mararr, Dubai, UAE` / AR: `مكتب 102-346، المرر 2 - 102، المرر، دبي، الإمارات العربية المتحدة`), shown in Footer and Contact page. Old placeholders (`+971 50 000 0000`, `info@itqanalriyada.ae`) fully removed.
- Key stats: +37 projects, 12 years, 24 team members, 99% quality compliance, +35 clients/partners, 02 emirates.
- Hero/service images: Pexels stock (user originally asked Unsplash but accepted verified Pexels); may swap with real project photos later.
- Reusable components: `BlurReveal`, `AnimatedCounter`, `ScrollToTop`, `SmartAssistant`, shared stats banner.
- SPA deployment configs in place: `vercel.json`, `public/_redirects` (Netlify), `public/.htaccess` (Apache/Hostinger) — all fallback to `index.html`.
- Production build/type-check passes; stale dev-server import errors during edits were ignorable; long type-checks may need background execution to avoid tool timeout.

## Open questions & assumptions

- Logo asset (`/logo.png`) still pending; renders as empty spot.
- Working hours may still need real values; other contact info is now official.
- Service detail page content still placeholder; client may supply real descriptions/testimonials.
- Hero/service photos are stock; confirm whether client will replace with real imagery or request Unsplash swaps.
- Default language `ar` — confirm production default vs. locale detection.
- Deployment host not confirmed (files ready for Vercel, Netlify, and Apache/Hostinger).