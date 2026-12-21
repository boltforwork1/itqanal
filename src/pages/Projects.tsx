import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  BadgeCheck,
  PhoneCall,
} from 'lucide-react';
import BlurReveal from '@/components/BlurReveal';
import { useLanguage } from '@/context/LanguageContext';
import { siteConfig } from '@/data/siteConfig';

type Category = 'villas' | 'plumbing' | 'electrical';

interface Project {
  src: string;
  category: Category;
  titleEn: string;
  titleAr: string;
}

const categoryLabels: Record<
  Category,
  { ar: string; en: string }
> = {
  villas: { ar: 'الفلل', en: 'Villas' },
  plumbing: { ar: 'السباكة', en: 'Plumbing' },
  electrical: { ar: 'الكهرباء', en: 'Electrical' },
};

const projects: Project[] = [
  { src: '/villa1.jpeg', category: 'villas', titleEn: 'Luxury Villa Project', titleAr: 'مشروع فيلا فاخرة' },
  { src: '/villa2.jpeg', category: 'villas', titleEn: 'Luxury Villa Project', titleAr: 'مشروع فيلا فاخرة' },
  { src: '/villa3.jpeg', category: 'villas', titleEn: 'Luxury Villa Project', titleAr: 'مشروع فيلا فاخرة' },
  { src: '/villa4.jpeg', category: 'villas', titleEn: 'Luxury Villa Project', titleAr: 'مشروع فيلا فاخرة' },
  { src: '/villa5.jpeg', category: 'villas', titleEn: 'Luxury Villa Project', titleAr: 'مشروع فيلا فاخرة' },
  { src: '/wat1.jpeg', category: 'plumbing', titleEn: 'Plumbing Works Project', titleAr: 'مشروع أعمال سباكة' },
  { src: '/wat2.jpeg', category: 'plumbing', titleEn: 'Plumbing Works Project', titleAr: 'مشروع أعمال سباكة' },
  { src: '/wat3.jpeg', category: 'plumbing', titleEn: 'Plumbing Works Project', titleAr: 'مشروع أعمال سباكة' },
  { src: '/wat4.jpeg', category: 'plumbing', titleEn: 'Plumbing Works Project', titleAr: 'مشروع أعمال سباكة' },
  { src: '/wat5.jpeg', category: 'plumbing', titleEn: 'Plumbing Works Project', titleAr: 'مشروع أعمال سباكة' },
  { src: '/wat6.jpeg', category: 'plumbing', titleEn: 'Plumbing Works Project', titleAr: 'مشروع أعمال سباكة' },
  { src: '/elec1.jpeg', category: 'electrical', titleEn: 'Electrical Works Project', titleAr: 'مشروع أعمال كهرباء' },
  { src: '/elec2.jpeg', category: 'electrical', titleEn: 'Electrical Works Project', titleAr: 'مشروع أعمال كهرباء' },
  { src: '/elec3.jpeg', category: 'electrical', titleEn: 'Electrical Works Project', titleAr: 'مشروع أعمال كهرباء' },
  { src: '/elec4.jpeg', category: 'electrical', titleEn: 'Electrical Works Project', titleAr: 'مشروع أعمال كهرباء' },
  { src: '/elec5.jpeg', category: 'electrical', titleEn: 'Electrical Works Project', titleAr: 'مشروع أعمال كهرباء' },
  { src: '/elec6.jpeg', category: 'electrical', titleEn: 'Electrical Works Project', titleAr: 'مشروع أعمال كهرباء' },
];

type Filter = Category | 'all';

const filters: { key: Filter; ar: string; en: string; count: number }[] = [
  { key: 'all', ar: 'الكل', en: 'All', count: projects.length },
  { key: 'villas', ar: 'الفلل', en: 'Villas', count: 5 },
  { key: 'plumbing', ar: 'السباكة', en: 'Plumbing', count: 6 },
  { key: 'electrical', ar: 'الكهرباء', en: 'Electrical', count: 6 },
];

