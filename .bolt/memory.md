# Project memory

## Product intent & audience

- Multi-page bilingual corporate website for "Itqan Al Riyada" (إتقان الريادة), a premium contracting company in Dubai & Sharjah, UAE, covering **Electrical Contracting (7 services)** and **Plumbing Contracting (6 services)** — 13 total.
- Audience: UAE property owners/clients seeking high-end contracting; Arabic/English content.
- Pages: Home, About, Services grid + 13 service detail pages (slug routes), Contact, Smart Assistant widget (global); catch-all route redirects to `/`.
- Site-wide (Home brief/Why-Choose-Us/FAQ, About story, Footer description) now consistently positions the company as integrated Electrical & Plumbing (MEP) contractor with DEWA & SEWA approvals; About story includes growth-from-plumbing-into-electrical narrative.

## Brand personality & voice

- High-end, professional, trustworthy contractor positioning; authoritative tone citing DEWA/SEWA compliance and 12+ years experience.
- Bilingual: Arabic-first (`ar`, RTL default) with EN toggle; all copy flips with the language switch.
- Unmatched assistant questions get a professional fallback reply plus a direct WhatsApp support button (`bg-[#25D366] text-white`).

## Visual design & UX direction

- Palette: navy `#0E2440`, deep navy `#09182B` (dark sections), accent orange `#EA6625` (hover `#D45518`), light neutral `#F8FAFC`, WhatsApp green `#25D366` for chat CTAs.
- Typography: `Plus Jakarta Sans` (EN), `Cairo` (AR) via Google Fonts. Arabic headings use `leading-[1.45]` to prevent diacritic overlap — apply on all new headings.
- Architectural `.bg-grid-pattern` overlays; Footer uses a subtle light grid pattern on white.
- Motion: `BlurReveal` wraps every section/card (`once: true, amount: 0.1`, `0.6s`); no marquees.
- Counters: `AnimatedCounter` (IntersectionObserver `threshold: 0.15`, `rootMargin: "0px 0px -30px 0px"`); 3500ms rAF ease-out count-up is standard.
- Hero slider: `h-screen min-h-[700px]`, 4 slides alternating Electrical/Plumbing (DEWA approvals → water supply/drainage → lighting/DB/earthing → sanitary/pumps/handover), each linking to its service page; dark navy gradient overlay, 6s linear progress bar keyed with `key={currentSlide}`; never pauses on hover; arrows `hidden md:flex`.
- Navbar: ALWAYS solid frosted white (`bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-100`) with navy text from page top. Orange "Get a Quote" CTA; transparent logo.
- **Services mega menu** (desktop hover dropdown): `w-[640px] max-w-[90vw] bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden`; top summary bar (`bg-[#EA6625]/5`, orange badge "13", links to `/services`, bilingual title/subtitle); below, `grid-cols-2 divide-x rtl:divide-x-reverse divide-slate-100` with Electrical (7) and Plumbing (6) columns, orange icons per link.
- Stats banner pattern: full-width deep navy; centered orange eyebrow + white heading; borderless `grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center`; orange animated numbers, no boxed cards.
- Footer: crisp white, subtle light grid; navy headings, slate links (`hover:text-[#EA6625]`), orange icons, transparent logo (`h-14 md:h-16`), office address card; services shown as **two compact labeled columns (Electrical / Plumbing) + "View All 13 Services" link**.
- Services page: top overview grid (image header `h-52`, hover zoom, icon badge) + full-width alternating editorial showcases: `grid-cols-1 lg:grid-cols-12 gap-12 items-center`, text/image `lg:col-span-6`, odd = text left, even = image left (adapts in RTL). Text column: soft-orange icon badge + muted step number (`text-[#EA6625]/40 text-2xl font-extrabold`), capabilities micro-label with orange-check items, orange pill CTA. Image column: `rounded-2xl shadow-xl aspect-[16/11]` with dark-navy floating brand tag. Pill filter tabs (All 13 / Electrical 7 / Plumbing 6).
- **Home services grid uses the same pill category tabs pattern** (All/Electrical/Plumbing) filtering cards instantly — reuse this interactive tab pattern for future grouped listings.
- ServiceDetail: sticky sidebar nav grouped under "Electrical Contracting" / "Plumbing Contracting" mini-headings; detail pages stay clean with no inline body images.
- Mobile drawer via `createPortal` to `document.body` as solid white overlay (`z-[9999]`); services grouped into Electrical/Plumbing sections.
- CTA pattern: orange button never on orange background; dark navy banners pair with orange buttons.
- RTL-aware arrows/icons and mirrored widget positioning (`right-6` LTR, `left-6` RTL).
- **Phone display rule**: wrap displayed phone numbers in `<span dir="ltr">` so digits never reverse in Arabic mode.
- Smart Assistant: `fixed bottom-6 z-50` widget mounted in `App.tsx`; navy header, FAQ chips, typing dots, related page link pills; replaces any floating WhatsApp button. Its 8 FAQs evenly split coverage across both divisions (overview, first-fix/cabling, DB/lighting, DEWA approvals, water supply/drainage, sanitary/heaters/pumps, combined maintenance, coverage/quote) — every answer carries a clickable page link.
- Contact form: Service Type `<select>` uses `<optgroup>` to group the 7 Electrical and 6 Plumbing services.

