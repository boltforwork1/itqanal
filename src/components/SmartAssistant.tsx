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
    qEn: 'What electrical and plumbing services does Itqan Al Riyada offer?',
    qAr: 'ما هي خدمات الكهرباء والسباكة التي تقدمها إتقان الريادة؟',
    aEn: 'We offer 13 integrated services across two divisions: 7 electrical contracting services (first fix, cabling, lighting, distribution boards, testing, DEWA approvals, and maintenance) and 6 plumbing services (water supply, drainage, sanitary ware, heaters and pumps, testing and handover, and maintenance) — all executed to DEWA/SEWA standards in Dubai and Sharjah.',
    aAr: 'نقدم 13 خدمة متكاملة في قسمين: 7 خدمات مقاولات كهربائية (التأسيس، الكابلات، الإضاءة، لوحات التوزيع، الاختبارات، اعتمادات ديوا، والصيانة) و6 خدمات سباكة (المياه، الصرف، الأطقم الصحية، السخانات والمضخات، الفحص والتسليم، والصيانة) — وكلها وفق معايير ديوا وسِوة في دبي والشارقة.',
    linkTo: '/services',
    linkLabelEn: 'View All 13 Services',
    linkLabelAr: 'عرض جميع الخدمات الـ 13',
  },
  {
    qEn: 'Do you handle electrical first fix, conduits, and cabling works?',
    qAr: 'هل تنفذون أعمال التأسيس الكهربائي والبايبات والكابلات؟',
    aEn: 'Yes. We install complete electrical first fix — conduits, back boxes, and rough-in preparations — then pull and terminate cables and wiring per approved drawings, with continuity and insulation tests before any wall or ceiling is closed.',
    aAr: 'نعم. ننفذ التأسيس الكهربائي المتكامل من مواسير (البايبات) والبوكسات وتجهيزات التأسيس، ثم نسحب ونوصل الكابلات والوايرات وفق المخططات المعتمدة، مع اختبارات الاستمرارية والعزل قبل إغلاق أي سقف أو حائط.',
    linkTo: '/services/electrical-first-fix',
    linkLabelEn: 'Explore Electrical First-Fix Works',
    linkLabelAr: 'استكشف أعمال التأسيس الكهربائي',
  },
  {
    qEn: 'Do you install distribution boards, lighting, and earthing systems?',
    qAr: 'هل تركبون لوحات التوزيع وأنظمة الإضاءة والتأريض؟',
    aEn: 'We do. We supply and install DB panels, circuit breakers, RCD and surge protection, complete earthing networks, and lighting systems — internal, external, and architectural — all engineered to DEWA regulations and verified by trip and earth-resistance testing.',
    aAr: 'بالتأكيد. نوفر ونركب لوحات التوزيع والقواطع وأنظمة الحماية من التسرب والجهد الزائد وشبكات التأريض الكاملة وأنظمة الإضاءة الداخلية والخارجية والمعمارية — وفق لوائح ديوا وبإجراء اختبارات الفصل وقياس مقاومة الأرض.',
    linkTo: '/services/distribution-boards-earthing',
    linkLabelEn: 'Explore Distribution Boards & Earthing',
    linkLabelAr: 'استكشف لوحات التوزيع والتأريض',
  },
  {
    qEn: 'Can you prepare electrical drawings and manage DEWA approvals and handover?',
    qAr: 'هل تعدون المخططات الكهربائية وتديرون اعتمادات ديوا والتسليم؟',
    aEn: 'Yes. We prepare and modify electrical drawings to DEWA standards, submit and follow up power connection applications, coordinate and attend final inspections, prepare as-built drawings, and hand over the project with a complete organized documentation file.',
    aAr: 'نعم. نقوم بإعداد وتعديل المخططات الكهربائية وفق اشتراطات ديوا، وتقديم طلبات الاشتراك ومتابعتها، وتنسيق وحضور الفحص النهائي، وإعداد مخططات التنفيذ الفعلي، وتسليم المشروع بملف توثيق كامل ومرتب.',
    linkTo: '/services/dewa-drawings-approvals-handover',
    linkLabelEn: 'Explore DEWA Approvals & Handover',
    linkLabelAr: 'استكشف اعتمادات ديوا والتسليم',
  },
  {
    qEn: 'Do you build complete water supply and drainage networks?',
    qAr: 'هل تنفذون تأسيس وتمديد شبكات المياه والصرف بالكامل؟',
    aEn: 'Absolutely. We execute complete hot and cold water supply networks from the main connection to every fixture, plus internal and external drainage with laser-precise grading — all pressure and water-tested before any ceiling or wall is closed.',
    aAr: 'بالتأكيد. ننفذ شبكات المياه الباردة والساخنة بالكامل من نقطة الاشتراك حتى كل نقطة استهلاك، إضافة إلى الصرف الداخلي والخارجي بانحياز دقيق بمستويات ليزرية — مع اختبارات ضغط ومياه موثقة قبل إغلاق أي سقف أو حائط.',
    linkTo: '/services/water-supply-networks',
    linkLabelEn: 'Explore Water Supply & Drainage Services',
    linkLabelAr: 'استكشف خدمات شبكات المياه والصرف',
  },
  {
    qEn: 'Do you supply and install sanitary ware, heaters, and pumps?',
    qAr: 'هل توفررون وتركون الأطقم الصحية والسخانات والمضخات؟',
    aEn: 'Yes — we install basins, WCs, mixers, and shower sets to showroom standards, and supply and connect electric and solar heaters, booster pump sets, and storage tanks, calibrated for steady pressure at every outlet.',
    aAr: 'نعم — نركب المغاسل والمراحيض والخلاطات وأطقم الاستحمام بمستوى صالات العرض، ونوفر ونوصل السخانات الكهربائية والشمسية ومضخات الضغط وخزانات التخزين، مع معايرة تضمن ضغطاً ثابتاً في كل نقطة.',
    linkTo: '/services/sanitary-ware-installation',
    linkLabelEn: 'Explore Sanitary Ware & Pumps Services',
    linkLabelAr: 'استكشف خدمات الأطقم الصحية والمضخات',
  },
  {
    qEn: 'Do you offer electrical and plumbing maintenance contracts?',
    qAr: 'هل تقدمون عقود صيانة للكهرباء والسباكة؟',
    aEn: 'We provide maintenance and repair for both divisions: electrical faults, wiring, panels, and lighting, plus leaks, blockages, pumps, and heaters. Annual preventive contracts include scheduled inspections and priority emergency response across Dubai and Sharjah.',
    aAr: 'نقدم الصيانة والإصلاح للقسمين: الأعطال الكهربائية والتمديدات واللوحات والإنارة، إضافة إلى التسريبات والانسدادات والمضخات والسخانات. وتشمل العقود الوقائية السنوية فحوصات مجدولة وأولوية استجابة للطوارئ في دبي والشارقة.',
    linkTo: '/services/electrical-maintenance-repair',
    linkLabelEn: 'Explore Maintenance Services',
    linkLabelAr: 'استكشف خدمات الصيانة',
  },
  {
    qEn: 'Which areas do you cover and how can I request a quote?',
    qAr: 'ما هي المناطق التي تغطونها وكيف يمكنني طلب عرض سعر؟',
    aEn: 'We cover the full emirates of Dubai and Sharjah for both electrical and plumbing projects. For a quote, fill in the form on our Contact page or message us on WhatsApp with your project details — we respond within one business hour.',
    aAr: 'نغطي كامل إمارتي دبي والشارقة لمشاريع الكهرباء والسباكة. لطلب عرض سعر، املأ النموذج في صفحة التواصل أو راسلنا على واتساب بتفاصيل مشروعك — ونرد خلال ساعة عمل واحدة.',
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
        className={`fixed bottom-4 z-50 flex items-center justify-center w-16 h-16 rounded-full bg-[#0E294B] hover:bg-[#153763] shadow-xl transition-all hover:scale-105 sm:bottom-6 ${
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
            <div className="bg-[#0E294B] px-5 py-4 flex items-center gap-3 shrink-0">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-orange/20 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-orange" />
                </div>
                <span className="absolute bottom-0 end-0 w-3 h-3 rounded-full bg-[#25D366] ring-2 ring-[#0E294B]" />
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
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]">
              <div className="flex items-start gap-2.5">
                <div className="shrink-0 w-8 h-8 rounded-full bg-[#EA6625]/15 flex items-center justify-center mt-0.5">
                  <Bot className="w-5 h-5 text-[#EA6625]" />
                </div>
                <div className="bg-white rounded-2xl rounded-ts-sm p-4 shadow-sm text-slate-600 text-sm leading-relaxed border border-slate-100">
                  {greeting}
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-1.5 mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#EA6625]" />
                  {isArabic ? 'أسئلة شائعة' : 'Frequently Asked Questions'}
                </p>
                <div className="flex flex-col items-stretch gap-2">
                  {presetFaqs.map((faq) => (
                    <button
                      key={faq.qEn}
                      onClick={() => askPreset(faq)}
                      className="text-start rounded-2xl bg-white border border-slate-200 hover:border-[#EA6625] hover:shadow-md shadow-sm px-4 py-3 text-sm font-semibold text-[#0E294B] leading-relaxed transition-all min-h-[44px] flex items-center"
                    >
                      {isArabic ? faq.qAr : faq.qEn}
                    </button>
                  ))}
                </div>
              </div>

              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed shadow-sm ${
                      msg.from === 'user'
                        ? 'bg-[#EA6625] text-white rounded-te-sm'
                        : 'bg-white text-slate-600 rounded-ts-sm border border-slate-100'
                    }`}
                  >
                    {msg.text}
                    {msg.link && (
                      <button
                        onClick={() => {
                          navigate(msg.link!.to);
                          setOpen(false);
                        }}
                        className="mt-3 flex items-center gap-1.5 w-full bg-[#EA6625] hover:bg-[#D45518] text-white text-xs font-bold px-4 py-2.5 rounded-full transition-colors"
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
                  <div className="bg-white rounded-2xl rounded-ts-sm p-4 shadow-sm border border-slate-100 flex gap-1.5">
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
              className="p-4 bg-white border-t border-slate-100 shrink-0 flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isArabic ? 'اكتب سؤالك هنا...' : 'Type your question...'
                }
                className="flex-1 bg-white border border-slate-200 focus:border-[#EA6625] rounded-full px-4 py-2.5 text-sm text-[#0E294B] placeholder:text-slate-400 focus:outline-none transition-colors"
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
