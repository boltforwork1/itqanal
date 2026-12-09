import BlurReveal from '@/components/BlurReveal';
import AnimatedCounter from '@/components/AnimatedCounter';
import { useLanguage } from '@/context/LanguageContext';

const stats = [
  { target: 37, prefix: '+', suffix: '', labelEn: 'Completed Projects', labelAr: 'مشروع منفذ' },
  { target: 12, prefix: '', suffix: '', labelEn: 'Years of Practical Experience', labelAr: 'سنة خبرة عملية' },
  { target: 24, prefix: '', suffix: '', labelEn: 'Team Members', labelAr: 'فرداً ضمن فريق العمل' },
  { target: 99, prefix: '', suffix: '%', labelEn: 'Quality Standards Compliance', labelAr: 'الالتزام بمعايير الجودة' },
  { target: 35, prefix: '+', suffix: '', labelEn: 'Clients & Partners', labelAr: 'عميلاً وشريكاً' },
  { target: 2, prefix: '', suffix: '', padStart: 2, labelEn: 'Emirates Covered: Dubai & Sharjah', labelAr: 'إمارتان ضمن نطاق أعمالنا' },
];

export default function StatsBanner() {
  const { isArabic } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-[#09182B] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern-dark" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BlurReveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#EA6625] font-bold uppercase tracking-widest text-sm">
              {isArabic ? 'أرقامنا تتحدث' : 'Our Impact'}
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white text-balance">
              {isArabic ? 'إنجازاتنا بالأرقام' : 'Numbers That Speak'}
            </h2>
          </div>
        </BlurReveal>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center mt-12">
          {stats.map((stat) => (
            <BlurReveal key={stat.labelEn} delay={0.05}>
              <div className="text-4xl md:text-5xl font-extrabold text-[#EA6625]">
                <AnimatedCounter
                  target={stat.target}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  padStart={stat.padStart}
                />
              </div>
              <p className="mt-2 text-slate-300 text-sm font-medium uppercase tracking-wide">
                {isArabic ? stat.labelAr : stat.labelEn}
              </p>
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
