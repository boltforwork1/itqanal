import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, PhoneCall, MessageCircle, Zap, Droplets, LayoutGrid } from 'lucide-react';
import BlurReveal from '@/components/BlurReveal';
import { useLanguage } from '@/context/LanguageContext';
import { servicesData, electricalServices, plumbingServices } from '@/data/servicesData';
import { siteConfig } from '@/data/siteConfig';

type CategoryFilter = 'all' | 'electrical' | 'plumbing';

const filterTabs: { key: CategoryFilter; ar: string; en: string }[] = [
  { key: 'all', ar: 'الكل (13)', en: 'All (13)' },
  { key: 'electrical', ar: 'أعمال الكهرباء (7)', en: 'Electrical (7)' },
  { key: 'plumbing', ar: 'أعمال السباكة (6)', en: 'Plumbing (6)' },
];

export default function Services() {
  const { isArabic } = useLanguage();
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const filteredServices =
    filter === 'all'
      ? servicesData
      : filter === 'electrical'
        ? electricalServices
        : plumbingServices;

  return (
    <div>
      {/* Page header */}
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
                {isArabic ? 'خدماتنا' : 'Services'}
              </span>
            </nav>
            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold text-white text-balance leading-tight">
              {isArabic
                ? 'خدماتنا في الكهرباء والسباكة'
                : 'Our Electrical & Plumbing Services'}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
              {isArabic
                ? 'ثلاث عشرة خدمة متكاملة تغطي أعمال المقاولات الكهربائية ومقاولات السباكة: من التأسيس والتمديد حتى الفحص والاعتماد والتسليم والصيانة.'
                : 'Thirteen integrated services covering electrical and plumbing contracting: from first fix and installation to testing, approvals, handover, and maintenance.'}
            </p>
          </BlurReveal>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="pt-16 md:pt-24 bg-[#0E294B] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal>
            <div className="flex flex-wrap justify-center gap-3">
              {filterTabs.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setFilter(tab.key)}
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
        </div>
      </section>

      {/* Services grid */}
      <section className="pt-12 md:pt-16 pb-16 md:pb-24 bg-[#0E294B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, i) => (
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
                  <h2 className="text-xl font-bold text-white group-hover:text-[#EA6625] transition-colors">
                    {isArabic ? service.titleAr : service.titleEn}
                  </h2>
                  <p className="mt-3 text-slate-200 leading-relaxed flex-1">
                    {isArabic ? service.shortAr : service.shortEn}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[#EA6625] font-semibold">
                    {isArabic ? 'عرض تفاصيل الخدمة' : 'View Service Details'}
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
      </section>

      {/* Detailed alternating showcases */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#13345E] to-[#0E294B] relative overflow-hidden">
        <div className="absolute top-40 end-10 w-96 h-96 bg-[#1E4E8C]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 md:space-y-28">
          {filteredServices.map((service, i) => {
            const num = String(i + 1).padStart(2, '0');
            const capabilities = isArabic
              ? service.scopeAr.slice(0, 4)
              : service.scopeEn.slice(0, 4);
            return (
              <BlurReveal key={`showcase-${service.slug}`}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div
                    className={`lg:col-span-6 ${
                      i % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="bg-[#EA6625]/15 text-[#EA6625] p-2.5 rounded-xl">
                        <service.icon className="w-6 h-6" />
                      </span>
                      <span className="text-2xl font-extrabold text-[#EA6625]/50">
                        {num}
                      </span>
                    </div>
                    <h2
                      className={`mt-6 text-3xl md:text-4xl font-extrabold text-white text-balance ${
                        isArabic ? 'leading-[1.45]' : 'leading-tight'
                      }`}
                    >
                      {isArabic ? service.titleAr : service.titleEn}
                    </h2>
                    <p className="mt-4 text-lg text-slate-200 leading-relaxed">
                      {isArabic ? service.shortAr : service.shortEn}
                    </p>
                    <p className="mt-8 text-xs font-bold uppercase tracking-widest text-slate-300">
                      {isArabic ? 'أبرز القدرات' : 'Key Capabilities'}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-3 text-white font-medium"
                        >
                          <CheckCircle2 className="w-5 h-5 text-[#EA6625] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{cap}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={`/services/${service.slug}`}
                      className="mt-8 rounded-full bg-[#EA6625] hover:bg-[#F07538] text-white px-7 py-3.5 font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      {isArabic ? 'استكشف الخدمة بالكامل' : 'Explore Full Service'}
                      {isArabic ? (
                        <ArrowLeft className="w-5 h-5" />
                      ) : (
                        <ArrowRight className="w-5 h-5" />
                      )}
                    </Link>
                  </div>
                  <div
                    className={`lg:col-span-6 ${
                      i % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="relative rounded-2xl shadow-xl overflow-hidden aspect-[16/11]">
                      <img
                        src={service.image}
                        alt={isArabic ? service.titleAr : service.titleEn}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute bottom-4 end-6 bg-[#173B69]/90 backdrop-blur-md border border-white/15 text-white px-4 py-2 rounded-xl shadow-xl flex items-center gap-2">
                        <service.icon className="w-4 h-4 text-[#EA6625]" />
                        <span className="text-sm font-semibold">
                          {isArabic ? 'إتقان الريادة' : 'Itqan Al Riyada'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </BlurReveal>
            );
          })}
        </div>
      </section>

      {/* CTA banner */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#173B69] to-[#1E4E8C]" />
        <div className="absolute inset-0 border-y border-white/15 pointer-events-none" />
        <div className="absolute -top-24 start-1/3 w-96 h-96 bg-[#EA6625]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BlurReveal>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white text-balance leading-[1.2]">
              {isArabic
                ? 'لست متأكداً من الخدمة التي تحتاجها؟'
                : 'Not sure which service you need?'}
            </h2>
            <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
              {isArabic
                ? 'أخبرنا عن مشروعك أو المشكلة التي تواجهها، وسيرشدك فريقنا إلى الحل المناسب مع عرض سعر واضح.'
                : 'Tell us about your project or the issue you face, and our team will guide you to the right solution with a clear quote.'}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="rounded-full bg-[#EA6625] hover:bg-[#F07538] text-white font-bold px-10 py-4 text-lg transition-colors"
              >
                {isArabic ? 'اطلب عرض سعر' : 'Get a Quote'}
              </Link>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 hover:border-[#EA6625] text-white font-bold px-10 py-4 text-lg transition-colors"
              >
                {isArabic ? (
                  <PhoneCall className="w-5 h-5 text-[#EA6625]" />
                ) : (
                  <MessageCircle className="w-5 h-5 text-[#EA6625]" />
                )}
                {isArabic ? 'تواصل مباشر' : 'Chat Directly'}
              </a>
            </div>
          </BlurReveal>
        </div>
      </section>
    </div>
  );
}
