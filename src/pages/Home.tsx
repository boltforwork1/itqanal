import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ClipboardCheck,
  Factory,
  Handshake,
  HardHat,
  Hotel,
  Home as HomeIcon,
  PhoneCall,
  ShieldCheck,
  Timer,
  Gauge,
  BadgeCheck,
  Zap,
  Droplets,
  LayoutGrid,
} from 'lucide-react';
import BlurReveal from '@/components/BlurReveal';
import StatsBanner from '@/components/StatsBanner';
import FaqAccordion from '@/components/FaqAccordion';
import { useLanguage } from '@/context/LanguageContext';
import {
  servicesData,
  electricalServices,
  plumbingServices,
} from '@/data/servicesData';
import { siteConfig } from '@/data/siteConfig';

type CategoryFilter = 'all' | 'electrical' | 'plumbing';

const categoryTabs: { key: CategoryFilter; ar: string; en: string }[] = [
  { key: 'all', ar: 'الكل (13)', en: 'All (13)' },
  { key: 'electrical', ar: 'أعمال الكهرباء (7)', en: 'Electrical (7)' },
  { key: 'plumbing', ar: 'أعمال السباكة (6)', en: 'Plumbing (6)' },
];

const heroSlides = [
  {
    image: '/slide1.jpeg',
    titleAr: 'أعمال المقاولات الكهربائية واعتمادات ديوا',
    titleEn: 'Integrated Electrical Contracting & DEWA Approvals',
    subtitleAr: 'أعمال كهربائية متكاملة للفلل والأبراج والمشاريع التجارية — من التأسيس حتى مخططات ديوا واعتماداتها والتسليم النهائي.',
    subtitleEn: 'Complete electrical contracting for villas, towers, and commercial projects — from first-fix to DEWA drawings, approvals, and final handover.',
    href: '/services/dewa-drawings-approvals-handover',
  },
  {
    image: '/slide2.jpeg',
    titleAr: 'تأسيس وتمديد شبكات المياه والصرف الصحي',
    titleEn: 'Complete Water Supply & Drainage Networks',
    subtitleAr: 'تنفيذ وتمديد شبكات تغذية المياه الباردة والساخنة وشبكات الصرف الصحي الداخلية والخارجية بأعلى معايير الجودة.',
    subtitleEn: 'Execution and installation of hot and cold water supply networks alongside internal and external drainage systems to the highest engineering standards.',
    href: '/services/water-supply-networks',
  },
  {
    image: '/slide3.jpeg',
    titleAr: 'أنظمة الإضاءة ولوحات التوزيع والتأريض',
    titleEn: 'Lighting Systems, Distribution Boards & Earthing',
    subtitleAr: 'توريد وتركيب أنظمة الإضاءة الحديثة، لوحات التوزيع، القواطع، وأنظمة الحماية والتأريض الكهربائي وفق التصميم الهندسي.',
    subtitleEn: 'Supply and installation of modern lighting systems, distribution boards, circuit breakers, and electrical protection & earthing per engineering designs.',
    href: '/services/distribution-boards-earthing',
  },
  {
    image: '/slide4.jpeg',
    titleAr: 'الأطقم الصحية والمضخات والفحص والتسليم',
    titleEn: 'Sanitary Ware, Pumps & Authority Handover',
    subtitleAr: 'تركيب الأطقم الصحية والسخانات والمضخات وخزانات المياه مع اختبارات الضغط والتسليم المعتمد لهيئة الكهرباء والمياه.',
    subtitleEn: 'Precision installation of sanitary ware, heaters, booster pumps, and water tanks with full pressure testing and authority handover.',
    href: '/services/sanitary-ware-installation',
  },
] as const;

