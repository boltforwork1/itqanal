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
    qEn: 'Do you handle complete plumbing for new construction projects?',
    qAr: 'هل تنفذون أعمال السباكة الكاملة لمشاريع البناء الجديدة؟',
    aEn: 'Yes. We deliver end-to-end plumbing contracting: network design, supply, rough-in, fixture installation, pressure testing, and authority handover for residential and commercial projects.',
    aAr: 'نعم، ننفذ أعمال السباكة من البداية للنهاية: تصميم الشبكات، التوريد، التمديدات، تركيب الأطقم، اختبارات الضغط، والتسليم للجهات المختصة للمشاريع السكنية والتجارية.',
  },
  {
    qEn: 'Are your installations compliant with DEWA and SEWA requirements?',
    qAr: 'هل أعمالكم مطابقة لاشتراطات ديوا وسِوة؟',
    aEn: 'Absolutely. All our systems are designed, tested, and commissioned in full compliance with DEWA (Dubai) and SEWA (Sharjah) regulations, and we manage the inspection and handover process on your behalf.',
    aAr: 'بالتأكيد. جميع أنظمتنا مصممة ومختبرة ومفحوصة وفق اشتراطات هيئة كهرباء وموارد المياه بدبي (ديوا) وهيئة المياه والكهرباء بالشارقة (سِوة)، ونتولى إجراءات الفحص والتسليم نيابة عنكم.',
  },
  {
    qEn: 'Do you provide emergency plumbing repairs?',
    qAr: 'هل تقدمون خدمات إصلاح طارئة؟',
    aEn: 'Yes, our maintenance teams handle urgent leaks, blockages, and failures across Dubai and Sharjah with rapid response times to minimize damage and downtime.',
    aAr: 'نعم، تتعامل فرق الصيانة مع التسريبات والانسدادات والأعطال الطارئة في دبي والشارقة بسرعة استجابة عالية لتقليل الأضرار والتوقف.',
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
    aEn: 'Yes. We offer annual preventive maintenance contracts covering scheduled inspections, pressure checks, and priority repair response for property owners and facility managers.',
    aAr: 'نعم، نقدم عقود صيانة وقائية سنوية تشمل الفحوصات الدورية وفحوصات الضغط وأولوية الاستجابة للإصلاحات للمالكين وشركات إدارة المرافق.',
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
            className={`bg-white rounded-2xl border transition-colors ${
              isOpen ? 'border-orange shadow-md' : 'border-navy/10'
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 p-6 text-start"
              aria-expanded={isOpen}
            >
              <span className="text-lg font-bold text-navy">
                {isArabic ? faq.qAr : faq.qEn}
              </span>
              <span
                className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
                  isOpen ? 'bg-orange text-white rotate-45' : 'bg-navy/5 text-navy'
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
                  <p className="px-6 pb-6 text-navy/70 leading-relaxed">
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
