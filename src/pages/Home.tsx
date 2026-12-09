import { Link } from 'react-router-dom';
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
} from 'lucide-react';
import HeroSlider, { type HeroSlide } from '@/components/HeroSlider';
import BlurReveal from '@/components/BlurReveal';
import AnimatedCounter from '@/components/AnimatedCounter';
import FaqAccordion from '@/components/FaqAccordion';
import { useLanguage } from '@/context/LanguageContext';
import { servicesData } from '@/data/servicesData';
import { siteConfig } from '@/data/siteConfig';

const heroSlides: HeroSlide[] = [
  {
    image:
      'https://images.pexels.com/photos/29274530/pexels-photo-29274530.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    titleEn: 'Complete Water Supply Networks',
    titleAr: 'تأسيس وتمديد شبكات المياه',
    subtitleEn:
      'End-to-end design and installation of water supply systems for villas, towers, and commercial projects across Dubai & Sharjah.',
    subtitleAr:
      'تصميم وتركيب شبكات المياه من البداية للنهاية للفلل والأبراج والمشاريع التجارية في دبي والشارقة.',
    ctaEn: 'Explore the Service',
    ctaAr: 'اكتشف الخدمة',
    to: '/services/water-supply-networks',
  },
  {
    image:
      'https://images.pexels.com/photos/37627673/pexels-photo-37627673.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    titleEn: 'Internal & External Drainage Systems',
    titleAr: 'تمديد وتركيب شبكات الصرف الصحي',
    subtitleEn:
      'Precision-graded drainage and sewage networks built for decades of leak-free performance.',
    subtitleAr:
      'شبكات صرف صحي بانحياز دقيق ومصممة لعمل تفوق عقدين من الأداء دون تسريبات.',
    ctaEn: 'Explore the Service',
    ctaAr: 'اكتشف الخدمة',
    to: '/services/drainage-sewage-networks',
  },
  {
    image:
      'https://images.pexels.com/photos/12196323/pexels-photo-12196323.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    titleEn: 'Sanitary Ware & Luxury Fixtures',
    titleAr: 'تركيب الأطقم والأدوات الصحية',
    subtitleEn:
      'Showroom-standard installation of premium sanitary ware, mixers, and designer fixtures.',
    subtitleAr:
      'تركيب بمستوى صالات العرض للأطقم الصحية الفاخرة والخلاطات والتجهيزات المصممة بعناية.',
    ctaEn: 'Explore the Service',
    ctaAr: 'اكتشف الخدمة',
    to: '/services/sanitary-ware-installation',
  },
  {
    image:
      'https://images.pexels.com/photos/8482551/pexels-photo-8482551.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    titleEn: 'Testing, Commissioning & Authority Handover',
    titleAr: 'الفحص والاختبار والتسليم للجهات المختصة',
    subtitleEn:
      'Pressure testing, commissioning, and DEWA/SEWA handover managed by certified engineers.',
    subtitleAr:
      'اختبارات الضغط والتشغيل والتسليم لديوا وسِوة بإدارة مهندسين معتمدين.',
    ctaEn: 'Explore the Service',
    ctaAr: 'اكتشف الخدمة',
    to: '/services/testing-commissioning-handover',
  },
];

const stats = [
  { target: 37, prefix: '+', suffix: '', labelEn: 'Completed Projects', labelAr: 'مشروع منفذ' },
  { target: 12, prefix: '', suffix: '', labelEn: 'Years of Practical Experience', labelAr: 'سنة خبرة عملية' },
  { target: 24, prefix: '', suffix: '', labelEn: 'Team Members', labelAr: 'فرداً ضمن فريق العمل' },
  { target: 99, prefix: '', suffix: '%', labelEn: 'Quality Standards Compliance', labelAr: 'الالتزام بمعايير الجودة' },
  { target: 35, prefix: '+', suffix: '', labelEn: 'Clients & Partners', labelAr: 'عميلاً وشريكاً' },
  { target: 2, prefix: '', suffix: '', padStart: 2, labelEn: 'Emirates Covered: Dubai & Sharjah', labelAr: 'إمارتان ضمن نطاق أعمالنا' },
];

