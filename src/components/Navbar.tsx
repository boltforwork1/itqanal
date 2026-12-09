import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { Menu, X, Phone, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { navLinks, siteConfig } from '@/data/siteConfig';

export default function Navbar() {
  const { isArabic, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === '/';
  const solid = scrolled || !isHome || menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          solid
            ? 'bg-white/90 backdrop-blur-xl shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 md:h-24 flex items-center justify-between">
          <Link to="/" className="shrink-0" aria-label="Itqan Al Riyada">
            <img
              src="/logo.png"
              alt="Itqan Al Riyada"
              className="h-14 md:h-16 w-auto object-contain"
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.key}
                to={link.to}
                className={({ isActive }) =>
                  `text-base md:text-lg font-semibold transition-colors ${
                    isActive
                      ? 'text-orange'
                      : solid
                        ? 'text-navy hover:text-orange'
                        : 'text-white hover:text-orange'
                  }`
                }
              >
                {isArabic ? link.ar : link.en}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              aria-label="Switch language"
              className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-bold border transition-colors ${
                solid
                  ? 'border-navy/20 text-navy hover:border-orange hover:text-orange'
                  : 'border-white/30 text-white hover:border-orange hover:text-orange'
              }`}
            >
              <Globe className="w-4 h-4" />
              {isArabic ? 'EN' : 'AR'}
            </button>

            <Link
              to="/contact"
              className="hidden md:inline-flex items-center bg-orange hover:bg-orange-hover text-white font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              {isArabic ? 'اطلب عرض سعر' : 'Get a Quote'}
            </Link>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className={`md:hidden p-2 rounded-lg transition-colors ${
                solid ? 'text-navy' : 'text-white'
              }`}
            >
              <Menu className="w-7 h-7" />
            </button>
          </div>
        </nav>
      </header>

      {createPortal(
        <div
          className={`fixed inset-0 z-[9999] bg-white w-screen h-screen flex flex-col transition-opacity duration-300 md:hidden ${
            menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          aria-hidden={!menuOpen}
        >
          <div className="h-20 flex items-center justify-between px-4">
            <img
              src="/logo.png"
              alt="Itqan Al Riyada"
              className="h-14 w-auto object-contain"
            />
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="p-2 text-navy"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center px-8 gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.key}
                to={link.to}
                className={({ isActive }) =>
                  `text-2xl font-bold ${
                    isActive ? 'text-orange' : 'text-navy'
                  }`
                }
              >
                {isArabic ? link.ar : link.en}
              </NavLink>
            ))}
          </div>

          <div className="px-8 pb-10 flex flex-col gap-4">
            <Link
              to="/contact"
              className="bg-orange hover:bg-orange-hover text-white font-semibold text-lg text-center px-5 py-4 rounded-lg transition-colors"
            >
              {isArabic ? 'اطلب عرض سعر' : 'Get a Quote'}
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="flex items-center justify-center gap-2 text-navy font-semibold"
            >
              <Phone className="w-5 h-5 text-orange" />
              <span dir="ltr">{siteConfig.phone}</span>
            </a>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
