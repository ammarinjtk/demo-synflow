import { useState, useEffect, useRef } from 'react';
import { SectionLabel } from './Features';

const HowItWorksDiagram = ({ t }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.2 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  const steps = [
    [t('hiw.s1.title'), t('hiw.s1.desc')],
    [t('hiw.s2.title'), t('hiw.s2.desc')],
    [t('hiw.s3.title'), t('hiw.s3.desc')],
  ];
  return (
    <div ref={ref} className="relative">
      {/* desktop horizontal */}
      <div className="hidden md:grid grid-cols-3 gap-6 relative">
        <div className="absolute top-5 left-[16.66%] right-[16.66%] h-[2px] hiw-line" style={inView ? {'--draw': 1} : {'--draw': 0}}></div>
        {steps.map(([title, desc], i) => (
          <div key={i} className="relative text-left" style={{ transitionDelay: `${i * 200}ms` }}>
            <div className={`w-10 h-10 rounded-full bg-[#FF6228] text-white font-bold flex items-center justify-center text-[16px] mb-5 transition-all duration-500 ${inView ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`} style={{transitionDelay: `${i * 200}ms`}}>{i + 1}</div>
            <h4 className={`text-[16px] md:text-[18px] font-semibold mb-2 text-[#0D0D0D] dark:text-[#F5F4F0] transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`} style={{transitionDelay: `${i * 200 + 100}ms`}}>{title}</h4>
            <p className={`text-[14px] text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`} style={{transitionDelay: `${i * 200 + 200}ms`}}>{desc}</p>
          </div>
        ))}
      </div>
      {/* mobile vertical */}
      <div className="md:hidden space-y-6 relative">
        <div className="absolute left-5 top-5 bottom-5 w-px border-l-2 border-dashed border-[#FF6228]/40"></div>
        {steps.map(([title, desc], i) => (
          <div key={i} className="flex gap-5 relative">
            <div className="w-10 h-10 rounded-full bg-[#FF6228] text-white font-bold flex items-center justify-center text-[16px] shrink-0 z-10">{i + 1}</div>
            <div>
              <h4 className="text-[18px] font-semibold mb-1 text-[#0D0D0D] dark:text-[#F5F4F0]">{title}</h4>
              <p className="text-[14px] text-[#6B7280] dark:text-[#9CA3AF] leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function HowItWorks({ t }) {
  return (
    <section className="py-16 md:py-28">
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
        <SectionLabel>{t('hiw.label')}</SectionLabel>
        <h2 className="text-[32px] md:text-[52px] font-black tracking-[-0.025em] text-[#0D0D0D] dark:text-[#F5F4F0] mb-14 max-w-2xl">{t('hiw.title')}</h2>
        <HowItWorksDiagram t={t} />
      </div>
    </section>
  );
}