const strengths = [
  {
    icon: ShieldCheck,
    titleEn: 'Authority Compliance (DEWA/SEWA)',
    titleAr: 'المطابقة للجهات المختصة (ديوا/سِوة)',
    descEn: 'Every system designed, tested, and documented to pass DEWA and SEWA inspection first time.',
    descAr: 'كل نظام مصمم ومختبر وموثق لاجتياز فحص ديوا وسِوة من المحاولة الأولى.',
  },
  {
    icon: HardHat,
    titleEn: '12+ Years Field Expertise',
    titleAr: 'خبرة ميدانية تفوق 12 عاماً',
    descEn: 'A seasoned team that has delivered plumbing for villas, towers, and industrial plants across the UAE.',
    descAr: 'فريق مخضرم نفذ أعمال سباكة للفلل والأبراج والمنشآت الصناعية في جميع أنحاء الإمارات.',
  },
  {
    icon: Gauge,
    titleEn: 'Certified Materials & Pressure Testing',
    titleAr: 'مواد معتمدة واختبارات ضغط',
    descEn: 'Only certified materials and documented pressure tests leave our sites — no exceptions.',
    descAr: 'مواد معتمدة فقط واختبارات ضغط موثقة لا يغادر موقعنا دون استكمالها — بلا استثناءات.',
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

  const sectionTitle = (en: string, ar: string) => (
    <BlurReveal>
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-orange font-bold uppercase tracking-widest text-sm">
          {isArabic ? 'إتقان الريادة' : 'Itqan Al Riyada'}
        </span>
        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-navy text-balance">
          {isArabic ? ar : en}
        </h2>
      </div>
    </BlurReveal>
  );

  return (
    <div>
      {/* 1. Cinematic Hero Slider */}
      <HeroSlider slides={heroSlides} />

      {/* 2. About Us Brief + Achievements */}
      <section className="py-16 md:py-24 bg-light bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <BlurReveal>
              <span className="text-orange font-bold uppercase tracking-widest text-sm">
                {isArabic ? 'من نحن' : 'About Us'}
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-navy text-balance">
                {isArabic
                  ? 'شريكك الموثوق في أعمال السباكة بدبي والشارقة'
                  : 'Your trusted plumbing contracting partner in Dubai & Sharjah'}
              </h2>
              <p className="mt-6 text-lg text-navy/70 leading-relaxed">
                {isArabic
                  ? 'إتقان الريادة شركة متخصصة في مقاولات السباكة، نقدم حلولاً متكاملة من التأسيس والتمديد حتى الفحص والتسليم للجهات المختصة، بمعايير جودة صارمة والتزام كامل بالمواعيد.'
                  : 'Itqan Al Riyada is a specialized plumbing contracting company delivering complete solutions from design and rough-in to testing and authority handover, with rigorous quality standards and full schedule commitment.'}
              </p>
              <ul className="mt-8 space-y-4">
                {(isArabic
                  ? ['تنفيذ وفق اشتراطات ديوا وسِوة', 'مواد معتمدة واختبارات ضغط موثقة', 'فريق فني بخبرة تفوق 12 عاماً']
                  : [
                      'Execution to DEWA & SEWA requirements',
                      'Certified materials and documented pressure testing',
                      'Technical team with 12+ years of expertise',
                    ]
                ).map((point) => (
                  <li key={point} className="flex items-center gap-3 text-navy font-medium">
                    <BadgeCheck className="w-5 h-5 text-orange shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 text-orange font-bold text-lg"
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

            <BlurReveal delay={0.15}>
              <div className="bg-navy rounded-3xl p-8 md:p-10 bg-grid-pattern-dark shadow-xl">
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.labelEn}
                      className="bg-navy-deep/60 rounded-2xl p-6 text-center"
                    >
                      <div className="text-3xl md:text-4xl font-extrabold text-orange">
                        <AnimatedCounter
                          target={stat.target}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          padStart={stat.padStart}
                        />
                      </div>
                      <p className="mt-2 text-sm text-white/80 font-medium leading-snug">
                        {isArabic ? stat.labelAr : stat.labelEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* 3. Services Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sectionTitle(
            'Our Core Plumbing Services',
            'خدماتنا الأساسية في السباكة'
          )}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, i) => (
              <BlurReveal key={service.slug} delay={i * 0.08}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group block h-full bg-light rounded-2xl p-8 border border-transparent hover:border-orange hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-orange/10 flex items-center justify-center group-hover:bg-orange transition-colors">
                    <service.icon className="w-7 h-7 text-orange group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-navy group-hover:text-orange transition-colors">
                    {isArabic ? service.titleAr : service.titleEn}
                  </h3>
                  <p className="mt-3 text-navy/70 leading-relaxed">
                    {isArabic ? service.shortAr : service.shortEn}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-orange font-semibold">
                    {isArabic ? 'اكتشف الخدمة' : 'Explore service'}
                    {isArabic ? (
                      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    ) : (
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    )}
                  </span>
                </Link>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-16 md:py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-dark" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-orange font-bold uppercase tracking-widest text-sm">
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
                <div className="h-full bg-navy-deep/70 rounded-2xl p-8 border border-white/10 hover:border-orange/50 transition-colors">
                  <div className="w-14 h-14 rounded-xl bg-orange/15 flex items-center justify-center">
                    <s.icon className="w-7 h-7 text-orange" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-white">
                    {isArabic ? s.titleAr : s.titleEn}
                  </h3>
                  <p className="mt-3 text-white/70 text-sm leading-relaxed">
                    {isArabic ? s.descAr : s.descEn}
                  </p>
                </div>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sectors We Serve */}
      <section className="py-16 md:py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sectionTitle('Sectors We Serve', 'القطاعات التي نخدمها')}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.map((sector, i) => (
              <BlurReveal key={sector.titleEn} delay={i * 0.08}>
                <div className="group h-full bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-t-4 border-transparent hover:border-orange">
                  <sector.icon className="w-10 h-10 text-orange" />
                  <h3 className="mt-5 text-lg font-bold text-navy">
                    {isArabic ? sector.titleAr : sector.titleEn}
                  </h3>
                  <p className="mt-3 text-navy/70 text-sm leading-relaxed">
                    {isArabic ? sector.descAr : sector.descEn}
                  </p>
                </div>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Execution Process */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sectionTitle('Our Execution Process', 'منهجية التنفيذ')}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <BlurReveal key={step.num} delay={i * 0.1}>
                <div className="relative h-full bg-light rounded-2xl p-8">
                  <span className="text-5xl font-extrabold text-orange/20">
                    {step.num}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy">
                    {isArabic ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="mt-3 text-navy/70 text-sm leading-relaxed">
                    {isArabic ? step.descAr : step.descEn}
                  </p>
                  {i < processSteps.length - 1 && (
                    <span className="hidden lg:block absolute top-1/2 -end-5 text-orange/40">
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
      <section className="py-16 md:py-24 bg-light bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <BlurReveal>
            <span className="text-orange font-bold uppercase tracking-widest text-sm">
              {isArabic ? 'الجودة والقدرات' : 'Quality & Capabilities'}
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-navy text-balance">
              {isArabic
                ? 'جودة لا تقبل المساومة'
                : 'Quality without compromise'}
            </h2>
            <p className="mt-6 text-lg text-navy/70 leading-relaxed">
              {isArabic
                ? 'نلتزم بمعايير السباكة الإماراتية بصرامة، من جودة المواد المعتمدة حتى بروتوكولات اختبار الضغط، ونضمن أعمالاً خالية من التسريبات طوال فترة الضمان.'
                : 'We strictly adhere to UAE plumbing codes, from certified material quality to rigorous pressure testing protocols, and back every project with a leak-free warranty.'}
            </p>
            <ul className="mt-8 space-y-4">
              {(isArabic
                ? ['مطابقة كاملة لكود السباكة الإماراتي', 'اختبارات ضغط موثقة لكل مرحلة', 'ضمان معتمد ضد التسريبات', 'تقارير تسليم جاهزة للجهات المختصة']
                : [
                    'Full compliance with UAE plumbing codes',
                    'Documented pressure tests at every stage',
                    'Certified leak-free warranty',
                    'Handover reports ready for authorities',
                  ]
              ).map((point) => (
                <li key={point} className="flex items-center gap-3 text-navy font-medium">
                  <ClipboardCheck className="w-5 h-5 text-orange shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 bg-navy hover:bg-navy-deep text-white font-bold px-8 py-4 rounded-lg transition-colors"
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
      <section className="py-16 md:py-24 bg-navy-deep relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-dark" />
        <div className="absolute -top-24 start-1/3 w-96 h-96 bg-orange/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BlurReveal>
            <Handshake className="w-14 h-14 text-orange mx-auto" />
            <h2 className="mt-6 text-3xl md:text-5xl font-extrabold text-white text-balance">
              {isArabic
                ? 'جاهز لبدء مشروعك القادم؟'
                : 'Ready to start your next project?'}
            </h2>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              {isArabic
                ? 'فريقنا جاهز لمعاينة موقعك وتقديم عرض سعر مفصل خلال 24 ساعة.'
                : 'Our team is ready to survey your site and deliver a detailed quote within 24 hours.'}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="rounded-full bg-[#EA6625] hover:bg-[#D45518] text-white font-bold px-10 py-4 text-lg transition-colors"
              >
                {isArabic ? 'اطلب عرض سعر' : 'Get a Quote'}
              </Link>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 hover:border-orange text-white font-bold px-10 py-4 text-lg transition-colors"
              >
                <PhoneCall className="w-5 h-5 text-orange" />
                <span dir="ltr">{siteConfig.phone}</span>
              </a>
            </div>
          </BlurReveal>
        </div>
      </section>
    </div>
  );
}
