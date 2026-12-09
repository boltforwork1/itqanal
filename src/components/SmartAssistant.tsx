import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, X, RotateCcw, Send, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { siteConfig } from '@/data/siteConfig';

interface AssistantMessage {
  from: 'bot' | 'user';
  text: string;
  link?: { to: string; labelEn: string; labelAr: string };
  whatsapp?: boolean;
}

interface PresetFaq {
  qEn: string;
  qAr: string;
  aEn: string;
  aAr: string;
  linkTo?: string;
  linkLabelEn?: string;
  linkLabelAr?: string;
}

const presetFaqs: PresetFaq[] = [
  {
    qEn: 'What plumbing contracting services does Itqan Al Riyada offer?',
    qAr: 'ما هي خدمات مقاولات السباكة التي تقدمها إتقان الريادة؟',
    aEn: 'We cover the complete plumbing cycle across Dubai and Sharjah: water supply networks, drainage and sewage systems, sanitary ware installation, heaters, pumps and tanks, testing and authority handover, plus maintenance and repair — all executed by certified engineers to DEWA/SEWA standards.',
    aAr: 'نغطي دورة السباكة كاملة في دبي والشارقة: شبكات المياه، وأنظمة الصرف الصحي، وتركيب الأطقم الصحية، والسخانات والمضخات والخزانات، والفحص والتسليم للجهات المختصة، إضافة إلى الصيانة والإصلاح — وكل ذلك بتنفيذ مهندسين معتمدين وفق معايير ديوا وسِوة.',
    linkTo: '/services',
    linkLabelEn: 'View All Services',
    linkLabelAr: 'عرض جميع الخدمات',
  },
  {
    qEn: 'Do you handle full hot and cold water supply network installations?',
    qAr: 'هل تنفذون تأسيس وتمديد شبكات المياه الباردة والساخنة بالكامل؟',
    aEn: 'Yes. We execute complete hot and cold water supply networks from the main connection point to every fixture, using certified pipes, manifolds, and thermal insulation, with documented pressure testing before any ceiling or wall is closed.',
    aAr: 'نعم. ننفذ شبكات المياه الباردة والساخنة بالكامل من نقطة الاشتراك الرئيسية حتى كل نقطة استهلاك، باستخدام مواسير ومشتركات معتمدة وعزل حراري، مع اختبارات ضغط موثقة قبل إغلاق أي سقف أو حائط.',
    linkTo: '/services/water-supply-networks',
    linkLabelEn: 'Explore Water Supply Services',
    linkLabelAr: 'استكشف خدمات شبكات المياه',
  },
  {
    qEn: 'Do your services include internal and external drainage and sewage networks?',
    qAr: 'هل تشمل خدماتكم تمديد شبكات الصرف الصحي الداخلية والخارجية؟',
    aEn: 'Absolutely. We build internal drainage (floor drains, branches, stacks) and external sewage mains with laser-precise grading, watertight joints, cleanouts, and full water testing before backfilling or closing.',
    aAr: 'بالتأكيد. ننفذ الصرف الداخلي (مصافي الأرضيات والخطوط الفرعية والأعمدة) والخطوط الرئيسية الخارجية بانحياز دقيق بمستويات ليزرية ووصلات محكمة وفتحات تنظيف، مع اختبار مائي كامل قبل الردم أو الإغلاق.',
    linkTo: '/services/drainage-sewage-networks',
    linkLabelEn: 'Explore Drainage Services',
    linkLabelAr: 'استكشف خدمات الصرف',
  },
  {
    qEn: 'Do you supply and install sanitary ware and fixtures for villas and buildings?',
    qAr: 'هل توفرون توريد وتركيب الأطقم والأدوات الصحية للفلل والمباني؟',
    aEn: 'Yes — we supply and install basins, WCs, concealed cisterns, mixers, shower sets, bathtubs, and accessories to showroom standards, sealed with premium sanitary silicone and function-tested after installation.',
    aAr: 'نعم — نوفر ونركب المغاسل والمراحيض والخزانات المخفية والخلاطات وأطقم الاستحمام وأحواض الجاكوزي والملحقات بمستوى صالات العرض، مع سد الفواصل بسيليكون صحي فاخر وفحص تشغيل كامل بعد التركيب.',
    linkTo: '/services/sanitary-ware-installation',
    linkLabelEn: 'Explore Sanitary Ware Services',
    linkLabelAr: 'استكشف خدمات الأطقم الصحية',
  },
  {
    qEn: 'Do you install water heaters, booster pumps, and storage tanks?',
    qAr: 'هل تقومون بتركيب السخانات والمضخات وخزانات المياه؟',
    aEn: 'We do. Electric and solar heaters, booster pump sets, and storage tanks are supplied, positioned, and connected with safety valves and insulated piping, then calibrated for steady pressure at every outlet.',
    aAr: 'بالتأكيد. نوفر ونركب السخانات الكهربائية والشمسية ومجموعات مضخات الضغط وخزانات التخزين ونتصلها بمحابس أمان وتمديدات معزولة، ثم نعاير المنظومة لضمان ضغط ثابت في كل نقطة.',
    linkTo: '/services/heaters-pumps-water-tanks',
    linkLabelEn: 'Explore Heater & Pump Services',
    linkLabelAr: 'استكشف خدمات السخانات والمضخات',
  },
  {
    qEn: 'Do you prepare works for pressure testing and DEWA/SEWA handover?',
    qAr: 'هل تجهزون الأعمال لاختبارات الضغط والتسليم لهيئة الكهرباء والمياه (ديوا/سوة)؟',
    aEn: 'Yes. We run hydraulic pressure tests, drainage inspections, and full commissioning with calibrated gauges, then prepare the complete handover file and attend DEWA/SEWA inspections until the water connection is approved and released.',
    aAr: 'نعم. نجري اختبارات الضغط الهيدروليكي وفحوصات الصرف والتشغيل الكامل بعدادات معايرة، ثم نجهز ملف التسليم الكامل ونحضر فحوصات ديوا وسِوة حتى اعتماد اشتراك المياه وفتحه للعقار.',
    linkTo: '/services/testing-commissioning-handover',
    linkLabelEn: 'Explore Testing & Handover Services',
    linkLabelAr: 'استكشف خدمات الفحص والتسليم',
  },
  {
    qEn: 'Do you offer maintenance and repair for water leaks and drainage faults?',
    qAr: 'هل لديكم خدمات صيانة وإصلاح لتسريبات المياه وأعطال الصرف؟',
    aEn: 'From sudden leaks and blockages to pumps and heaters failing, our teams diagnose the root cause and repair with certified parts — plus annual preventive maintenance contracts with priority emergency response.',
    aAr: 'من التسريبات المفاجئة والانسدادات إلى تعطل المضخات والسخانات، تقوم فرقنا بتشخيص السبب الجذري والإصلاح بقطع معتمدة — إضافة إلى عقود صيانة وقائية سنوية بأولوية استجابة للطوارئ.',
    linkTo: '/services/maintenance-repair',
    linkLabelEn: 'Explore Maintenance Services',
    linkLabelAr: 'استكشف خدمات الصيانة',
  },
  {
    qEn: 'Which areas do you cover and how can I request a quote?',
    qAr: 'ما هي المناطق التي تغطونها وكيف يمكنني طلب عرض سعر؟',
    aEn: 'We cover the full emirates of Dubai and Sharjah. For a quote, fill in the form on our Contact page or message us on WhatsApp with your project details — we respond within one business hour.',
    aAr: 'نغطي كامل إمارتي دبي والشارقة. لطلب عرض سعر، املأ النموذج في صفحة التواصل أو راسلنا على واتساب بتفاصيل مشروعك — ونرد خلال ساعة عمل واحدة.',
    linkTo: '/contact',
    linkLabelEn: 'Go to Contact Page',
    linkLabelAr: 'اذهب لصفحة التواصل',
  },
];

