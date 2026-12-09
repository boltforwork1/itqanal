export interface BilingualText {
  en: string;
  ar: string;
}

export const siteConfig = {
  name: {
    en: 'Itqan Al Riyada',
    ar: 'إتقان الريادة',
  },
  tagline: {
    en: 'Premier Plumbing Contracting',
    ar: 'الريادة في أعمال السباكة',
  },
  phone: '+971 50 000 0000',
  phoneHref: 'tel:+971500000000',
  whatsapp: 'https://wa.me/971500000000',
  email: 'info@itqanalriyada.ae',
  emailHref: 'mailto:info@itqanalriyada.ae',
  location: {
    en: 'Dubai & Sharjah, UAE',
    ar: 'دبي | الشارقة، الإمارات العربية المتحدة',
  },
  workingHours: {
    en: 'Sat – Thu: 8:00 AM – 8:00 PM',
    ar: 'السبت – الخميس: 8:00 صباحاً – 8:00 مساءً',
  },
};

export const navLinks = [
  { to: '/', key: 'home', en: 'Home', ar: 'الرئيسية' },
  { to: '/about', key: 'about', en: 'About Us', ar: 'من نحن' },
  { to: '/services', key: 'services', en: 'Services', ar: 'خدماتنا' },
  { to: '/contact', key: 'contact', en: 'Contact', ar: 'اتصل بنا' },
];
