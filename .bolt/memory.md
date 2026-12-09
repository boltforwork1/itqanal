# Project memory

## Product intent & audience

- Multi-page bilingual corporate website for "Itqan Al Riyada" (إتقان الريادة), a premium plumbing contracting company in Dubai & Sharjah, UAE.
- Audience: UAE property owners/clients seeking high-end plumbing contracting; content in Arabic and English.
- Pages: Home, About, Services grid + 6 service detail pages (slug routes), Contact, Smart Assistant widget (global); catch-all route redirects to `/`. Feature-complete pending client assets.
- About page: dark navy header with breadcrumb, Story + Mission/Vision cards, dedicated "Numbers That Speak / إنجازاتنا بالأرقام" stats banner (full-width, not beside text), core values (Precision, Authority Compliance, Transparency, Rapid Response), Dubai & Sharjah coverage banner, CTA banner.
- Contact page: info cards (phone/WhatsApp, email, service areas, working hours) + quote form (name, phone, Emirate selector Dubai/Sharjah, service dropdown of all 6 services, details) → confirmation state + auto-redirect to pre-filled WhatsApp message, with reopen-chat and "New Request" reset.

## Brand personality & voice

- High-end, professional, trustworthy contractor positioning; authoritative tone citing DEWA/SEWA compliance and 12+ years experience.
- Bilingual: Arabic-first (`ar`, RTL default) with EN toggle; all copy (including FAQ, widget answers, form labels, breadcrumbs, stats banner) flips with the language switch.
- Custom/unmatched assistant questions get a professional fallback reply plus a direct WhatsApp support button (`bg-[#25D366] text-white`).

## Visual design & UX direction

- Palette: navy `#0E2440`, deep navy `#09182B` (dark sections), accent orange `#EA6625` (hover `#D45518`), light neutral `#F8FAFC`, WhatsApp green `#25D366` for chat CTAs.
- Typography: `Plus Jakarta Sans` (EN, `font-jakarta`), `Cairo` (AR, `font-cairo`) via Google Fonts.
- Architectural `.bg-grid-pattern` overlays on light and dark sections.
- Motion convention: framer-motion blur-reveal (`BlurReveal`) wrapping every section/card, once-only, `viewport={{ once: true, amount: 0.1 }}`, `duration: 0.6s`; no marquees anywhere.
- Hero slider: `h-screen min-h-[700px]`, 4 slides, dark navy gradient overlay, pill orange CTA per slide, 6s linear progress bar keyed with `key={currentSlide}` so it resets/refills on every transition including auto-advance (slide advance uses same state, not a separate key); dots + 6s progress bar; never pauses on hover; arrows `hidden md:flex`.
- Navbar: ALWAYS solid frosted white (`bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-100`) with navy text from page top — no transparent-over-hero variant on any page. Orange "Get a Quote" CTA; EN/AR switcher; transparent logo, no box.
- Stats banner pattern (Home + About): full-width deep navy `#09182B` section; centered orange eyebrow (`text-[#EA6625] font-bold tracking-widest uppercase text-sm`), centered bold white heading, borderless grid `grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center`; orange animated number `text-4xl md:text-5xl font-extrabold text-[#EA6625]` above white-slate label `text-slate-300 text-sm font-medium mt-2`. No boxed cards around stats.
- Arabic RTL: headings use `leading-[1.45]` (generous line-height) globally on h1/h2/h3 when Arabic is active, to prevent diacritics/dots (e.g. "في") overlapping the line below. Apply this on any new heading.
- Service cards (Home + Services overview): top image header `h-52 w-full overflow-hidden` with `group-hover:scale-105 transition-transform duration-500` zoom, icon badge overlaid on the image; Service Detail pages stay clean with no inline body images.
- Mobile drawer via `createPortal` to `document.body` as solid white overlay (`z-[9999]`) to escape blur stacking context — preserve this pattern for future overlays.
- Footer: deep navy, transparent logo (`h-14 md:h-16`), quick links + all 6 service links, contact info.
- CTA pattern: orange button never on orange background; dark navy banners pair with orange buttons for contrast.
- Animated counters support prefix/suffix and zero-padding ("02" emirates stat).
- RTL-aware arrows/icons and mirrored widget positioning (`right-6` LTR, `left-6` RTL).
- Smart Assistant: `fixed bottom-6 z-50` corner widget mounted in `App.tsx`; navy `#0E2440` header with New Chat + close; 9 FAQ chips; 800ms animated typing dots before each answer; related page link pill under every answer; replaces any floating WhatsApp button.

## Decisions, constraints & rationale

- Stack: Vite + React + TS + Tailwind, `react-router-dom`, `framer-motion`, `lucide-react`; no extra UI/icon packages (per `.bolt/prompt`).
- Service slugs (authoritative for links): `water-supply-networks`, `drainage-sewage-networks`, `sanitary-ware-installation`, `heaters-pumps-water-tanks`, `testing-commissioning-handover`, `maintenance-repair`. Services data module (`src/data/servicesData.ts`) now includes an `image` URL per service and is shared by Footer, Services pages, Home grid, Contact form, and Assistant.
- `LanguageContext` (`src/context/LanguageContext.tsx`) drives `dir`, `lang`, font class on `<html>` — use this to conditionally apply Arabic line-height classes. Site config in `src/data/siteConfig.ts` (placeholder phone `+971 50 000 0000` / wa.me `971500000000`, `info@itqanalriyada.ae`, "Dubai & Sharjah, UAE").
- Key stats baked into the stats banner: +37 projects, 12 years, 24 team members, 99% quality compliance, +35 clients/partners, 02 emirates.
- Hero and service card images: Pexels stock photos (user asked for Unsplash for services but accepted Pexels since links were verified to load); user may swap with real project photos later.
- Reusable components: `BlurReveal`, `AnimatedCounter` (IntersectionObserver + 1000ms fallback), `ScrollToTop`, `SmartAssistant`, shared stats banner component used by Home and About.
- SPA deployment configs in place: `vercel.json` rewrites, `public/_redirects` (Netlify), `public/.htaccess` (Apache/Hostinger) — all fallback to `index.html`.
- Shared page-header component removed (unused). Production build/type-check passes with zero errors; stale dev-server import errors during edits were ignorable; long type-checks may need background execution to avoid tool timeout.

## Open questions & assumptions

- Logo asset (`/logo.png`) still pending; renders as empty spot.
- All contact details placeholders (`+971 50 000 0000`, wa.me `971500000000`); real phone/email/location/working hours needed before launch.
- Service detail page content still placeholder; Home/About copy is initial draft — client may supply real descriptions/testimonials.
- Hero and service card photos are stock; confirm whether client will replace with real project imagery (services were requested as Unsplash — confirm if they want those swapped in).
- Default language `ar` — confirm production default vs. locale detection.
- Deployment host not confirmed (files ready for Vercel, Netlify, and Apache/Hostinger).