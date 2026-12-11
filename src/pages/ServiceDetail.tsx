import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import BlurReveal from '@/components/BlurReveal';
import { useLanguage } from '@/context/LanguageContext';
import {
  servicesData,
  electricalServices,
  plumbingServices,
} from '@/data/servicesData';
import { siteConfig } from '@/data/siteConfig';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { isArabic } = useLanguage();
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0E294B] pt-24">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-white">
            {isArabic ? 'الخدمة غير موجودة' : 'Service not found'}
          </h1>
          <Link
            to="/services"
            className="mt-6 inline-block bg-[#EA6625] hover:bg-[#F07538] text-white font-bold px-8 py-3 rounded-lg transition-colors"
          >
            {isArabic ? 'جميع الخدمات' : 'All Services'}
          </Link>
        </div>
      </div>
    );
  }

  const index = servicesData.findIndex((s) => s.slug === service.slug);
  const nextService = servicesData[(index + 1) % servicesData.length];

  return (
    <div>
      {/* Page header with breadcrumb */}
      <section className="relative bg-gradient-to-b from-[#13345E] to-[#0E294B] pt-32 md:pt-44 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0" />
        <div className="absolute -bottom-24 start-1/4 w-96 h-96 bg-[#EA6625]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal>
            <nav
              className="flex flex-wrap items-center gap-2 text-sm text-white/80"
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
              <Link
                to="/services"
                className="hover:text-[#EA6625] transition-colors"
              >
                {isArabic ? 'خدماتنا' : 'Services'}
              </Link>
              {isArabic ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
              <span className="text-[#EA6625] font-semibold">
                {isArabic ? service.titleAr : service.titleEn}
              </span>
            </nav>
            <div className="mt-6 flex items-start gap-5">
              <div className="hidden sm:flex shrink-0 w-16 h-16 rounded-2xl bg-[#EA6625]/15 items-center justify-center">
                <service.icon className="w-8 h-8 text-[#EA6625]" />
              </div>
              <div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white text-balance leading-tight">
                  {isArabic ? service.titleAr : service.titleEn}
                </h1>
                <p className="mt-4 text-lg text-white/90 max-w-3xl leading-relaxed">
                  {isArabic ? service.shortAr : service.shortEn}
                </p>
              </div>
            </div>
          </BlurReveal>
        </div>
      </section>

      {/* Body: main content + sticky sidebar */}
      <section className="py-16 bg-[#0E294B] relative overflow-hidden">
        <div className="absolute top-20 end-10 w-96 h-96 bg-[#1E4E8C]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main content */}
            <div className="lg:col-span-9 space-y-14">
              {/* Overview + scope */}
              <BlurReveal>
                <div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                    {isArabic ? 'نظرة عامة على الخدمة' : 'Service Overview'}
                  </h2>
                  <div className="mt-6 space-y-5">
                    {(isArabic ? service.overviewAr : service.overviewEn).map(
                      (para) => (
                        <p
                          key={para.slice(0, 24)}
                          className="text-slate-200 text-lg leading-relaxed"
                        >
                          {para}
                        </p>
                      )
                    )}
                  </div>

                  <h3 className="mt-10 text-xl md:text-2xl font-bold text-white">
                    {isArabic ? 'نطاق العمل' : 'Technical Scope of Work'}
                  </h3>
                  <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(isArabic ? service.scopeAr : service.scopeEn).map(
                      (item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 bg-[#173B69]/80 backdrop-blur-md rounded-xl p-4 border border-white/15 shadow-lg"
                        >
                          <CheckCircle2 className="w-5 h-5 text-[#EA6625] shrink-0 mt-0.5" />
                          <span className="text-slate-200">{item}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </BlurReveal>

              {/* Gallery showcase */}
              <BlurReveal>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                  {service.galleryImages.map((img, i) => (
                    <div
                      key={img}
                      className="rounded-2xl overflow-hidden shadow-md aspect-[16/10]"
                    >
                      <img
                        src={img}
                        alt={
                          (isArabic ? service.titleAr : service.titleEn) +
                          ` ${i + 1}`
                        }
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </BlurReveal>

              {/* 4-step workflow: spacious 2x2 grid */}
              <BlurReveal>
                <div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                    {isArabic ? 'خطوات التنفيذ' : 'Execution Workflow'}
                  </h2>
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {service.workflow.map((step, i) => (
                      <div
                        key={step.titleEn}
                        className="bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 border border-white/15 shadow-xl hover:border-[#EA6625]/60 hover:bg-[#1C457A]/90 transition-all"
                      >
                        <span className="text-5xl font-extrabold text-[#EA6625]/40">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <h3 className="mt-4 text-lg font-bold text-white">
                          {isArabic ? step.titleAr : step.titleEn}
                        </h3>
                        <p className="mt-3 text-slate-200 leading-relaxed">
                          {isArabic ? step.descAr : step.descEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </BlurReveal>

              {/* Key deliverables */}
              <BlurReveal>
                <div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                    {isArabic ? 'المخرجات الرئيسية' : 'Key Deliverables'}
                  </h2>
                  <div className="mt-6 bg-gradient-to-r from-[#173B69] to-[#1E4E8C] rounded-2xl p-8 md:p-10 border border-white/15 shadow-xl">
                    <ul className="space-y-4">
                      {(isArabic
                        ? service.deliverablesAr
                        : service.deliverablesEn
                      ).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-white/90 text-lg"
                        >
                          <CheckCircle2 className="w-6 h-6 text-[#EA6625] shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </BlurReveal>

              {/* Standards */}
              <BlurReveal>
                <div className="bg-[#173B69]/80 backdrop-blur-md border-s-4 border-[#EA6625] rounded-2xl p-8 border border-white/15 shadow-xl">
                  <h3 className="text-lg font-bold text-white">
                    {isArabic
                      ? 'المعايير الفنية والمطابقة'
                      : 'Technical Standards & Compliance'}
                  </h3>
                  <p className="mt-3 text-slate-200 leading-relaxed">
                    {isArabic ? service.standardsAr : service.standardsEn}
                  </p>
                </div>
              </BlurReveal>

              {/* Next service link */}
              <BlurReveal>
                <Link
                  to={`/services/${nextService.slug}`}
                  className="group flex items-center justify-between bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-6 border border-white/15 shadow-xl hover:border-[#EA6625]/60 hover:bg-[#1C457A]/90 transition-all"
                >
                  <div>
                    <span className="text-sm text-slate-300 font-medium">
                      {isArabic ? 'الخدمة التالية' : 'Next service'}
                    </span>
                    <p className="text-lg font-bold text-white group-hover:text-[#EA6625] transition-colors">
                      {isArabic ? nextService.titleAr : nextService.titleEn}
                    </p>
                  </div>
                  {isArabic ? (
                    <ArrowLeft className="w-6 h-6 text-[#EA6625] group-hover:-translate-x-1 transition-transform" />
                  ) : (
                    <ArrowRight className="w-6 h-6 text-[#EA6625] group-hover:translate-x-1 transition-transform" />
                  )}
                </Link>
              </BlurReveal>
            </div>

            {/* Sticky sidebar */}
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-28 space-y-6">
                <BlurReveal>
                  <nav className="bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-6 border border-white/15 shadow-xl">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">
                      {isArabic ? 'جميع الخدمات' : 'All Services'}
                    </h3>
                    {[
                      {
                        labelAr: 'أعمال المقاولات الكهربائية',
                        labelEn: 'Electrical Contracting',
                        items: electricalServices,
                      },
                      {
                        labelAr: 'أعمال مقاولات السباكة',
                        labelEn: 'Plumbing Contracting',
                        items: plumbingServices,
                      },
                    ].map((group) => (
                      <div key={group.labelEn} className="mb-4 last:mb-0">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#EA6625] mb-2">
                          {isArabic ? group.labelAr : group.labelEn}
                        </p>
                        <ul className="space-y-1">
                          {group.items.map((s) => (
                            <li key={s.slug}>
                              <Link
                                to={`/services/${s.slug}`}
                                className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                                  s.slug === service.slug
                                    ? 'bg-[#EA6625] text-white'
                                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                {isArabic ? s.titleAr : s.titleEn}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </nav>
                </BlurReveal>

                <BlurReveal delay={0.1}>
                  <div className="bg-gradient-to-b from-[#173B69] to-[#13345E] rounded-2xl p-6 text-center border border-white/15 shadow-xl">
                    <h3 className="text-lg font-bold text-white">
                      {isArabic ? 'اطلب هذه الخدمة' : 'Request a Quote'}
                    </h3>
                    <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                      {isArabic
                        ? 'تواصل معنا مباشرة للحصول على عرض سعر سريع ومجاني.'
                        : 'Contact us directly for a fast, free quotation.'}
                    </p>
                    <div className="mt-6 space-y-3">
                      <a
                        href={siteConfig.phoneHref}
                        className="flex items-center justify-center gap-2 w-full bg-[#EA6625] hover:bg-[#F07538] text-white font-bold px-5 py-3 rounded-lg transition-colors"
                      >
                        <PhoneCall className="w-5 h-5" />
                        {isArabic ? 'اتصل بنا' : 'Call Now'}
                      </a>
                      <a
                        href={siteConfig.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full border-2 border-white/30 hover:border-[#EA6625] text-white font-bold px-5 py-3 rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-5 h-5 text-[#EA6625]" />
                        {isArabic ? 'واتساب' : 'WhatsApp'}
                      </a>
                    </div>
                  </div>
                </BlurReveal>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
