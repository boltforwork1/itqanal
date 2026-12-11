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
  ClipboardCheck,
  Layers,
  Wrench,
} from 'lucide-react';
import BlurReveal from '@/components/BlurReveal';
import StatsBanner from '@/components/StatsBanner';
import { useLanguage } from '@/context/LanguageContext';
import { siteConfig } from '@/data/siteConfig';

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
                {isArabic ? 'من نحن' : 'About Us'}
              </span>
            </nav>
            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold text-white text-balance leading-tight">
              {isArabic
                ? 'قصة إتقان الريادة'
                : 'The Itqan Al Riyada Story'}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
              {isArabic
                ? 'أكثر من 12 عاماً من الخبرة العملية في أعمال المقاولات الكهربائية والسباكة بين دبي والشارقة.'
                : 'Over 12 years of hands-on electrical and plumbing (MEP) contracting experience across Dubai and Sharjah.'}
            </p>
          </BlurReveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 bg-[#0E294B] relative overflow-hidden">
        <div className="absolute top-10 end-1/4 w-96 h-96 bg-[#1E4E8C]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <BlurReveal className="w-full">
              <span className="text-[#EA6625] font-bold uppercase tracking-widest text-sm">
                {isArabic ? 'قصتنا' : 'Our Story'}
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-white text-balance leading-[1.2]">
                {isArabic
                  ? 'من ورشة صغيرة إلى شريك معتمد للمقاولات'
                  : 'From a small workshop to a trusted contracting partner'}
              </h2>
              <div className="mt-6 space-y-5 text-lg text-slate-200 leading-relaxed">
                <p>
                  {isArabic
                    ? 'بدأت إتقان الريادة قبل أكثر من 12 عاماً بفريق صغير وشغف كبير بإتقان العمل. في تلك السنوات الأولى كنا ننفذ أعمال السباكة للفلل الخاصة والمباني الصغيرة في الشارقة، وسرعان ما ترسّخ اسمنا في الالتزام بالمواعيد ونجاح الفحص من المحاولة الأولى. ومع نمو доверية عملائنا توسعنا لنبني كفاءتنا تشمل أعمال المقاولات الكهربائية، لتصبح إتقان الريادة شريكاً متكاملاً في أعمال الكهرباء والسباكة (MEP) في دبي والشارقة، نفّذنا من خلاله عشرات المشاريع التي لا تزال أنظمتها تعمل بكفاءة حتى اليوم.'
                    : 'Itqan Al Riyada began over 12 years ago with a small team and a deep passion for flawless work. In those early years we delivered plumbing for private villas and small buildings in Sharjah, and our name quickly became synonymous with on-time delivery and passing inspection on the first attempt. As our clients\u2019 trust grew, we expanded our capability into electrical contracting, making Itqan Al Riyada an integrated electrical and plumbing (MEP) partner in Dubai and Sharjah — having delivered dozens of projects whose systems still perform reliably to this day.'}
                </p>
                <p>
                  {isArabic
                    ? 'على مدار هذه الرحلة، بُنيت خبرتنا التقنية على التنوع: فلل سكنية فاخرة تتطلب تشطيبات دقيقة، وأبراج تجارية تعتمد على شبكات مياه وصرف وأنظمة كهرباء عالية الكفاءة، ومنشآت صناعية تحتاج تمديدات ولوحات توزيع ومضخات عالية التحمل. هذه الخبرة الممتدة بين دبي والشارقة علّمتنا أن كل قطاع له اشتراطاته وخصوصياته، وأن الإتقان الحقيقي هو إتقان التفاصيل الخاصة بكل مشروع.'
                    : 'Throughout this journey, our technical expertise has been built on diversity: luxury residential villas demanding precision finishes, commercial towers relying on high-capacity water, drainage, and electrical systems, and industrial facilities requiring heavy-duty wiring, distribution boards, and pumps. This experience across Dubai and Sharjah taught us that each sector carries its own requirements and subtleties — and that true mastery lies in mastering the specifics of every project.'}
                </p>
                <p>
                  {isArabic
                    ? 'نؤمن أن الأعمال الناجحة لا تُرى على السطح، بل تسكن في التفاصيل: مسارات مواسير مدروسة، وتوصيلات محكمة، واختبارات ضغط وكهرباء موثقة قبل إغلاق أي سقف أو حائط. لهذا لا نغادر أي موقع دون توثيق نتائج الاختبار، ونضمن لأعمالنا مطابقة كاملة لاشتراطات ديوا وسِوة — لأن الثقة التي منحتنا إياها عملاؤنا طوال 12 عاماً لم تكن إلا نتيجة هندسة موثقة ومتقنة.'
                    : 'We believe successful contracting is invisible — it lives in the details: well-planned conduit routes, secure connections, and documented pressure and electrical tests before any ceiling or wall is closed. That is why no site of ours is left without recorded test results, and we back every project with full DEWA & SEWA compliance — because the trust our clients have given us over 12 years is the direct result of documented, meticulous engineering.'}
                </p>
              </div>
            </BlurReveal>

            <BlurReveal delay={0.15} className="w-full">
              <div className="relative">
                <div className="rounded-2xl shadow-xl overflow-hidden aspect-[4/3]">
                  <img
                    src="https://images.pexels.com/photos/8961133/pexels-photo-8961133.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                    alt={isArabic ? 'فريق إتقان الريادة يراجع المخططات في الموقع' : 'Itqan Al Riyada team reviewing drawings on site'}
                    loading="lazy"
                    className="h-full w-full object-cover"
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

      {/* Mission, Vision & Quality Philosophy */}
      <section className="pb-16 md:pb-24 bg-gradient-to-b from-[#13345E] to-[#0E294B] relative overflow-hidden">
        <div className="absolute top-20 start-10 w-80 h-80 bg-[#1E4E8C]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-[#EA6625] font-bold uppercase tracking-widest text-sm">
                {isArabic ? 'هدفنا وفلسفتنا' : 'Purpose & Philosophy'}
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white text-balance leading-[1.2]">
                {isArabic
                  ? 'الرسالة والرؤية وفلسفة الجودة'
                  : 'Mission, Vision & Quality Philosophy'}
              </h2>
            </div>
          </BlurReveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <BlurReveal delay={0.05}>
              <div className="h-full bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 border border-white/15 shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-[#EA6625]/15 flex items-center justify-center">
                  <Target className="w-6 h-6 text-[#EA6625]" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  {isArabic ? 'رسالتنا' : 'Our Mission'}
                </h3>
                <p className="mt-3 text-slate-200 leading-relaxed">
                  {isArabic
                    ? 'تنفيذ أعمال كهربائية وسباكة متكاملة بجودة لا تقبل المساومة — من التأسيس والتمديد حتى الفحص والاعتماد والتسليم للجهات المختصة — بحماية العقارات وخدمة ساكنيها لعقود قادمة، مع التزام تام بالمواعيد والمواصفات المعتمدة.'
                    : 'To deliver complete electrical and plumbing works with uncompromising quality — from first fix and installation to testing, approvals, and authority handover — protecting properties and serving their occupants for decades, with full commitment to schedules and approved specifications.'}
                </p>
              </div>
            </BlurReveal>
            <BlurReveal delay={0.15}>
              <div className="h-full bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 border border-white/15 shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-[#EA6625]/15 flex items-center justify-center">
                  <Eye className="w-6 h-6 text-[#EA6625]" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  {isArabic ? 'رؤيتنا' : 'Our Vision'}
                </h3>
                <p className="mt-3 text-slate-200 leading-relaxed">
                  {isArabic
                    ? 'أن نكون الاسم الأول عند الحديث عن إتقان أعمال الكهرباء والسباكة في دولة الإمارات، وأن نسهم في رفع معايير البنية التحتية والأنظمة الكهربائية في دبي والشارقة عبر مشاريع تُحتذى في الجودة والاستدامة وكفاءة التشغيل.'
                    : 'To be the first name mentioned when electrical and plumbing excellence in the UAE is discussed, and to contribute to raising infrastructure and electrical systems standards in Dubai and Sharjah through projects that set the benchmark for quality, sustainability, and operational efficiency.'}
                </p>
              </div>
            </BlurReveal>
            <BlurReveal delay={0.25}>
              <div className="h-full bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 border border-white/15 shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-[#EA6625]/15 flex items-center justify-center">
                  <ClipboardCheck className="w-6 h-6 text-[#EA6625]" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  {isArabic ? 'فلسفة الجودة' : 'Quality Philosophy'}
                </h3>
                <p className="mt-3 text-slate-200 leading-relaxed">
                  {isArabic
                    ? 'الجودة عندنا منهج موثق لا وعظ شفهي: كل شبكة تُختبر بالضغط، وكل دائرة كهربائية تُفحص بالأجهزة المعايرة، وكل نتيجة تُسجل في تقارير رسمية، وكل مادة تُفحص قبل التركيب. نرفض تسليم أي عمل لم نختبره بأنفسنا أولاً — وهكذا نضمن جودة حقيقية موثقة.'
                    : 'Quality for us is a documented discipline, not a slogan: every network is pressure-tested, every electrical circuit is verified with calibrated instruments, every result is recorded in formal reports, and every material is inspected before installation. We refuse to hand over any work we have not tested ourselves — that is how we guarantee a real, documented warranty.'}
                </p>
              </div>
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* Engineering Approach & Authority Compliance */}
      <section className="py-16 md:py-24 bg-[#0E294B] relative overflow-hidden">
        <div className="absolute bottom-10 end-1/3 w-96 h-96 bg-[#EA6625]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-[#EA6625] font-bold uppercase tracking-widest text-sm">
                {isArabic ? 'منهجيتنا الهندسية' : 'How We Work'}
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white text-balance leading-[1.2]">
                {isArabic
                  ? 'منهجيتنا الهندسية ومطابقتنا للجهات المختصة'
                  : 'Our Engineering Approach & Authority Compliance'}
              </h2>
              <p className="mt-5 text-lg text-white/90 leading-relaxed">
                {isArabic
                  ? 'يتولى فريقنا الفني المكون من 24 مهندساً وفنياً كل مشروع بمنهجية صارمة تبدأ من المخطط ولا تنتهي إلا بعد جاهزية كاملة لفحص ديوا وسِوة ودعم ما بعد التسليم.'
                  : 'Our 24-member technical team runs every project through a rigorous methodology that starts at the drawings and ends only with full DEWA & SEWA inspection readiness and post-handover support.'}
              </p>
            </div>
          </BlurReveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ClipboardCheck,
                titleEn: 'Blueprint Reviews & Shop Drawings',
                titleAr: 'مراجعة المخططات والرسومات التنفيذية',
                descEn:
                  'Every project starts with a full review of architectural and MEP drawings, marking electrical and pipe routes and resolving clashes between disciplines before a single pipe or conduit is cut.',
                descAr:
                  'يبدأ كل مشروع بمراجعة شاملة للمخططات المعمارية والفنية، وتحديد مسارات الكهرباء والتمديدات وحل التعارضات بين التخصصات قبل نزع أي ماسورة أو بايب.',
              },
              {
                icon: Layers,
                titleEn: 'Approved PPR / UPVC / HDPE Materials',
                titleAr: 'مواد معتمدة PPR و UPVC و HDPE',
                descEn:
                  'We supply and install only municipality-approved PPR, UPVC, and HDPE materials with traceable certificates, ensuring every line withstands design pressure for decades.',
                descAr:
                  'نوردها ونركبها فقط من مواد PPR و UPVC و HDPE المعتمدة من البلدية بشهادات متتبعة المصدر، لضمان تحمل كل خط لضغط التصميم لعقود قادمة.',
              },
              {
                icon: BadgeCheck,
                titleEn: 'DEWA & SEWA Inspection Readiness',
                titleAr: 'جاهزية فحص ديوا وسِوة',
                descEn:
                  'Documented pressure tests, as-built layouts, and complete handover files are prepared in parallel with execution, so authority inspections pass first time and connections are released without delay.',
                descAr:
                  'اختبارات ضغط موثقة ومخططات تنفيذ وملفات تسليم كاملة تُعد بالتوازي مع التنفيذ، لاجتياز فحص الجهات من المحاولة الأولى وإصدار الاشتراك دون تأخير.',
              },
              {
                icon: Wrench,
                titleEn: 'Post-Handover Maintenance Support',
                titleAr: 'دعم الصيانة بعد التسليم',
                descEn:
                  'Our relationship does not end at handover: preventive maintenance visits, rapid emergency response, and genuine spare parts keep every system we deliver operating at peak performance.',
                descAr:
                  'علاقتنا لا تنتهي عند التسليم: زيارات صيانة وقائية واستجابة سريعة للطوارئ وقطع غيار أصلية تُبقي كل نظام سلمناه يعمل بأعلى كفاءة.',
              },
            ].map((item, i) => (
              <BlurReveal key={item.titleEn} delay={i * 0.08}>
                <div className="h-full bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 border border-white/15 shadow-xl hover:border-[#EA6625]/60 hover:bg-[#1C457A]/90 transition-all">
                  <div className="w-14 h-14 rounded-xl bg-[#EA6625]/15 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-[#EA6625]" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-white">
                    {isArabic ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="mt-3 text-slate-200 text-sm leading-relaxed">
                    {isArabic ? item.descAr : item.descEn}
                  </p>
                </div>
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats Banner */}
      <StatsBanner />

      {/* Core Values + Coverage */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#13345E] to-[#0E294B] relative overflow-hidden">
        <div className="absolute top-0 start-1/3 w-96 h-96 bg-[#1E4E8C]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-[#EA6625] font-bold uppercase tracking-widest text-sm">
                {isArabic ? 'قيمنا' : 'Core Values'}
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white text-balance leading-[1.2]">
                {isArabic ? 'مبادئ تحكم كل مشروع' : 'Principles that govern every project'}
              </h2>
            </div>
          </BlurReveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <BlurReveal key={v.titleEn} delay={i * 0.08}>
                <div className="h-full bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 border border-white/15 shadow-xl hover:border-[#EA6625]/60 hover:bg-[#1C457A]/90 transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-[#EA6625]/15 flex items-center justify-center">
                    <v.icon className="w-7 h-7 text-[#EA6625]" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-white">
                    {isArabic ? v.titleAr : v.titleEn}
                  </h3>
                  <p className="mt-3 text-slate-200 text-sm leading-relaxed">
                    {isArabic ? v.descAr : v.descEn}
                  </p>
                </div>
              </BlurReveal>
            ))}
          </div>

          {/* Geographic coverage */}
          <BlurReveal delay={0.1}>
            <div className="mt-12 bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 md:p-10 border border-white/15 shadow-xl flex flex-col md:flex-row items-center gap-8 text-center md:text-start">
              <div className="shrink-0 w-16 h-16 rounded-2xl bg-[#EA6625]/15 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-[#EA6625]" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white">
                  {isArabic ? 'نطاق التغطية الجغرافية' : 'Geographic Coverage'}
                </h3>
                <p className="mt-3 text-slate-200 leading-relaxed">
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
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#173B69] to-[#1E4E8C]" />
        <div className="absolute inset-0 border-y border-white/15 pointer-events-none" />
        <div className="absolute -top-24 start-1/3 w-96 h-96 bg-[#EA6625]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BlurReveal>
            <BadgeCheck className="w-14 h-14 text-[#EA6625] mx-auto" />
            <h2 className="mt-6 text-3xl md:text-5xl font-extrabold text-white text-balance leading-[1.2]">
              {isArabic
                ? 'لنعمل معاً على مشروعك القادم'
                : 'Let us work together on your next project'}
            </h2>
            <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
              {isArabic
                ? 'خبرة 12 عاماً والتزام كامل بمعايير الجودة في انتظارك. تواصل معنا اليوم.'
                : 'Twelve years of expertise and full commitment to quality await you. Get in touch today.'}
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
