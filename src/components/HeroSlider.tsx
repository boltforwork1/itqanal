import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Droplets } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export interface HeroSlide {
  image: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  ctaEn: string;
  ctaAr: string;
  to: string;
}

interface HeroSliderProps {
  slides: HeroSlide[];
  interval?: number;
}

export default function HeroSlider({
  slides,
  interval = 6000,
}: HeroSliderProps) {
  const { isArabic } = useLanguage();
  const [index, setIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  const goTo = useCallback(
    (i: number) => setIndex((i + slides.length) % slides.length),
    [slides.length]
  );

  const next = useCallback(
    () => goTo(index + 1),
    [goTo, index]
  );

  const prev = useCallback(
    () => goTo(index - 1),
    [goTo, index]
  );

  // Auto-advance every `interval` ms. The timer is restarted on every
  // slide change; it is never paused on hover.
  useEffect(() => {
    timerRef.current = window.setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      interval
    );
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [index, interval, slides.length]);

  const slide = slides[index];

  return (
    <div className="relative h-screen min-h-[700px] overflow-hidden bg-navy-deep">
      {slides.map((s, i) => (
        <div
          key={s.image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={i !== index}
        >
          <img
            src={s.image}
            alt={isArabic ? s.titleAr : s.titleEn}
            className="h-full w-full object-cover"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-[#0B223F]/80 via-[#0B223F]/55 to-[#0B223F]/35" />

      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full pt-24 md:pt-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${index}-${isArabic}`}
              initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(12px)' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="max-w-3xl"
            >
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold">
                <Droplets className="w-4 h-4 text-orange" />
                {isArabic
                  ? 'إتقان الريادة | دبي والشارقة'
                  : 'Itqan Al Riyada | Dubai & Sharjah'}
              </span>
              <h1 className="mt-6 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight text-balance">
                {isArabic ? slide.titleAr : slide.titleEn}
              </h1>
              <p className="mt-5 text-base sm:text-lg md:text-2xl text-white/80 max-w-2xl leading-relaxed">
                {isArabic ? slide.subtitleAr : slide.subtitleEn}
              </p>
              <Link
                to={slide.to}
                className="mt-8 sm:mt-10 inline-block rounded-full bg-[#EA6625] hover:bg-[#D45518] text-white font-bold px-8 sm:px-10 py-3.5 sm:py-4 text-base sm:text-lg min-h-[44px] transition-colors"
              >
                {isArabic ? slide.ctaAr : slide.ctaEn}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <button
        onClick={prev}
        aria-label="Previous slide"
        className="hidden md:flex absolute start-6 top-1/2 -translate-y-1/2 z-10 items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-orange backdrop-blur-sm text-white transition-colors"
      >
        <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="hidden md:flex absolute end-6 top-1/2 -translate-y-1/2 z-10 items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-orange backdrop-blur-sm text-white transition-colors"
      >
        <ChevronRight className="w-6 h-6 rtl:rotate-180" />
      </button>

      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 flex items-center justify-center gap-3">
          {slides.map((s, i) => (
            <button
              key={s.image}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index
                  ? 'w-10 bg-orange'
                  : 'w-2.5 bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
        <div className="h-1 w-full bg-white/20">
          <motion.div
            key={index}
            className="h-full bg-orange"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: interval / 1000, ease: 'linear' }}
          />
        </div>
      </div>
    </div>
  );
}
