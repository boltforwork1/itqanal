import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  PhoneCall,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from 'lucide-react';
import BlurReveal from '@/components/BlurReveal';
import { useLanguage } from '@/context/LanguageContext';
import { siteConfig } from '@/data/siteConfig';
import {
  servicesData,
  electricalServices,
  plumbingServices,
} from '@/data/servicesData';

const inputClass =
  'w-full bg-[#0E294B]/80 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-slate-300 focus:outline-none focus:border-[#EA6625] focus:ring-2 focus:ring-[#EA6625]/20 transition-all';

export default function Contact() {
  const { isArabic } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    emirate: '',
    service: '',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const contactCards = [
    {
      icon: PhoneCall,
      labelEn: 'Phone & WhatsApp',
      labelAr: 'الهاتف والواتساب',
      value: siteConfig.phone,
      href: siteConfig.phoneHref,
    },
    {
      icon: Mail,
      labelEn: 'Email',
      labelAr: 'البريد الإلكتروني',
      value: siteConfig.email,
      href: siteConfig.emailHref,
    },
    {
      icon: MapPin,
      labelEn: 'Service Areas',
      labelAr: 'نطاق الخدمة',
      value: isArabic ? siteConfig.location.ar : siteConfig.location.en,
      href: undefined,
    },
    {
      icon: MapPin,
      labelEn: 'Office Address',
      labelAr: 'عنوان المكتب',
      value: isArabic ? siteConfig.office.ar : siteConfig.office.en,
      href: undefined,
    },
    {
      icon: Clock,
      labelEn: 'Working Hours',
      labelAr: 'ساعات العمل',
      value: isArabic ? siteConfig.workingHours.ar : siteConfig.workingHours.en,
      href: undefined,
    },
  ];

  const update =
    (field: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const whatsappUrl = () => {
    const lines = isArabic
      ? [
          'مرحباً، أود طلب عرض سعر:',
          `الاسم: ${form.name}`,
          `الهاتف: ${form.phone}`,
          `الإمارة: ${form.emirate}`,
          `الخدمة: ${form.service}`,
          `تفاصيل المشروع: ${form.details}`,
        ]
      : [
          'Hello, I would like to request a quote:',
          `Name: ${form.name}`,
          `Phone: ${form.phone}`,
          `Emirate: ${form.emirate}`,
          `Service: ${form.service}`,
          `Project details: ${form.details}`,
        ];
    return `${siteConfig.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(whatsappUrl(), '_blank', 'noopener,noreferrer');
  };

  const reset = () => {
    setForm({ name: '', phone: '', emirate: '', service: '', details: '' });
    setSubmitted(false);
  };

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
                {isArabic ? 'اتصل بنا' : 'Contact Us'}
              </span>
            </nav>
            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold text-white text-balance leading-tight">
              {isArabic ? 'تواصل معنا' : 'Contact & Quote Request'}
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
              {isArabic
                ? 'اطلب عرض سعر مجاني أو استشارة فنية، ونرد عليك خلال ساعة عمل واحدة.'
                : 'Request a free quote or technical consultation — we respond within one business hour.'}
            </p>
          </BlurReveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#0E294B] relative overflow-hidden">
        <div className="absolute top-20 end-1/4 w-96 h-96 bg-[#1E4E8C]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 start-10 w-80 h-80 bg-[#EA6625]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Info column */}
          <div className="space-y-6">
            <BlurReveal>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                {isArabic ? 'معلومات التواصل' : 'Contact Information'}
              </h2>
            </BlurReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactCards.map((card, i) => {
                const Wrapper = card.href ? 'a' : 'div';
                const isEmail = card.labelEn === 'Email';
                const isOffice = card.labelEn === 'Office Address';
                return (
                  <BlurReveal key={card.labelEn} delay={i * 0.08}>
                    <Wrapper
                      {...(card.href
                        ? { href: card.href }
                        : {})}
                      className="block bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-7 border border-white/15 shadow-xl h-full hover:border-[#EA6625]/60 hover:bg-[#1C457A]/90 transition-all"
                    >
                      <card.icon className="w-8 h-8 text-[#EA6625]" />
                      <h3 className="mt-4 font-bold text-white">
                        {isArabic ? card.labelAr : card.labelEn}
                      </h3>
                      <p
                        className="mt-2 text-slate-200"
                        dir={card.href && !isEmail ? 'ltr' : undefined}
                      >
                        {card.value}
                      </p>
                    </Wrapper>
                  </BlurReveal>
                );
              })}
            </div>

            <BlurReveal delay={0.2}>
              <div className="bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 border border-white/15 shadow-xl">
                <MessageCircle className="w-10 h-10 text-[#EA6625]" />
                <h3 className="mt-4 text-xl font-bold text-white">
                  {isArabic ? 'تواصل فوري عبر واتساب' : 'Instant support on WhatsApp'}
                </h3>
                <p className="mt-2 text-slate-200 text-sm leading-relaxed">
                  {isArabic
                    ? 'أسرع طريقة للوصول إلينا: أرسل صور المشكلة أو المخططات وسنرد فوراً.'
                    : 'The fastest way to reach us: send photos of the issue or drawings and we reply instantly.'}
                </p>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb855] text-white font-bold px-8 py-3 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  {isArabic ? 'افتح واتساب' : 'Open WhatsApp'}
                </a>
              </div>
            </BlurReveal>
          </div>

          {/* Form column */}
          <BlurReveal delay={0.15}>
            <div className="bg-[#173B69]/80 backdrop-blur-md rounded-2xl p-8 md:p-10 border border-white/15 shadow-xl">
              {submitted ? (
                <div className="text-center py-10">
                  <CheckCircle2 className="w-16 h-16 text-[#EA6625] mx-auto" />
                  <h2 className="mt-6 text-2xl md:text-3xl font-extrabold text-white">
                    {isArabic ? 'تم استلام طلبك بنجاح' : 'Your request was received'}
                  </h2>
                  <p className="mt-4 text-slate-200 leading-relaxed">
                    {isArabic
                      ? 'شكراً لتواصلك مع إتقان الريادة. فتحنا لك محادثة واتساب مع بيانات طلبك، وسيتواصل معك فريقنا خلال ساعة عمل واحدة.'
                      : 'Thank you for contacting Itqan Al Riyada. We opened a WhatsApp chat with your request details, and our team will reach out within one business hour.'}
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <a
                      href={whatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb855] text-white font-bold px-8 py-3 rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      {isArabic ? 'إعادة فتح واتساب' : 'Reopen WhatsApp'}
                    </a>
                    <button
                      onClick={reset}
                      className="border-2 border-white/25 hover:border-[#EA6625] hover:text-[#EA6625] text-white font-bold px-8 py-3 rounded-lg transition-colors"
                    >
                      {isArabic ? 'طلب جديد' : 'New Request'}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                    {isArabic ? 'اطلب عرض سعر' : 'Request a Quote'}
                  </h2>
                  <p className="mt-2 text-slate-300">
                    {isArabic
                      ? 'املأ النموذج وسنرد عليك سريعاً.'
                      : 'Fill in the form and we will respond promptly.'}
                  </p>
                  <form onSubmit={onSubmit} className="mt-8 space-y-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-bold text-white mb-2"
                      >
                        {isArabic ? 'الاسم الكامل' : 'Full Name'}
                      </label>
                      <input
                        id="name"
                        required
                        value={form.name}
                        onChange={update('name')}
                        placeholder={
                          isArabic ? 'مثال: أحمد محمد' : 'e.g. Ahmed Mohammed'
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-bold text-white mb-2"
                      >
                        {isArabic ? 'رقم الهاتف' : 'Phone Number'}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        dir="ltr"
                        value={form.phone}
                        onChange={update('phone')}
                        placeholder="+971 5X XXX XXXX"
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="emirate"
                          className="block text-sm font-bold text-white mb-2"
                        >
                          {isArabic ? 'الإمارة' : 'Emirate'}
                        </label>
                        <select
                          id="emirate"
                          required
                          value={form.emirate}
                          onChange={update('emirate')}
                          className={inputClass}
                        >
                          <option value="" disabled>
                            {isArabic ? 'اختر الإمارة' : 'Select emirate'}
                          </option>
                          <option value="Dubai">{isArabic ? 'دبي' : 'Dubai'}</option>
                          <option value="Sharjah">
                            {isArabic ? 'الشارقة' : 'Sharjah'}
                          </option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="service"
                          className="block text-sm font-bold text-white mb-2"
                        >
                          {isArabic ? 'نوع الخدمة' : 'Service Type'}
                        </label>
                        <select
                          id="service"
                          required
                          value={form.service}
                          onChange={update('service')}
                          className={inputClass}
                        >
                          <option value="" disabled>
                            {isArabic ? 'اختر الخدمة' : 'Select service'}
                          </option>
                          <optgroup
                            label={
                              isArabic
                                ? 'أعمال المقاولات الكهربائية'
                                : 'Electrical Contracting'
                            }
                          >
                            {electricalServices.map((s) => (
                              <option
                                key={s.slug}
                                value={isArabic ? s.titleAr : s.titleEn}
                              >
                                {isArabic ? s.titleAr : s.titleEn}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup
                            label={
                              isArabic
                                ? 'أعمال مقاولات السباكة'
                                : 'Plumbing Contracting'
                            }
                          >
                            {plumbingServices.map((s) => (
                              <option
                                key={s.slug}
                                value={isArabic ? s.titleAr : s.titleEn}
                              >
                                {isArabic ? s.titleAr : s.titleEn}
                              </option>
                            ))}
                          </optgroup>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="details"
                        className="block text-sm font-bold text-white mb-2"
                      >
                        {isArabic ? 'تفاصيل المشروع' : 'Project Details'}
                      </label>
                      <textarea
                        id="details"
                        required
                        rows={5}
                        value={form.details}
                        onChange={update('details')}
                        placeholder={
                          isArabic
                            ? 'صف لنا المشكلة أو المشروع: نوع العقار، الموقع، والمطلوب تنفيذه.'
                            : 'Describe the issue or project: property type, location, and required works.'
                        }
                        className={inputClass}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#EA6625] hover:bg-[#F07538] text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      {isArabic ? 'إرسال الطلب' : 'Send Request'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </BlurReveal>
        </div>
      </section>
    </div>
  );
}