const strengths = [
  {
    icon: ShieldCheck,
    titleEn: 'Authority Compliance (DEWA/SEWA)',
    titleAr: 'المطابقة للجهات المختصة (ديوا/سِوة)',
    descEn: 'Electrical and plumbing systems designed, tested, and documented to pass DEWA and SEWA inspection first time.',
    descAr: 'أنظمة كهربائية وسباكة مصممة ومختبرة وموثقة لاجتياز فحص ديوا وسِوة من المحاولة الأولى.',
  },
  {
    icon: HardHat,
    titleEn: '12+ Years Field Expertise',
    titleAr: 'خبرة ميدانية تفوق 12 عاماً',
    descEn: 'A seasoned team that has delivered electrical and plumbing works for villas, towers, and industrial plants across the UAE.',
    descAr: 'فريق مخضرم نفذ أعمال الكهرباء والسباكة للفلل والأبراج والمنشآت الصناعية في جميع أنحاء الإمارات.',
  },
  {
    icon: Gauge,
    titleEn: 'Certified Materials & Documented Testing',
    titleAr: 'مواد معتمدة واختبارات موثقة',
    descEn: 'Certified materials, documented pressure tests, and electrical test certificates — no exceptions on any site.',
    descAr: 'مواد معتمدة واختبارات ضغط موثقة وشهادات اختبار كهربائية — بلا استثناءات في أي موقع.',
  },
  {
    icon: Timer,
    titleEn: 'On-Time Project Delivery',
    titleAr: 'تسليم المشاريع في موعدها',
    descEn: 'Detailed scheduling and disciplined crews keep every phase on programme across Dubai & Sharjah.',
    descAr: 'جدولة دقيقة وفرق منضبطة تُبقي كل مرحلة على المسار في دبي والشارقة.',
  },
];

const sectors = [
  {
    icon: HomeIcon,
    titleEn: 'Residential Villas & Compounds',
    titleAr: 'الفلل السكنية والمجمعات',
    descEn: 'Complete plumbing for private villas and residential compounds, from rough-in to fixtures.',
    descAr: 'سباكة كاملة للفلل الخاصة والمجمعات السكنية، من التمديدات حتى التجهيزات.',
  },
  {
    icon: Building2,
    titleEn: 'Commercial Buildings & Offices',
    titleAr: 'المباني التجارية والمكاتب',
    descEn: 'High-capacity water and drainage systems engineered for offices and commercial towers.',
    descAr: 'أنظمة مياه وصرف عالية الكفاءة مصممة للمكاتب والأبراج التجارية.',
  },
  {
    icon: Hotel,
    titleEn: 'Hospitality & Retail',
    titleAr: 'الضيافة والتجزئة',
    descEn: 'Reliable plumbing for hotels, restaurants, and retail spaces where uptime is critical.',
    descAr: 'سباكة موثوقة للفنادق والمطاعم والمتاجر حيث لا مجال للتوقف.',
  },
  {
    icon: Factory,
    titleEn: 'Industrial Facilities',
    titleAr: 'المنشآت الصناعية',
    descEn: 'Heavy-duty pipework, pumps, and tanks for factories and warehouses.',
    descAr: 'أنابيب ومضخات وخزانات عالية التحمل للمصانع والمستودعات.',
  },
];

const processSteps = [
  {
    num: '01',
    titleEn: 'Site Inspection & Blueprint Review',
    titleAr: 'المعاينة ومراجعة المخططات',
    descEn: 'We survey the site, review drawings, and map every water and drainage line before work begins.',
    descAr: 'نعاينة الموقع ومراجعة المخططات ورسم خريطة كل خطوط المياه والصرف قبل بدء العمل.',
  },
  {
    num: '02',
    titleEn: 'Material Supply & Rough-In',
    titleAr: 'التوريد والتمديدات الأساسية',
    descEn: 'Certified materials are supplied and concealed pipework is installed to approved layouts.',
    descAr: 'توريد مواد معتمدة وتركيب التمديدات المغطاة وفق المخططات المعتمدة.',
  },
  {
    num: '03',
    titleEn: 'Fixture Installation & Systems Integration',
    titleAr: 'تركيب الأطقم وربط الأنظمة',
    descEn: 'Sanitary ware, heaters, and pumps are installed and integrated with precision.',
    descAr: 'تركيب وربط الأطقم الصحية والسخانات والمضخات بدقة عالية.',
  },
  {
    num: '04',
    titleEn: 'Pressure Testing & Authority Handover',
    titleAr: 'اختبار الضغط والتسليم للجهات المختصة',
    descEn: 'Documented pressure tests, commissioning, and smooth DEWA/SEWA handover.',
    descAr: 'اختبارات ضغط موثقة وتشغيل كامل وتسليم سلس لديوا وسِوة.',
  },
];

