import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { siteConfig, navLinks } from '@/data/siteConfig';
import {
  servicesData,
  electricalServices,
  plumbingServices,
} from '@/data/servicesData';

export default function Footer() {
  const { isArabic } = useLanguage();

  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            <div>
              <img
                src="/logo.png"
                alt="Itqan Al Riyada"
                className="h-14 md:h-16 w-auto object-contain mb-6"
              />
              <p className="text-slate-600 leading-relaxed">
                {isArabic
                  ? 'شركة ريادية متخصصة في أعمال المقاولات الكهربائية والسباكة في دبي والشارقة، نقدم حلولاً متكاملة بأعلى معايير الجودة والإتقان.'
                  : 'A leading electrical and plumbing contracting company serving Dubai and Sharjah, delivering complete solutions to the highest standards of quality and craftsmanship.'}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#0E2440] mb-5">
                {isArabic ? 'روابط سريعة' : 'Quick Links'}
              </h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.key}>
                    <Link
                      to={link.to}
                      className="text-slate-600 hover:text-[#EA6625] transition-colors"
                    >
                      {isArabic ? link.ar : link.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-lg font-bold text-[#0E2440] mb-5">
                {isArabic ? 'خدماتنا' : 'Our Services'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#EA6625] mb-3">
                    {isArabic
                      ? 'أعمال المقاولات الكهربائية (7)'
                      : 'Electrical Contracting (7)'}
                  </p>
                  <ul className="space-y-2.5">
                    {electricalServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          to={`/services/${service.slug}`}
                          className="text-sm text-slate-600 hover:text-[#EA6625] transition-colors"
                        >
                          {isArabic ? service.titleAr : service.titleEn}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 sm:mt-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#EA6625] mb-3">
                    {isArabic
                      ? 'أعمال مقاولات السباكة (6)'
                      : 'Plumbing Contracting (6)'}
                  </p>
                  <ul className="space-y-2.5">
                    {plumbingServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          to={`/services/${service.slug}`}
                          className="text-sm text-slate-600 hover:text-[#EA6625] transition-colors"
                        >
                          {isArabic ? service.titleAr : service.titleEn}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/services"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#EA6625] hover:text-[#D45518] transition-colors"
                  >
                    {isArabic ? 'عرض جميع الخدمات الـ 13' : 'View All 13 Services'}
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#0E2440] mb-5">
                {isArabic ? 'تواصل معنا' : 'Contact Us'}
              </h3>
              <ul className="space-y-4 text-slate-600">
                <li>
                  <a
                    href={siteConfig.phoneHref}
                    className="flex items-center gap-3 hover:text-[#EA6625] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#EA6625] shrink-0" />
                    <span dir="ltr">{siteConfig.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.emailHref}
                    className="flex items-center gap-3 hover:text-[#EA6625] transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[#EA6625] shrink-0" />
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#EA6625] shrink-0" />
                  {isArabic
                    ? siteConfig.location.ar
                    : siteConfig.location.en}
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#EA6625] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    {isArabic ? siteConfig.office.ar : siteConfig.office.en}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#EA6625] shrink-0" />
                  {isArabic
                    ? siteConfig.workingHours.ar
                    : siteConfig.workingHours.en}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p>
            © {new Date().getFullYear()}{' '}
            {isArabic ? 'إتقان الريادة. جميع الحقوق محفوظة.' : 'Itqan Al Riyada. All rights reserved.'}
          </p>
          <p>
            {isArabic ? 'دبي | الشارقة، الإمارات العربية المتحدة' : 'Dubai & Sharjah, UAE'}
          </p>
        </div>
      </div>
    </footer>
  );
}
