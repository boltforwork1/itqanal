import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Target,
  Eye,
  Crosshair,
  ShieldCheck,
  Handshake,
  Zap,
  MapPin,
  PhoneCall,
  BadgeCheck,
} from 'lucide-react';
import BlurReveal from '@/components/BlurReveal';
import AnimatedCounter from '@/components/AnimatedCounter';
import { useLanguage } from '@/context/LanguageContext';
import { siteConfig } from '@/data/siteConfig';

const stats = [
  { target: 37, prefix: '+', suffix: '', labelEn: 'Completed Projects', labelAr: 'مشروع منفذ' },
  { target: 12, prefix: '', suffix: '', labelEn: 'Years of Practical Experience', labelAr: 'سنة خبرة عملية' },
  { target: 24, prefix: '', suffix: '', labelEn: 'Team Members', labelAr: 'فرداً ضمن فريق العمل' },
  { target: 99, prefix: '', suffix: '%', labelEn: 'Quality Standards Compliance', labelAr: 'الالتزام بمعايير الجودة' },
  { target: 35, prefix: '+', suffix: '', labelEn: 'Clients & Partners', labelAr: 'عميلاً وشريكاً' },
  { target: 2, prefix: '', suffix: '', padStart: 2, labelEn: 'Emirates Covered: Dubai & Sharjah', labelAr: 'إمارتان ضمن نطاق أعمالنا' },
];

const values = [
  {
    icon: Crosshair,
    titleEn: 'Precision',
    titleAr: 'الدقة',
    descEn:
      'Every line, joint, and grading is executed to the millimetre, reviewed against approved drawings before any ceiling closes.',
    descAr:
      'كل خط ووصلة وانحياز يُنفَّذ بأقصى دقة ويُراجع وفق المخططات المعتمدة قبل إغلاق أي سقف.',
  },
  {
    icon: ShieldCheck,
    titleEn: 'Authority Compliance',
    titleAr: 'المطابقة للجهات المختصة',
    descEn:
      'We build to DEWA and SEWA requirements from day one, so inspections pass first time and handovers are never delayed.',
    descAr:
      'ننفذ وفق اشتراطات ديوا وسِوة من اليوم الأول، لاجتياز الفحص من المحاولة الأولى وعدم تأخير التسليم أبداً.',
  },
  {
    icon: Handshake,
    titleEn: 'Transparency',
    titleAr: 'الشفافية',
    descEn:
      'Clear scopes, itemized quotations, and honest timelines. You always know what is being done, why, and at what cost.',
    descAr:
      'نطاقات عمل واضحة وعروض أسعار مفصلة وجداول زمنية صادقة. تعرف دائماً ما يُنفَّذ ولماذا وبأي تكلفة.',
  },
  {
    icon: Zap,
    titleEn: 'Rapid Response',
    titleAr: 'الاستجابة السريعة',
    descEn:
      'Leaks and failures cannot wait. Our maintenance teams mobilize fast across Dubai and Sharjah to contain damage quickly.',
    descAr:
      'التسريبات والأعطال لا تنتظر. تتحرك فرق الصيانة بسرعة في دبي والشارقة لاحتواء الأضرار فوراً.',
  },
];

