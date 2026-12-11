import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { Menu, X, Phone, Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { navLinks, siteConfig } from '@/data/siteConfig';
import { electricalServices, plumbingServices } from '@/data/servicesData';

export default function Navbar() {
  const { isArabic, toggleLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-200/80">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 md:h-24 flex items-center justify-between">
          <Link to="/" className="shrink-0" aria-label="Itqan Al Riyada">
            <img
              src="/logo.png"
              alt="Itqan Al Riyada"
              className="h-12 md:h-16 w-auto object-contain"
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              link.key === 'services' ? (
                <div
                  key={link.key}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `flex items-center gap-1 text-base md:text-lg font-semibold transition-colors ${
                        servicesOpen || isActive
                          ? 'text-[#EA6625]'
                          : 'text-[#0E294B] hover:text-[#EA6625]'
                      }`
                    }
                  >
                    {isArabic ? link.ar : link.en}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        servicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </NavLink>

                  {/* Bridge so the cursor never leaves the hover area */}
                  <div
                    className={`absolute top-full start-0 pt-3 ${
                      servicesOpen ? 'block' : 'hidden'
                    }`}
                  >
                    <div className="w-[640px] max-w-[90vw] bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
                      <Link
                        to="/services"
                        onClick={() => setServicesOpen(false)}
                        className="bg-[#EA6625]/5 hover:bg-[#EA6625]/10 px-5 py-4 flex items-center gap-3.5 transition-colors border-b border-slate-100"
                      >
                        <span className="w-10 h-10 rounded-xl bg-[#EA6625] text-white font-bold flex items-center justify-center shrink-0">
                          13
                        </span>
                        <span>
                          <span className="block font-bold text-[#EA6625] text-sm">
                            {isArabic ? 'جميع الخدمات' : 'All Services'}
                          </span>
                          <span className="block text-xs text-slate-500 mt-0.5">
                            {isArabic
                              ? 'أعمال الكهرباء والسباكة المتكاملة'
                              : 'Integrated Electrical & Plumbing Works'}
                          </span>
                        </span>
                      </Link>
                      <div className="grid grid-cols-2 divide-x rtl:divide-x-reverse divide-slate-100">
                        {[electricalServices, plumbingServices].map(
                          (group, gi) => (
                            <div key={gi}>
                              <p className="px-5 pt-4 pb-2 text-xs font-bold uppercase tracking-wider text-[#0E294B]/70">
                                {gi === 0
                                  ? isArabic
                                    ? 'أعمال المقاولات الكهربائية (7)'
                                    : 'Electrical Contracting (7)'
                                  : isArabic
                                    ? 'أعمال مقاولات السباكة (6)'
                                    : 'Plumbing Contracting (6)'}
                              </p>
                              <ul className="pb-3">
                                {group.map((service) => (
                                  <li key={service.slug}>
                                    <Link
                                      to={`/services/${service.slug}`}
                                      onClick={() => setServicesOpen(false)}
                                      className="px-5 py-2.5 flex items-center gap-3 hover:bg-slate-50 transition-colors group"
                                    >
                                      <service.icon className="text-[#EA6625] w-5 h-5 shrink-0" />
                                      <span className="text-sm font-medium text-[#0E294B] group-hover:text-[#EA6625] transition-colors">
                                        {isArabic
                                          ? service.titleAr
                                          : service.titleEn}
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink
                  key={link.key}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-base md:text-lg font-semibold transition-colors ${
                      isActive ? 'text-[#EA6625]' : 'text-[#0E294B] hover:text-[#EA6625]'
                    }`
                  }
                >
                  {isArabic ? link.ar : link.en}
                </NavLink>
              )
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              aria-label="Switch language"
              className="flex items-center gap-2 px-3 py-2 rounded-full text-sm font-bold border border-slate-200 text-[#0E294B] hover:border-[#EA6625] hover:text-[#EA6625] transition-colors"
            >
              <Globe className="w-4 h-4" />
              {isArabic ? 'EN' : 'AR'}
            </button>

            <Link
              to="/contact"
              className="hidden md:inline-flex items-center bg-[#EA6625] hover:bg-[#D45518] text-white font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              {isArabic ? 'اطلب عرض سعر' : 'Get a Quote'}
            </Link>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden p-2 rounded-lg text-[#0E294B] hover:text-[#EA6625] transition-colors"
            >
              <Menu className="w-7 h-7" />
            </button>
          </div>
        </nav>
      </header>

      {createPortal(
        <div
          className={`fixed inset-0 z-[9999] bg-white w-screen h-screen overflow-y-auto flex flex-col transition-opacity duration-300 md:hidden ${
            menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          aria-hidden={!menuOpen}
        >
          <div className="h-20 flex items-center justify-between px-4 shrink-0">
            <img
              src="/logo.png"
              alt="Itqan Al Riyada"
              className="h-12 w-auto object-contain"
            />
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="p-2 text-[#0E294B] hover:text-[#EA6625] transition-colors"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-8 py-6 flex flex-col gap-5">
            {navLinks.map((link) => (
              <div key={link.key}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `text-2xl font-bold ${
                      isActive ? 'text-[#EA6625]' : 'text-[#0E294B]'
                    }`
                  }
                >
                  {isArabic ? link.ar : link.en}
                </NavLink>

                {link.key === 'services' && (
                  <div className="mt-3 ms-1 flex flex-col gap-1 border-s-2 border-slate-200 ps-4">
                    {[
                      {
                        labelAr: 'أعمال المقاولات الكهربائية (7)',
                        labelEn: 'Electrical Contracting (7)',
                        items: electricalServices,
                      },
                      {
                        labelAr: 'أعمال مقاولات السباكة (6)',
                        labelEn: 'Plumbing Contracting (6)',
                        items: plumbingServices,
                      },
                    ].map((group) => (
                      <div key={group.labelEn}>
                        <p className="pt-2 pb-1 text-xs font-bold uppercase tracking-wider text-[#0E294B]/60">
                          {isArabic ? group.labelAr : group.labelEn}
                        </p>
                        {group.items.map((service) => (
                          <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            className="flex items-center gap-2.5 py-2.5 text-base font-medium text-slate-600 hover:text-[#EA6625] transition-colors min-h-[44px]"
                          >
                            <service.icon className="w-5 h-5 text-orange shrink-0" />
                            {isArabic ? service.titleAr : service.titleEn}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="px-8 pb-10 pt-4 flex flex-col gap-4 shrink-0">
            <Link
              to="/contact"
              className="bg-[#EA6625] hover:bg-[#D45518] text-white font-semibold text-lg text-center px-5 py-4 rounded-lg transition-colors min-h-[44px]"
            >
              {isArabic ? 'اطلب عرض سعر' : 'Get a Quote'}
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="flex items-center justify-center gap-2 text-[#0E294B] font-semibold min-h-[44px]"
            >
              <Phone className="w-5 h-5 text-[#EA6625]" />
              <span dir="ltr">{siteConfig.phone}</span>
            </a>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
