import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, PhoneCall, MessageCircle } from 'lucide-react';
import BlurReveal from '@/components/BlurReveal';
import { useLanguage } from '@/context/LanguageContext';
import { servicesData } from '@/data/servicesData';
import { siteConfig } from '@/data/siteConfig';

export default function Services() {
  const { isArabic } = useLanguage();

  return (
    <div>
      {/* Page header */}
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
                {isArabic ? 'خدماتنا' : 'Services'}
              </span>
            </nav>
            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold text-white text-balance leading-tight">
              {isArabic ? 'خدماتنا في السباكة' : 'Our Plumbing Services'}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed">
              {isArabic
                ? 'ست خدمات أساسية تغطي دورة السباكة كاملة: من التأسيس والتمديد حتى الفحص والتسليم والصيانة.'
                : 'Six core services covering the complete plumbing cycle: from rough-in and piping to testing, handover, and maintenance.'}
            </p>
          </BlurReveal>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-16 md:py-24 bg-light bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, i) => (
            <BlurReveal key={service.slug} delay={i * 0.08}>
              <Link
                to={`/services/${service.slug}`}
                className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-sm border border-transparent hover:border-orange hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-52 w-full overflow-hidden shrink-0">
                  <img
                    src={service.image}
                    alt={isArabic ? service.titleAr : service.titleEn}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
                  <div className="absolute bottom-4 start-6 w-14 h-14 rounded-xl bg-white/95 shadow-lg flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-orange" />
                  </div>
                </div>
                <div className="flex flex-col flex-1 p-8">
                  <h2 className="text-xl font-bold text-navy group-hover:text-orange transition-colors">
                    {isArabic ? service.titleAr : service.titleEn}
                  </h2>
                  <p className="mt-3 text-navy/70 leading-relaxed flex-1">
                    {isArabic ? service.shortAr : service.shortEn}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-orange font-semibold">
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

      {/* CTA banner */}
      <section className="py-16 md:py-24 bg-navy-deep relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-dark" />
        <div className="absolute -top-24 start-1/3 w-96 h-96 bg-orange/20 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BlurReveal>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white text-balance">
              {isArabic
                ? 'لست متأكداً من الخدمة التي تحتاجها؟'
                : 'Not sure which service you need?'}
            </h2>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              {isArabic
                ? 'أخبرنا عن مشروعك أو المشكلة التي تواجهها، وسيرشدك فريقنا إلى الحل المناسب مع عرض سعر واضح.'
                : 'Tell us about your project or the issue you face, and our team will guide you to the right solution with a clear quote.'}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="rounded-full bg-[#EA6625] hover:bg-[#D45518] text-white font-bold px-10 py-4 text-lg transition-colors"
              >
                {isArabic ? 'اطلب عرض سعر' : 'Get a Quote'}
              </Link>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 hover:border-orange text-white font-bold px-10 py-4 text-lg transition-colors"
              >
                {isArabic ? (
                  <PhoneCall className="w-5 h-5 text-orange" />
                ) : (
                  <MessageCircle className="w-5 h-5 text-orange" />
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
