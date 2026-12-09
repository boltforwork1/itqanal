import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { siteConfig, navLinks } from '@/data/siteConfig';
import { servicesData } from '@/data/servicesData';

export default function Footer() {
  const { isArabic } = useLanguage();

  return (
    <footer className="bg-navy-deep text-white">
      <div className="bg-grid-pattern-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <img
                src="/logo.png"
                alt="Itqan Al Riyada"
                className="h-14 md:h-16 w-auto object-contain mb-6"
              />
              <p className="text-white/70 leading-relaxed">
                {isArabic
                  ? 'شركة ريادية متخصصة في أعمال السباكة والمقاولات في دبي والشارقة، نقدم حلولاً متكاملة بأعلى معايير الجودة والإتقان.'
                  : 'A leading plumbing contracting company serving Dubai and Sharjah, delivering complete solutions to the highest standards of quality and craftsmanship.'}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-5">
                {isArabic ? 'روابط سريعة' : 'Quick Links'}
              </h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.key}>
                    <Link
                      to={link.to}
                      className="text-white/70 hover:text-orange transition-colors"
                    >
                      {isArabic ? link.ar : link.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-5">
                {isArabic ? 'خدماتنا' : 'Our Services'}
              </h3>
              <ul className="space-y-3">
                {servicesData.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-white/70 hover:text-orange transition-colors"
                    >
                      {isArabic ? service.titleAr : service.titleEn}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-5">
                {isArabic ? 'تواصل معنا' : 'Contact Us'}
              </h3>
              <ul className="space-y-4 text-white/70">
                <li>
                  <a
                    href={siteConfig.phoneHref}
                    className="flex items-center gap-3 hover:text-orange transition-colors"
                  >
                    <Phone className="w-5 h-5 text-orange shrink-0" />
                    <span dir="ltr">{siteConfig.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.emailHref}
                    className="flex items-center gap-3 hover:text-orange transition-colors"
                  >
                    <Mail className="w-5 h-5 text-orange shrink-0" />
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-orange shrink-0" />
                  {isArabic
                    ? siteConfig.location.ar
                    : siteConfig.location.en}
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-orange shrink-0" />
                  {isArabic
                    ? siteConfig.workingHours.ar
                    : siteConfig.workingHours.en}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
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
