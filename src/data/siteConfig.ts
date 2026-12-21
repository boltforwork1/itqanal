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
  phone: '+971 55 212 7082',
  phoneHref: 'tel:+971552127082',
  whatsapp: 'https://wa.me/971552127082',
  email: 'info@itqanalriyadah.com',
  emailHref: 'mailto:info@itqanalriyadah.com',
  website: 'www.itqanalriyadah.com',
  websiteHref: 'https://www.itqanalriyadah.com',
  office: {
    en: 'Office 102-346, Al Mararr 2 - 102, Al Mararr, Dubai, UAE',
    ar: 'مكتب 102-346، المرر 2 - 102، المرر، دبي، الإمارات العربية المتحدة',
  },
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
  { to: '/projects', key: 'projects', en: 'Projects', ar: 'مشاريعنا' },
  { to: '/contact', key: 'contact', en: 'Contact', ar: 'اتصل بنا' },
];
