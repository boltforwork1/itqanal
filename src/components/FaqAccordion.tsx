import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export interface FaqItem {
  qEn: string;
  qAr: string;
  aEn: string;
  aAr: string;
}

export const faqs: FaqItem[] = [
  {
    qEn: 'Do you handle complete electrical and plumbing for new construction projects?',
    qAr: 'هل تنفذون أعمال الكهرباء والسباكة الكاملة لمشاريع البناء الجديدة؟',
    aEn: 'Yes. We deliver end-to-end electrical and plumbing contracting: drawings and supply, first fix and rough-in, installation, testing, and authority handover for residential and commercial projects.',
    aAr: 'نعم، ننفذ أعمال المقاولات الكهربائية والسباكة من البداية للنهاية: المخططات والتوريد، التأسيس والتمديدات، التركيب، الاختبارات، والتسليم للجهات المختصة للمشاريع السكنية والتجارية.',
  },
  {
    qEn: 'Are your installations compliant with DEWA and SEWA requirements?',
    qAr: 'هل أعمالكم مطابقة لاشتراطات ديوا وسِوة؟',
    aEn: 'Absolutely. Our electrical and plumbing systems are designed, tested, and commissioned in full compliance with DEWA (Dubai) and SEWA (Sharjah) regulations, and we manage the drawings, approvals, inspection, and handover process on your behalf.',
    aAr: 'بالتأكيد. أنظمتنا الكهربائية وأعمال السباكة لدينا مصممة ومختبرة ومفحوصة وفق اشتراطات ديوا في دبي وسِوة في الشارقة، ونتولى المخططات والاعتمادات وإجراءات الفحص والتسليم نيابة عنكم.',
  },
  {
    qEn: 'Do you provide emergency electrical and plumbing repairs?',
    qAr: 'هل تقدمون خدمات إصلاح طارئة للكهرباء والسباكة؟',
    aEn: 'Yes, our maintenance teams handle urgent electrical faults, leaks, blockages, and failures across Dubai and Sharjah with rapid response times to minimize damage and downtime.',
    aAr: 'نعم، تتعامل فرق الصيانة مع الأعطال الكهربائية الطارئة والتسريبات والانسدادات في دبي والشارقة بسرعة استجابة عالية لتقليل الأضرار والتوقف.',
  },
  {
    qEn: 'Can you take over an existing project started by another contractor?',
    qAr: 'هل يمكنكم استكمال مشروع بدأه مقاول آخر؟',
    aEn: 'We regularly assess and take over in-progress installations. We start with a full inspection and blueprint review, then correct any non-compliant work before continuing.',
    aAr: 'نقوم بانتظام بتقييم واستكمال الأعمال الجارية. نبدأ بفحص شامل ومراجعة المخططات، ثم نعالج أي أعمال غير مطابقة قبل المتابعة.',
  },
  {
    qEn: 'Do you offer maintenance contracts for villas and buildings?',
    qAr: 'هل تقدمون عقود صيانة للفلل والمباني؟',
    aEn: 'Yes. We offer annual preventive maintenance contracts covering scheduled electrical and plumbing inspections, panel and pressure checks, and priority repair response for property owners and facility managers.',
    aAr: 'نعم، نقدم عقود صيانة وقائية سنوية تشمل الفحوصات الدورية للكهرباء والسباكة وفحص اللوحات والضغط وأولوية الاستجابة للإصلاحات للمالكين وشركات إدارة المرافق.',
  },
  {
    qEn: 'Which areas do you serve?',
    qAr: 'ما هي المناطق التي تغطونها؟',
    aEn: 'We operate across Dubai and Sharjah emirates, covering residential villas, commercial towers, retail spaces, and industrial facilities in both emirates.',
    aAr: 'نعمل في إمارتَي دبي والشارقة، ونغطي الفلل السكنية والأبراج التجارية والمتاجر والمنشآت الصناعية في الإماريتين.',
  },
];

export default function FaqAccordion() {
  const { isArabic } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div
            key={faq.qEn}
            className={`bg-[#173B69]/80 backdrop-blur-md rounded-2xl border transition-all ${
              isOpen ? 'border-[#EA6625]/60 shadow-xl' : 'border-white/15 shadow-lg'
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 p-6 text-start"
              aria-expanded={isOpen}
            >
              <span className="text-lg font-bold text-white">
                {isArabic ? faq.qAr : faq.qEn}
              </span>
              <span
                className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
                  isOpen ? 'bg-[#EA6625] text-white rotate-45' : 'bg-white/10 text-white'
                }`}
              >
                <Plus className="w-5 h-5" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-slate-200 leading-relaxed">
                    {isArabic ? faq.aAr : faq.aEn}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