## Decisions, constraints & rationale

- Stack: Vite + React + TS + Tailwind, `react-router-dom`, `framer-motion`, `lucide-react`; no extra UI/icon packages (per `.bolt/prompt`).
- **13 services with `category: 'plumbing' | 'electrical'` in `src/data/servicesData.ts`** (authoritative, includes per-service `image` + `galleryImages`; shared by Footer, Services pages, Home grid, Contact form, Assistant, ServiceDetail sidebar).
  - Plumbing (6): `water-supply-networks`, `drainage-sewage-networks`, `sanitary-ware-installation`, `heaters-pumps-water-tanks`, `testing-commissioning-handover`, `maintenance-repair`.
  - Electrical (7): `electrical-first-fix`, `cables-wiring-installation`, `lighting-systems-installation`, `distribution-boards-earthing`, `electrical-testing-commissioning`, `dewa-drawings-approvals-handover`, `electrical-maintenance-repair` — full bilingual content (overview, 5-6 scope bullets, 4-step workflow, 4-5 deliverables).
- Imagery: Unsplash stock (plumbing + electrical themes). Note: `Link` in Home must import from `react-router-dom`, not React.
- `LanguageContext` (`src/context/LanguageContext.tsx`) drives `dir`, `lang`, font class on `<html>`. Site config in `src/data/siteConfig.ts` — single source of truth for contact details.
- **Official contact details (final)**: Phone/WhatsApp `+971 55 212 7082` (`tel:+971552127082`, `https://wa.me/971552127082`); email `info@itqanalriyadah.com`; office address bilingual (EN: `Office 102-346, Al Mararr 2 - 102, Al Mararr, Dubai, UAE` / AR: `مكتب 102-346، المرر 2 - 102، المرر، دبي، الإمارات العربية المتحدة`).
- Key stats: +37 projects, 12 years, 24 team members, 99% quality compliance, +35 clients/partners, 02 emirates.
- Reusable components: `BlurReveal`, `AnimatedCounter`, `ScrollToTop`, `SmartAssistant`, shared stats banner.
- SPA deployment configs in place: `vercel.json`, `public/_redirects` (Netlify), `public/.htaccess` (Apache/Hostinger).
- Production build + type-check pass. Note: ServiceDetail relies on full services list for "next service" navigation — keep the full import when refactoring.

## Open questions & assumptions

- Logo asset (`/logo.png`) still pending; renders as empty spot.
- Working hours may still need real values.
- Service detail content and photos are stock/placeholder; client may supply real descriptions/testimonials/imagery.
- Default language `ar` — confirm production default vs. locale detection.
- Deployment host not confirmed (files ready for Vercel, Netlify, and Apache/Hostinger).