export default function Projects() {
  const { isArabic } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<Filter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      activeFilter === 'all'
        ? projects
        : projects.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const nextImage = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i + 1) % filtered.length
    );
  }, [filtered.length]);

  const prevImage = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight')
        isArabic ? prevImage() : nextImage();
      if (e.key === 'ArrowLeft')
        isArabic ? nextImage() : prevImage();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, isArabic, nextImage, prevImage]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeFilter]);

  const current = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div>
      {/* Header with breadcrumb */}
      <section className="relative bg-gradient-to-b from-[#13345E] to-[#0E294B] pt-32 md:pt-44 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute -bottom-24 start-1/4 w-96 h-96 bg-[#EA6625]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal>
            <nav
              className="flex items-center gap-2 text-sm text-white/60"
              aria-label="Breadcrumb"
            >
              <Link to="/" className="hover:text-[#EA6625] transition-colors">
                {isArabic ? 'الرئيسية' : 'Home'}
              </Link>
              {isArabic ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
              <span className="text-[#EA6625] font-semibold">
                {isArabic ? 'مشاريعنا' : 'Projects'}
              </span>
            </nav>
            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold text-white text-balance leading-tight">
              {isArabic ? 'مشاريعنا المنفذة' : 'Our Executed Projects'}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
              {isArabic
                ? 'نظرة على أعمالنا المنجزة: فلل سكنية فاخرة وشبكات سباكة وكهرباء متكاملة نفذناها بإتقان في دبي والشارقة.'
                : 'A look at our completed work: luxury residential villas and integrated plumbing and electrical systems delivered with precision across Dubai and Sharjah.'}
            </p>
          </BlurReveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24 bg-[#0E294B] relative overflow-hidden">
        <div className="absolute top-20 end-1/4 w-96 h-96 bg-[#1E4E8C]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter tabs */}
          <BlurReveal>
            <div className="flex flex-wrap justify-center gap-3">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setActiveFilter(f.key)}
                  className={`rounded-full px-6 py-3 text-sm md:text-base font-bold transition-all duration-300 ${
                    activeFilter === f.key
                      ? 'bg-[#EA6625] text-white shadow-lg'
                      : 'bg-[#173B69]/80 text-slate-200 border border-white/15 hover:border-[#EA6625]/60'
                  }`}
                >
                  {isArabic ? f.ar : f.en}
                  <span className="ms-2 text-xs opacity-70">
                    {f.count}
                  </span>
                </button>
              ))}
            </div>
          </BlurReveal>

          {/* Grid */}
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => (
                <motion.div
                  key={project.src}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                  <div
                    onClick={() => openLightbox(index)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openLightbox(index);
                      }
                    }}
                    className="rounded-2xl overflow-hidden bg-[#173B69]/80 border border-white/15 group cursor-pointer shadow-xl hover:border-[#EA6625] transition-colors duration-300"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={project.src}
                        alt={isArabic ? project.titleAr : project.titleEn}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07172B]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="absolute top-4 start-4 bg-[#07172B]/80 backdrop-blur-sm border border-white/15 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                        {isArabic
                          ? categoryLabels[project.category].ar
                          : categoryLabels[project.category].en}
                      </span>
                      <span className="absolute bottom-4 end-4 w-11 h-11 rounded-full bg-[#EA6625] text-white flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                        <ZoomIn className="w-5 h-5" />
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-white group-hover:text-[#EA6625] transition-colors">
                        {isArabic ? project.titleAr : project.titleEn}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">
                        {isArabic ? 'دبي والشارقة' : 'Dubai & Sharjah, UAE'}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#173B69] to-[#1E4E8C]" />
        <div className="absolute inset-0 border-y border-white/15 pointer-events-none" />
        <div className="absolute -top-24 start-1/3 w-96 h-96 bg-[#EA6625]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BlurReveal>
            <BadgeCheck className="w-14 h-14 text-[#EA6625] mx-auto" />
            <h2 className="mt-6 text-3xl md:text-5xl font-extrabold text-white text-balance leading-[1.2]">
              {isArabic
                ? 'هل مشروعك القادم يستحق هذا الإتقان؟'
                : 'Does your next project deserve this level of craftsmanship?'}
            </h2>
            <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
              {isArabic
                ? 'لنفّذ لك مشروعاً بنفس مستوى الجودة المطابقة لاشتراطات ديوا وسِوة. اطلب عرض سعر اليوم.'
                : 'Let us deliver your project to the same DEWA & SEWA-compliant standard. Request a quote today.'}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="rounded-full bg-[#EA6625] hover:bg-[#F07538] text-white font-bold px-10 py-4 text-lg transition-colors"
              >
                {isArabic ? 'اطلب عرض سعر لمشروعك' : 'Request a Quote'}
              </Link>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 hover:border-[#EA6625] text-white font-bold px-10 py-4 text-lg transition-colors"
              >
                <PhoneCall className="w-5 h-5 text-[#EA6625]" />
                <span dir="ltr">{siteConfig.phone}</span>
              </a>
            </div>
          </BlurReveal>
        </div>
      </section>

      {/* Lightbox */}
      {createPortal(
        <AnimatePresence>
          {current && (
            <motion.div
              key="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-[9999] bg-[#07172B]/95 backdrop-blur-md flex items-center justify-center p-4"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
                aria-label={isArabic ? 'إغلاق' : 'Close'}
                className="absolute top-5 end-5 w-12 h-12 rounded-full bg-white/10 hover:bg-[#EA6625] border border-white/20 text-white flex items-center justify-center transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                aria-label={isArabic ? 'السابق' : 'Previous'}
                className="absolute start-3 md:start-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[#EA6625] border border-white/20 text-white flex items-center justify-center transition-colors z-10"
              >
                {isArabic ? (
                  <ChevronRight className="w-6 h-6" />
                ) : (
                  <ChevronLeft className="w-6 h-6" />
                )}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                aria-label={isArabic ? 'التالي' : 'Next'}
                className="absolute end-3 md:end-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[#EA6625] border border-white/20 text-white flex items-center justify-center transition-colors z-10"
              >
                {isArabic ? (
                  <ChevronLeft className="w-6 h-6" />
                ) : (
                  <ChevronRight className="w-6 h-6" />
                )}
              </button>

              <motion.figure
                key={current.src}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-5xl w-full"
              >
                <img
                  src={current.src}
                  alt={isArabic ? current.titleAr : current.titleEn}
                  className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
                />
                <figcaption className="mt-4 text-center text-white font-semibold">
                  {isArabic ? current.titleAr : current.titleEn}
                  <span className="block mt-1 text-sm text-slate-300 font-normal">
                    {lightboxIndex! + 1} / {filtered.length}
                  </span>
                </figcaption>
              </motion.figure>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