export default function About() {
  const { isArabic } = useLanguage();

  return (
    <div>
      {/* Header with breadcrumb */}
      <section className="relative bg-navy-deep pt-32 md:pt-44 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-dark" />
        <div className="absolute -bottom-24 start-1/4 w-96 h-96 bg-orange/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal>
            <nav
              className="flex items-center gap-2 text-sm text-white/60"
              aria-label="Breadcrumb"
            >
              <Link to="/" className="hover:text-orange transition-colors">
                {isArabic ? 'الرئيسية' : 'Home'}
              </Link>
              {isArabic ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
              <span className="text-orange font-semibold">
                {isArabic ? 'من نحن' : 'About Us'}
              </span>
            </nav>
            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold text-white text-balance leading-tight">
              {isArabic
                ? 'قصة إتقان الريادة'
                : 'The Itqan Al Riyada Story'}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed">
              {isArabic
                ? 'أكثر من 12 عاماً من الخبرة العملية في مقاولات السباكة بين دبي والشارقة.'
                : 'Over 12 years of hands-on plumbing contracting experience across Dubai and Sharjah.'}
            </p>
          </BlurReveal>
        </div>
      </section>

      {/* Story + Mission/Vision */}
      <section className="py-16 md:py-24 bg-light bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <BlurReveal>
              <span className="text-orange font-bold uppercase tracking-widest text-sm">
                {isArabic ? 'قصتنا' : 'Our Story'}
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy text-balance">
                {isArabic
                  ? 'من ورشة صغيرة إلى شريك معتمد للمقاولات'
                  : 'From a small workshop to a trusted contracting partner'}
              </h2>
              <p className="mt-6 text-lg text-navy/70 leading-relaxed">
                {isArabic
                  ? 'بدأت إتقان الريادة قبل أكثر من 12 عاماً بفريق صغير وشغف كبير بإتقان العمل. اليوم، نُعدّ مرجعاً موثوقاً في مقاولات السباكة بنفس الإمارات، نفّذنا من خلاله عشرات المشاريع السكنية والتجارية والصناعية.'
                  : 'Itqan Al Riyada began over 12 years ago with a small team and a deep passion for flawless work. Today, we stand as a trusted plumbing contracting reference across both emirates, having delivered dozens of residential, commercial, and industrial projects.'}
              </p>
              <p className="mt-4 text-lg text-navy/70 leading-relaxed">
                {isArabic
                  ? 'نؤمن أن السباكة الناجحة لا تُرى على السطح، بل تسكن في التفاصيل: انحياز صحيح، وصلات محكمة، واختبارات موثقة. لهذا نستثمر في فريقنا ومعداتنا ونعتمد فقط على المواد المعتمدة من الجهات الرسمية.'
                  : 'We believe successful plumbing is invisible — it lives in the details: correct grading, watertight joints, and documented testing. That is why we invest in our people and equipment, and rely only on officially approved materials.'}
              </p>
            </BlurReveal>

            <div className="space-y-6">
              <BlurReveal delay={0.1}>
                <div className="bg-navy rounded-2xl p-8 bg-grid-pattern-dark shadow-lg">
                  <div className="w-12 h-12 rounded-xl bg-orange/15 flex items-center justify-center">
                    <Target className="w-6 h-6 text-orange" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">
                    {isArabic ? 'رسالتنا' : 'Our Mission'}
                  </h3>
                  <p className="mt-3 text-white/75 leading-relaxed">
                    {isArabic
                      ? 'تنفيذ أعمال سباكة متكاملة بجودة لا تقبل المساومة، تحمي العقارات وتخدم ساكنيها لعقود قادمة.'
                      : 'To deliver complete plumbing works with uncompromising quality that protects properties and serves their occupants for decades.'}
                  </p>
                </div>
              </BlurReveal>
              <BlurReveal delay={0.2}>
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-navy/5">
                  <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center">
                    <Eye className="w-6 h-6 text-orange" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-navy">
                    {isArabic ? 'رؤيتنا' : 'Our Vision'}
                  </h3>
                  <p className="mt-3 text-navy/70 leading-relaxed">
                    {isArabic
                      ? 'أن نكون الاسم الأول الذي يُذكر عند الحديث عن إتقان السباكة في دولة الإمارات.'
                      : 'To be the first name mentioned when plumbing excellence in the UAE is discussed.'}
                  </p>
                </div>
              </BlurReveal>
            </div>
          </div>

          {/* Achievements */}
          <div className="mt-16">
            <BlurReveal>
              <div className="bg-navy rounded-3xl p-8 md:p-10 bg-grid-pattern-dark shadow-xl">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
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

      {/* Core Values + Coverage */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-orange font-bold uppercase tracking-widest text-sm">
                {isArabic ? 'قيمنا' : 'Core Values'}
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-navy text-balance">
                {isArabic ? 'مبادئ تحكم كل مشروع' : 'Principles that govern every project'}
              </h2>
            </div>
          </BlurReveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <BlurReveal key={v.titleEn} delay={i * 0.08}>
                <div className="h-full bg-light rounded-2xl p-8 border-t-4 border-transparent hover:border-orange hover:shadow-lg transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-orange/10 flex items-center justify-center">
                    <v.icon className="w-7 h-7 text-orange" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-navy">
                    {isArabic ? v.titleAr : v.titleEn}
                  </h3>
                  <p className="mt-3 text-navy/70 text-sm leading-relaxed">
                    {isArabic ? v.descAr : v.descEn}
                  </p>
                </div>
              </BlurReveal>
            ))}
          </div>

          {/* Geographic coverage */}
          <BlurReveal delay={0.1}>
            <div className="mt-12 bg-navy-deep rounded-2xl p-8 md:p-10 bg-grid-pattern-dark shadow-lg flex flex-col md:flex-row items-center gap-8 text-center md:text-start">
              <div className="shrink-0 w-16 h-16 rounded-2xl bg-orange/15 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-orange" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white">
                  {isArabic ? 'نطاق التغطية الجغرافية' : 'Geographic Coverage'}
                </h3>
                <p className="mt-3 text-white/70 leading-relaxed">
                  {isArabic
                    ? 'تغطي فرقنا كامل إمارتي دبي والشارقة: من المشاريع السكنية في الأحياء الجديدة إلى المنشآت التجارية والصناعية في المناطق الحرة، بخدمة ميدانية سريعة في جميع الحالات.'
                    : 'Our teams cover the full emirates of Dubai and Sharjah: from residential projects in new districts to commercial and industrial facilities in free zones, with rapid field service in all conditions.'}
                </p>
              </div>
              <div className="shrink-0 flex flex-wrap justify-center gap-3">
                <span className="bg-white/10 text-white font-bold px-6 py-3 rounded-full">
                  {isArabic ? 'دبي' : 'Dubai'}
                </span>
                <span className="bg-white/10 text-white font-bold px-6 py-3 rounded-full">
                  {isArabic ? 'الشارقة' : 'Sharjah'}
                </span>
              </div>
            </div>
          </BlurReveal>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 md:py-24 bg-navy-deep relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-dark" />
        <div className="absolute -top-24 start-1/3 w-96 h-96 bg-orange/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BlurReveal>
            <BadgeCheck className="w-14 h-14 text-orange mx-auto" />
            <h2 className="mt-6 text-3xl md:text-5xl font-extrabold text-white text-balance">
              {isArabic
                ? 'لنعمل معاً على مشروعك القادم'
                : 'Let us work together on your next project'}
            </h2>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              {isArabic
                ? 'خبرة 12 عاماً والتزام كامل بمعايير الجودة في انتظارك. تواصل معنا اليوم.'
                : 'Twelve years of expertise and full commitment to quality await you. Get in touch today.'}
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
