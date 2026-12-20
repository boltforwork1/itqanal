import { Link } from 'react-router-dom';
import { useState } from 'react';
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
  Lightbulb,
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

const featuredServices = [
  {
    slug: 'electrical-first-fix',
    icon: Zap,
    titleEn: 'Electrical Contracting',
    titleAr: 'أعمال المقاولات الكهربائية',
    subtitleEn: 'First-Fix, Cabling & DB Panels',
    subtitleAr: 'التأسيس، الكابلات ولوحات التوزيع',
  },
  {
    slug: 'water-supply-networks',
    icon: Droplets,
    titleEn: 'Plumbing & Water Supply',
    titleAr: 'شبكات المياه والصرف',
    subtitleEn: 'Water Supply & Drainage Networks',
    subtitleAr: 'تمديدات مياه وصرف صحي متكاملة',
  },
  {
    slug: 'lighting-systems-installation',
    icon: Lightbulb,
    titleEn: 'Lighting & Sanitary Ware',
    titleAr: 'الإضاءة والأطقم الصحية',
    subtitleEn: 'Supply & Precision Installation',
    subtitleAr: 'توريد وتركيب بأعلى دقة',
  },
  {
    slug: 'dewa-drawings-approvals-handover',
    icon: ShieldCheck,
    titleEn: 'Testing, Approvals & Maintenance',
    titleAr: 'الفحص والاعتماد والصيانة',
    subtitleEn: 'DEWA/SEWA Handover & Maintenance',
    subtitleAr: 'اعتمادات ديوا وسوة وصيانة شاملة',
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
  const [category, setCategory] = useState<CategoryFilter>('all');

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
      <div className="h-auto lg:h-screen lg:min-h-[680px] lg:max-h-[960px] flex flex-col pt-20 md:pt-24">
        {/* 1. Static Hero Banner */}
        <section className="relative flex-1 min-h-0 flex items-center py-8 lg:py-6 overflow-hidden bg-[#0E294B]">
        <img
          src="/image.png"
          alt={
            isArabic
              ? 'أعمال المقاولات الكهربائية والسباكة من إتقان الريادة'
              : 'Itqan Al Riyada electrical and plumbing contracting works'
          }
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E294B]/90 via-[#0E294B]/65 to-[#0E294B]/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold">
              <Droplets className="w-4 h-4 text-[#EA6625]" />
              {isArabic
                ? 'شريكك الموثوق في دبي والشارقة'
                : 'Your Trusted Partner in Dubai & Sharjah'}
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.3] text-balance">
              {isArabic
                ? 'حلول متكاملة لأعمال المقاولات الكهربائية والسباكة'
                : 'Integrated Electrical & Plumbing Contracting Solutions'}
            </h1>
            <p className="mt-3 text-sm md:text-base text-white/80 max-w-xl leading-relaxed">
              {isArabic
                ? 'ننفذ مشاريع التأسيس والتمديد والتركيب والاعتماد لدى ديوا وسوة بأعلى معايير الجودة والدقة الهندسية.'
                : 'Delivering complete first-fix, installation, testing, and DEWA/SEWA authority handover with uncompromising engineering standards.'}
            </p>
            <Link
              to="/services/dewa-drawings-approvals-handover"
              className="mt-4 inline-block rounded-full bg-[#EA6625] hover:bg-[#D45518] text-white font-bold px-8 sm:px-10 py-3.5 sm:py-4 text-base sm:text-lg min-h-[44px] transition-colors"
            >
              {isArabic ? 'اكتشف الخدمة' : 'Explore the Service'}
            </Link>
          </div>
        </div>
      </section>

        {/* 2. Featured Services Strip */}
        <section className="shrink-0 bg-[#0E294B] py-4 lg:py-5 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-4 mb-3">
              <span className="h-px flex-1 max-w-24 bg-[#EA6625]" />
              <h2 className="text-lg md:text-xl font-bold text-white text-center">
                {isArabic ? 'أبرز خدماتنا' : 'Our Core Services'}
              </h2>
              <span className="h-px flex-1 max-w-24 bg-white/20" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredServices.map(({ slug, icon: Icon, titleEn, titleAr, subtitleEn, subtitleAr }) => {
              const service = servicesData.find((item) => item.slug === slug);
              if (!service) return null;

              return (
                <Link
                  key={slug}
                  to={`/services/${slug}`}
                  className="group rounded-2xl overflow-hidden border border-white/15 bg-[#13345E] shadow-lg hover:border-[#EA6625] transition-all"
                >
                  <div className="h-24 lg:h-28 xl:h-32 w-full overflow-hidden">
                    <img
                      src={service.image}
                      alt={isArabic ? titleAr : titleEn}
                      loading="eager"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="bg-[#0B213D]/95 px-3.5 py-2.5 flex items-center gap-3 border-t-2 border-[#EA6625]">
                    <Icon className="w-5 h-5 shrink-0 text-[#EA6625]" />
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-white leading-snug">
                        {isArabic ? titleAr : titleEn}
                      </h3>
                      <p className="mt-1 text-xs text-slate-300 leading-snug">
                        {isArabic ? subtitleAr : subtitleEn}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
            <div className="flex justify-center">
              <Link
                to="/services"
                className="rounded-full bg-[#EA6625] hover:bg-[#D45518] text-white px-6 py-2 text-sm font-semibold inline-flex items-center gap-2 mt-4 transition-colors"
              >
                {isArabic ? 'استكشف جميع خدماتنا' : 'Explore All Services'}
                {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* 3. About Us Brief */}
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