export default function Home() {
  const { isArabic } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [category, setCategory] = useState<CategoryFilter>('all');

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(interval);
  }, []);

  const homeServices =
    category === 'all'
      ? servicesData
      : category === 'electrical'
        ? electricalServices
        : plumbingServices;

  const sectionTitle = (en: string, ar: string) => (
    <BlurReveal>
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-[#EA6625] font-bold uppercase tracking-widest text-sm">
          {isArabic ? 'إتقان الريادة' : 'Itqan Al Riyada'}
        </span>
        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white text-balance leading-[1.2]">
          {isArabic ? ar : en}
        </h2>
      </div>
    </BlurReveal>
  );

  return (
    <div className="overflow-x-hidden">
      {/* 1. Full-Screen Cinematic Hero Slider */}
      <section className="h-screen min-h-[700px] relative overflow-hidden pt-24 bg-[#0E294B]">
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={currentSlide}
            src={heroSlides[currentSlide].image}
            alt={isArabic ? heroSlides[currentSlide].titleAr : heroSlides[currentSlide].titleEn}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.8, ease: 'easeInOut' },
              scale: { duration: 6, ease: 'easeOut' },
            }}
            className="absolute inset-0 object-cover w-full h-full"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E294B]/85 via-[#0E294B]/60 to-[#0E294B]/35" />

        <div className="relative z-20 h-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`content-${currentSlide}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: 'easeInOut' }}
              className="max-w-4xl"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-sm text-white/95">
                <Building2 className="w-4 h-4 text-[#EA6625]" />
                {isArabic ? 'إتقان الريادة | دبي والشارقة' : 'Itqan Al Riyada | Dubai & Sharjah'}
              </span>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.35] text-balance">
                {isArabic ? heroSlides[currentSlide].titleAr : heroSlides[currentSlide].titleEn}
              </h1>
              <p className="text-base md:text-lg text-slate-200 max-w-2xl leading-relaxed mt-4 mb-6">
                {isArabic ? heroSlides[currentSlide].subtitleAr : heroSlides[currentSlide].subtitleEn}
              </p>
              <Link
                to={heroSlides[currentSlide].href}
                className="inline-flex items-center gap-2 rounded-full bg-[#EA6625] hover:bg-[#D45518] text-white px-8 py-3.5 font-bold transition-colors"
              >
                {isArabic ? 'اكتشف الخدمة' : 'Explore the Service'}
                {isArabic ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setCurrentSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length)}
          aria-label={isArabic ? 'الشريحة السابقة' : 'Previous slide'}
          className="hidden md:flex absolute start-6 lg:start-10 top-1/2 -translate-y-1/2 z-30 items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setCurrentSlide((currentSlide + 1) % heroSlides.length)}
          aria-label={isArabic ? 'الشريحة التالية' : 'Next slide'}
          className="hidden md:flex absolute end-6 lg:end-10 top-1/2 -translate-y-1/2 z-30 items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white transition-all"
        >
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="absolute bottom-10 inset-x-0 z-30 flex justify-center gap-3">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`${isArabic ? 'الانتقال إلى الشريحة' : 'Go to slide'} ${index + 1}`}
              aria-current={index === currentSlide ? 'true' : undefined}
              className={
                index === currentSlide
                  ? 'w-8 h-2 rounded-full bg-[#EA6625] transition-all duration-300'
                  : 'w-2 h-2 rounded-full bg-white/50 hover:bg-white/80 transition-all duration-300'
              }
            />
          ))}
        </div>
        <div className="absolute bottom-0 inset-x-0 z-30 h-1 bg-white/20">
          <motion.div
            key={currentSlide}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 6, ease: 'linear' }}
            className="h-full bg-[#EA6625]"
          />
        </div>
      </section>

      {/* 2. About Us Brief */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#13345E] to-[#0E294B] relative overflow-hidden">
        <div className="absolute top-0 start-1/4 w-96 h-96 bg-[#1E4E8C]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 end-10 w-80 h-80 bg-[#EA6625]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <BlurReveal className="w-full">
              <span className="text-[#EA6625] font-bold uppercase tracking-widest text-sm">
                {isArabic ? 'من نحن' : 'About Us'}
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white text-balance leading-[1.2]">
                {isArabic
                  ? 'شريكك الموثوق في أعمال الكهرباء والسباكة بدبي والشارقة'
                  : 'Your trusted electrical & plumbing contracting partner in Dubai & Sharjah'}
              </h2>
              <p className="mt-6 text-lg text-slate-200 leading-relaxed">
                {isArabic
                  ? 'إتقان الريادة شركة متخصصة في أعمال المقاولات الكهربائية ومقاولات السباكة، نقدم حلولاً متكاملة من التأسيس والتمديد حتى الفحص والاعتماد والتسليم للجهات المختصة، بمعايير جودة صارمة والتزام كامل بالمواعيد.'
                  : 'Itqan Al Riyada is a specialized electrical and plumbing contracting company delivering complete solutions from first fix and installation to testing, approvals, and authority handover, with rigorous quality standards and full schedule commitment.'}
              </p>
              <ul className="mt-8 space-y-4">
                {(isArabic
                  ? ['تنفيذ وفق اشتراطات ديوا وسِوة للكهرباء والسباكة', 'مواد معتمدة واختبارات موثقة في كل مرحلة', 'فريق فني بخبرة تفوق 12 عاماً']
                  : [
                      'Execution to DEWA & SEWA electrical and plumbing requirements',
                      'Certified materials and documented testing at every stage',
                      'Technical team with 12+ years of expertise',
                    ]
                ).map((point) => (
                  <li key={point} className="flex items-center gap-3 text-white font-medium">
                    <BadgeCheck className="w-5 h-5 text-[#EA6625] shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 text-[#EA6625] font-bold text-lg"
              >
                {isArabic ? (
                  <>
                    المزيد عنا
                    <ArrowLeft className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    More about us
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Link>
            </BlurReveal>

            <BlurReveal delay={0.15} className="w-full">
              <div className="relative">
                <div className="rounded-2xl shadow-xl overflow-hidden aspect-[4/3]">
                  <img
                    src="/home-about.jpeg"
                    alt={isArabic ? 'فريق إتقان الريادة ينفذ أعمال السباكة' : 'Itqan Al Riyada team executing plumbing works'}
                    loading="lazy"
                    className="object-cover w-full h-full rounded-2xl shadow-xl"
                  />
                </div>
                <div className="absolute -bottom-6 start-6 bg-[#173B69]/90 backdrop-blur-md border border-white/15 text-white rounded-2xl shadow-xl px-6 py-4 flex items-center gap-4">
                  <span className="text-3xl font-extrabold text-[#EA6625]">
                    12+
                  </span>
                  <span className="text-sm font-semibold leading-snug">
                    {isArabic ? 'سنة خبرة' : 'Years Experience'}
                  </span>
                </div>
              </div>
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* 2b. Impact Stats Banner */}
      <StatsBanner />

      {/* 3. Services Grid */}
      <section className="py-16 md:py-24 bg-[#0E294B] relative overflow-hidden">
        <div className="absolute top-10 end-1/4 w-96 h-96 bg-[#1E4E8C]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sectionTitle(
            'Our Core Electrical & Plumbing Services',
            'خدماتنا الأساسية في الكهرباء والسباكة'
          )}
          <BlurReveal>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {categoryTabs.map((tab) => {
                const active = category === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setCategory(tab.key)}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm md:text-base font-bold transition-all duration-300 ${
                      active
                        ? 'bg-[#EA6625] hover:bg-[#F07538] text-white shadow-lg shadow-[#EA6625]/25'
                        : 'bg-[#173B69]/80 text-white border border-white/15 hover:border-[#EA6625] hover:text-[#EA6625]'
                    }`}
                  >
                    {tab.key === 'all' ? (
                      <LayoutGrid className="w-4 h-4" />
                    ) : tab.key === 'electrical' ? (
                      <Zap className="w-4 h-4" />
                    ) : (
                      <Droplets className="w-4 h-4" />
                    )}
                    {isArabic ? tab.ar : tab.en}
                  </button>
                );
              })}
            </div>
          </BlurReveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {homeServices.map((service, i) => (
              <BlurReveal key={service.slug} delay={i * 0.08}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex flex-col h-full bg-[#173B69]/80 backdrop-blur-md rounded-2xl overflow-hidden border border-white/15 shadow-xl hover:border-[#EA6625]/60 hover:bg-[#1C457A]/90 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative h-52 w-full overflow-hidden shrink-0">
                    <img
                      src={service.image}
                      alt={isArabic ? service.titleAr : service.titleEn}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E294B]/60 to-transparent" />
                    <div className="absolute bottom-4 start-6 w-14 h-14 rounded-xl bg-white/95 shadow-lg flex items-center justify-center">
                      <service.icon className="w-7 h-7 text-[#EA6625]" />
                    </div>
                  </div>
                  <div className="flex flex-col flex-1 p-8">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#EA6625] transition-colors">
                      {isArabic ? service.titleAr : service.titleEn}
                    </h3>
                    <p className="mt-3 text-slate-200 leading-relaxed flex-1">
                      {isArabic ? service.shortAr : service.shortEn}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[#EA6625] font-semibold">
                      {isArabic ? 'اكتشف الخدمة' : 'Explore service'}
                      {isArabic ? (
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                      ) : (
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      )}
                    </span>
                  </div>
                </Link>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#13345E] to-[#0E294B] relative overflow-hidden">
        <div className="absolute bottom-0 start-10 w-96 h-96 bg-[#1E4E8C]/30 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-[#EA6625] font-bold uppercase tracking-widest text-sm">
                {isArabic ? 'لماذا نحن' : 'Why Choose Us'}
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white text-balance">
                {isArabic
                  ? 'معايير الإتقان في كل تفصيلة'
                  : 'Mastery in every detail'}
              </h2>
            </div>
          </BlurReveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {strengths.map((s, i) => (
              <BlurReveal key={s.titleEn} delay={i * 0.08}>
                <div className="h-full bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 border border-white/15 shadow-xl hover:border-[#EA6625]/60 hover:bg-[#1C457A]/90 transition-all">
                  <div className="w-14 h-14 rounded-xl bg-orange/15 flex items-center justify-center">
                    <s.icon className="w-7 h-7 text-[#EA6625]" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-white">
                    {isArabic ? s.titleAr : s.titleEn}
                  </h3>
                  <p className="mt-3 text-slate-200 text-sm leading-relaxed">
                    {isArabic ? s.descAr : s.descEn}
                  </p>
                </div>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sectors We Serve */}
      <section className="py-16 md:py-24 bg-[#0E294B] relative overflow-hidden">
        <div className="absolute top-20 start-1/3 w-96 h-96 bg-[#EA6625]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sectionTitle('Sectors We Serve', 'القطاعات التي نخدمها')}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.map((sector, i) => (
              <BlurReveal key={sector.titleEn} delay={i * 0.08}>
                <div className="group h-full bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 border border-white/15 shadow-xl hover:shadow-2xl hover:border-[#EA6625]/60 hover:bg-[#1C457A]/90 hover:-translate-y-1 transition-all duration-300">
                  <sector.icon className="w-10 h-10 text-[#EA6625]" />
                  <h3 className="mt-5 text-lg font-bold text-white">
                    {isArabic ? sector.titleAr : sector.titleEn}
                  </h3>
                  <p className="mt-3 text-slate-200 text-sm leading-relaxed">
                    {isArabic ? sector.descAr : sector.descEn}
                  </p>
                </div>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Execution Process */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#13345E] to-[#0E294B] relative overflow-hidden">
        <div className="absolute top-0 end-10 w-80 h-80 bg-[#1E4E8C]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sectionTitle('Our Execution Process', 'منهجية التنفيذ')}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <BlurReveal key={step.num} delay={i * 0.1}>
                <div className="relative h-full bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 border border-white/15 shadow-xl">
                  <span className="text-5xl font-extrabold text-[#EA6625]/40">
                    {step.num}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {isArabic ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="mt-3 text-slate-200 text-sm leading-relaxed">
                    {isArabic ? step.descAr : step.descEn}
                  </p>
                  {i < processSteps.length - 1 && (
                    <span
                      className={`hidden lg:flex absolute top-1/2 -translate-y-1/2 text-orange/40 ${
                        isArabic
                          ? 'left-[-1rem] -translate-x-1/2'
                          : 'right-[-1rem] translate-x-1/2'
                      }`}
                    >
                      {isArabic ? (
                        <ArrowLeft className="w-6 h-6" />
                      ) : (
                        <ArrowRight className="w-6 h-6" />
                      )}
                    </span>
                  )}
                </div>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Quality & FAQ */}
      <section className="py-16 md:py-24 bg-[#0E294B] relative overflow-hidden">
        <div className="absolute bottom-10 end-1/4 w-96 h-96 bg-[#1E4E8C]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <BlurReveal>
            <span className="text-[#EA6625] font-bold uppercase tracking-widest text-sm">
              {isArabic ? 'الجودة والقدرات' : 'Quality & Capabilities'}
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white text-balance leading-[1.2]">
              {isArabic
                ? 'جودة لا تقبل المساومة'
                : 'Quality without compromise'}
            </h2>
            <p className="mt-6 text-lg text-slate-200 leading-relaxed">
              {isArabic
                ? 'نلتزم بمعايير الكهرباء والسباكة الإماراتية بصرامة، من جودة المواد المعتمدة حتى بروتوكولات اختبار الضغط والاختبارات الكهربائية، ونضمن أعمالاً موثقة ومطابقة لاشتراطات ديوا وسِوة طوال فترة الضمان.'
                : 'We strictly adhere to UAE electrical and plumbing codes, from certified material quality to rigorous pressure and electrical testing protocols, and back every project with documented, DEWA/SEWA-compliant results under warranty.'}
            </p>
            <ul className="mt-8 space-y-4">
              {(isArabic
                ? ['مطابقة كاملة لأكواد الكهرباء والسباكة الإماراتية', 'اختبارات ضغط وكهرباء موثقة لكل مرحلة', 'ضمان معتمد على الأعمال المنفذة', 'تقارير تسليم جاهزة لديوا وسِوة']
                : [
                    'Full compliance with UAE electrical and plumbing codes',
                    'Documented pressure and electrical tests at every stage',
                    'Certified warranty on all executed works',
                    'Handover reports ready for DEWA & SEWA',
                  ]
              ).map((point) => (
                <li key={point} className="flex items-center gap-3 text-white font-medium">
                  <ClipboardCheck className="w-5 h-5 text-[#EA6625] shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 bg-[#EA6625] hover:bg-[#F07538] text-white font-bold px-8 py-4 rounded-lg transition-colors"
            >
              {isArabic ? 'اطلب استشارة مجانية' : 'Request a free consultation'}
            </Link>
          </BlurReveal>

          <BlurReveal delay={0.15}>
            <FaqAccordion />
          </BlurReveal>
        </div>
      </section>

      {/* 8. CTA Banner */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#173B69] to-[#1E4E8C]" />
        <div className="absolute inset-0 border-y border-white/15 pointer-events-none" />
        <div className="absolute -top-24 start-1/3 w-96 h-96 bg-[#EA6625]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BlurReveal>
            <Handshake className="w-14 h-14 text-[#EA6625] mx-auto" />
            <h2 className="mt-6 text-3xl md:text-5xl font-extrabold text-white text-balance">
              {isArabic
                ? 'جاهز لبدء مشروعك القادم؟'
                : 'Ready to start your next project?'}
            </h2>
            <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
              {isArabic
                ? 'فريقنا جاهز لمعاينة موقعك وتقديم عرض سعر مفصل خلال 24 ساعة.'
                : 'Our team is ready to survey your site and deliver a detailed quote within 24 hours.'}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="rounded-full bg-[#EA6625] hover:bg-[#F07538] text-white font-bold px-10 py-4 text-lg transition-colors"
              >
                {isArabic ? 'اطلب عرض سعر' : 'Get a Quote'}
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
    </div>
  );
}
