import { useState, useEffect, useRef } from 'react';

const FeatureIcon = ({ kind }) => {
  const stroke = "#FF6228";
  const sw = 1.5;
  if (kind === 'a') return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <path d="M13 2 L4 14 H11 L10 22 L20 9 H13 Z" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
    </svg>
  );
  if (kind === 'b') return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="5" rx="8" ry="3" stroke={stroke} strokeWidth={sw} />
      <path d="M4 5 V12 C4 13.66 7.58 15 12 15 C16.42 15 20 13.66 20 12 V5" stroke={stroke} strokeWidth={sw} />
      <path d="M4 12 V19 C4 20.66 7.58 22 12 22 C16.42 22 20 20.66 20 19 V12" stroke={stroke} strokeWidth={sw} />
      <path d="M9 9 L7 11 L9 13 M15 9 L17 11 L15 13" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (kind === 'c') return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <rect x="6" y="6" width="12" height="12" rx="1.5" stroke={stroke} strokeWidth={sw} />
      <path d="M9 3 V6 M12 3 V6 M15 3 V6 M9 18 V21 M12 18 V21 M15 18 V21 M3 9 H6 M3 12 H6 M3 15 H6 M18 9 H21 M18 12 H21 M18 15 H21" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
      <circle cx="10" cy="10" r="1.2" fill={stroke} />
      <circle cx="14" cy="14" r="1.2" fill={stroke} />
      <path d="M10 10 L14 14" stroke={stroke} strokeWidth={sw} />
    </svg>
  );
  if (kind === 'd') return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <path d="M3 21 H21" stroke={stroke} strokeWidth={sw} strokeLinecap="round" />
      <rect x="5" y="13" width="3" height="6" stroke={stroke} strokeWidth={sw} />
      <rect x="10.5" y="9" width="3" height="10" stroke={stroke} strokeWidth={sw} />
      <rect x="16" y="5" width="3" height="14" stroke={stroke} strokeWidth={sw} />
    </svg>
  );
  return null;
};

const SectionLabel = ({ children }) => (
  <div className="flex items-center gap-3 mb-5">
    <span className="w-6 h-px bg-[#FF6228]"></span>
    <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#FF6228]">{children}</span>
  </div>
);

const FeatureCell = ({ kind, tag, title, desc, index }) => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.2 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  const isLeftCol = index % 2 === 0;
  const isTopRow = index < 2;
  return (
    <div
      ref={ref}
      className={`group relative p-7 md:p-10 border-b md:border-b-0 border-[#E5E5E5] dark:border-[#2A2A2A] transition-all duration-500
        ${isLeftCol ? 'md:border-r md:border-[#E5E5E5] md:dark:border-[#2A2A2A]' : ''}
        ${isTopRow ? 'md:border-b md:border-[#E5E5E5] md:dark:border-[#2A2A2A]' : ''}
        ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-dashed border-[#FF6228]/40 group-hover:animate-slow-spin"></div>
          <div className="text-[#FF6228]"><FeatureIcon kind={kind} /></div>
        </div>
        <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#FF6228]">{tag}</span>
      </div>
      <h3 className="text-[22px] md:text-[26px] font-bold text-[#0D0D0D] dark:text-[#F5F4F0] mb-3 tracking-tight">{title}</h3>
      <p className="text-[15px] text-[#6B7280] dark:text-[#9CA3AF] leading-[1.65] max-w-md">{desc}</p>
    </div>
  );
};

export { SectionLabel };

export default function Features({ t }) {
  const cells = [
    { kind: 'a', tag: t('features.a.tag'), title: t('features.a.title'), desc: t('features.a.desc') },
    { kind: 'b', tag: t('features.b.tag'), title: t('features.b.title'), desc: t('features.b.desc') },
    { kind: 'c', tag: t('features.c.tag'), title: t('features.c.title'), desc: t('features.c.desc') },
    { kind: 'd', tag: t('features.d.tag'), title: t('features.d.title'), desc: t('features.d.desc') },
  ];
  return (
    <section className="py-16 md:py-28 relative">
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
        <SectionLabel>{t('features.label')}</SectionLabel>
        <h2 className="text-[32px] md:text-[52px] font-black tracking-[-0.025em] text-[#0D0D0D] dark:text-[#F5F4F0] mb-12 md:mb-16 max-w-2xl">
          The platform behind <span className="text-[#FF6228]">every workflow</span>.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#E5E5E5] dark:border-[#2A2A2A] bg-transparent">
          {cells.map((c, i) => (
            <FeatureCell key={i} {...c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