const fallbackAnswer = {
  aEn: 'Thank you for your question. Our specialist team will give you an exact answer — the fastest way is to message us directly on WhatsApp.',
  aAr: 'شكراً لسؤالك. فريقنا المختص سيجيبك بدقة — وأسرع طريقة هي مراسلتنا مباشرة على واتساب.',
};

export default function SmartAssistant() {
  const { isArabic } = useLanguage();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, thinking, open]);

  const botReply = (answer: AssistantMessage, delay = 800) => {
    setThinking(true);
    window.setTimeout(() => {
      setThinking(false);
      setMessages((m) => [...m, answer]);
    }, delay);
  };

  const askPreset = (faq: PresetFaq) => {
    setMessages((m) => [
      ...m,
      { from: 'user', text: isArabic ? faq.qAr : faq.qEn },
    ]);
    botReply({
      from: 'bot',
      text: isArabic ? faq.aAr : faq.aEn,
      ...(faq.linkTo
        ? {
            link: {
              to: faq.linkTo,
              labelEn: faq.linkLabelEn!,
              labelAr: faq.linkLabelAr!,
            },
          }
        : {}),
    });
  };

  const askCustom = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { from: 'user', text: trimmed }]);
    setInput('');
    botReply({
      from: 'bot',
      text: isArabic ? fallbackAnswer.aAr : fallbackAnswer.aEn,
      whatsapp: true,
    });
  };

  const reset = () => {
    setMessages([]);
    setThinking(false);
    setInput('');
  };

  const greeting = isArabic
    ? 'مرحباً بك في إتقان الريادة! أنا مساعدك الذكي. كيف يمكنني مساعدتك اليوم؟ اختر سؤالاً شائعاً أدناه أو اكتب استفسارك.'
    : "Welcome to Itqan Al Riyada! I'm your smart assistant. How can I help you today? Choose a frequent question below or type your inquiry.";

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen(true)}
        aria-label={isArabic ? 'افتح المساعد الذكي' : 'Open smart assistant'}
        className={`fixed bottom-4 z-50 flex items-center justify-center w-16 h-16 rounded-full bg-[#0E2440] hover:bg-[#09182B] shadow-xl transition-all hover:scale-105 sm:bottom-6 ${
          isArabic ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
        } ${open ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <Bot className="w-8 h-8 text-orange" />
        <span className="absolute -top-1 -end-1 w-4 h-4 rounded-full bg-orange ring-2 ring-white" />
      </button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`fixed bottom-4 z-50 w-[calc(100vw-2rem)] sm:w-[390px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col sm:bottom-6 ${
              isArabic ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
            }`}
            style={{ height: 'min(600px, calc(100dvh - 5rem))', maxHeight: '80vh' }}
          >
            {/* Header */}
            <div className="bg-[#0E2440] px-5 py-4 flex items-center gap-3 shrink-0">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-orange/20 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-orange" />
                </div>
                <span className="absolute bottom-0 end-0 w-3 h-3 rounded-full bg-[#25D366] ring-2 ring-[#0E2440]" />
              </div>
              <div className="flex-1">
                <p className="text-white font-bold leading-tight">
                  {isArabic
                    ? 'مساعد إتقان الريادة الذكي'
                    : 'Itqan Al Riyada Smart Assistant'}
                </p>
                <p className="text-[#25D366] text-xs font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                  {isArabic ? 'متصل الآن' : 'Online now'}
                </p>
              </div>
              <button
                onClick={reset}
                aria-label={isArabic ? 'محادثة جديدة' : 'New chat'}
                title={isArabic ? 'محادثة جديدة' : 'New chat'}
                className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
              <button
                onClick={() => setOpen(false)}
                aria-label={isArabic ? 'إغلاق' : 'Close'}
                className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-light">
              <div className="flex items-start gap-2.5">
                <div className="shrink-0 w-8 h-8 rounded-full bg-orange/15 flex items-center justify-center mt-0.5">
                  <Bot className="w-5 h-5 text-orange" />
                </div>
                <div className="bg-white rounded-2xl rounded-ts-sm p-4 shadow-sm text-navy/80 text-sm leading-relaxed">
                  {greeting}
                </div>
              </div>

              {messages.length > 0 && (
                <div className="pt-2">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-[#EA6625]" />
                    {isArabic ? 'أسئلة شائعة' : 'Frequently Asked Questions'}
                  </p>
                  <div className="flex flex-col items-stretch gap-2">
                    {presetFaqs.map((faq) => (
                      <button
                        key={faq.qEn}
                        onClick={() => askPreset(faq)}
                        className="text-start rounded-full bg-white border border-slate-200 hover:border-[#EA6625] shadow-sm px-4 py-2.5 text-sm font-medium text-navy transition-colors min-h-[44px] flex items-center"
                      >
                        {isArabic ? faq.qAr : faq.qEn}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed shadow-sm ${
                      msg.from === 'user'
                        ? 'bg-orange text-white rounded-te-sm'
                        : 'bg-white text-navy/80 rounded-ts-sm'
                    }`}
                  >
                    {msg.text}
                    {msg.link && (
                      <button
                        onClick={() => {
                          navigate(msg.link!.to);
                          setOpen(false);
                        }}
                        className="mt-3 flex items-center gap-1.5 w-full bg-navy hover:bg-navy-deep text-white text-xs font-bold px-4 py-2.5 rounded-full transition-colors"
                      >
                        {isArabic ? msg.link.labelAr : msg.link.labelEn}
                        {isArabic ? (
                          <ArrowLeft className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                    {msg.whatsapp && (
                      <a
                        href={`${siteConfig.whatsapp}?text=${encodeURIComponent(msg.text.slice(0, 0) + (isArabic ? 'لدي سؤال:' : 'I have a question:') + ' ' + (messages.filter((m) => m.from === 'user').slice(-1)[0]?.text ?? ''))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1fb855] text-white text-xs font-bold px-4 py-2.5 rounded-full transition-colors"
                      >
                        {isArabic ? 'تواصل عبر واتساب' : 'WhatsApp Support'}
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {thinking && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-ts-sm p-4 shadow-sm flex gap-1.5">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="w-2 h-2 rounded-full bg-orange"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: d * 0.2,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                askCustom(input);
              }}
              className="p-4 bg-white border-t border-navy/10 shrink-0 flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isArabic ? 'اكتب سؤالك هنا...' : 'Type your question...'
                }
                className="flex-1 bg-white border border-[#EA6625]/60 focus:border-[#EA6625] rounded-full px-4 py-2.5 text-sm text-navy placeholder:text-navy/40 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                aria-label={isArabic ? 'إرسال' : 'Send'}
                className="shrink-0 w-11 h-11 rounded-full bg-[#EA6625] hover:bg-[#D45518] text-white flex items-center justify-center transition-colors"
              >
                <Send className={`w-5 h-5 ${isArabic ? '-scale-x-100' : ''}`} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
