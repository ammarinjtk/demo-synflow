import { useState, useEffect, useRef } from 'react';
import { SectionLabel } from './Features';

const useCountUp = (target, inView) => {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf, start;
    const duration = 1400;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, inView]);
  return v;
};

const Bar = ({ name, target, orange, delay, inView }) => {
  const v = useCountUp(target, inView);
  return (
    <div className="flex items-center gap-4">
      <div className={`w-32 text-[13px] ${orange ? 'font-bold text-[#0D0D0D] dark:text-[#F5F4F0]' : 'text-[#6B7280] dark:text-[#9CA3AF]'}`}>{name}</div>
      <div className="flex-1 h-6 rounded-full bg-[#F3F4F6] dark:bg-[#2A2A2A] overflow-hidden">
        <div
          className={`h-full rounded-full ${orange ? 'bg-[#FF6228]' : 'bg-[#D1D5DB] dark:bg-[#3A3A3A]'}`}
          style={{
            width: inView ? `${target}%` : '0%',
            transition: `width 1.4s cubic-bezier(0.22,1,0.36,1) ${delay}ms`
          }}
        />
      </div>
      <div className={`w-12 text-right text-[13px] font-bold tabular-nums ${orange ? 'text-[#FF6228]' : 'text-[#6B7280] dark:text-[#9CA3AF]'}`}>{v.toFixed(0)}%</div>
    </div>
  );
};

const ReliabilityBars = () => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.3 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  const bars = [
    { name: 'Synflow', target: 96, orange: true, delay: 100 },
    { name: 'Legacy System', target: 61, orange: false, delay: 300 },
    { name: 'Manual Work', target: 38, orange: false, delay: 500 },
  ];
  return (
    <div ref={ref} className="space-y-5">
      {bars.map((b, i) => <Bar key={i} {...b} inView={inView} />)}
    </div>
  );
};

const LatencyTable = () => {
  const rows = [
    ['workflow/send-email', '0.8s'],
    ['workflow/update-crm', '1.1s'],
    ['workflow/notify-line', '0.6s'],
    ['workflow/generate-report', '1.9s'],
  ];
  return (
    <div className="font-mono text-[13px] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-md overflow-hidden">
      <div className="flex bg-[#F3F4F6] dark:bg-[#141414] px-4 py-2.5 text-[11px] uppercase tracking-widest text-[#6B7280] dark:text-[#9CA3AF]">
        <span className="flex-1">Path</span>
        <span className="w-24 text-right">Execute</span>
      </div>
      {rows.map(([p, t], i) => (
        <div key={i} className="flex px-4 py-3 border-t border-[#E5E5E5] dark:border-[#2A2A2A] text-[#0D0D0D] dark:text-[#F5F4F0]">
          <span className="flex-1 truncate">{p}</span>
          <span className="w-24 text-right text-[#FF6228] font-semibold tabular-nums">{t}</span>
        </div>
      ))}
    </div>
  );
};

export default function Reliability({ t }) {
  return (
    <section className="py-16 md:py-28 bg-[#F3F4F6] dark:bg-[#141414] border-y border-[#E5E5E5] dark:border-[#2A2A2A]">
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
        <SectionLabel>{t('reliability.label')}</SectionLabel>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <div>
            <h3 className="text-[28px] md:text-[40px] font-black tracking-[-0.02em] text-[#0D0D0D] dark:text-[#F5F4F0] mb-4 leading-tight">{t('reliability.l.title')}</h3>
            <p className="text-[15px] text-[#6B7280] dark:text-[#9CA3AF] leading-[1.65] mb-7 max-w-md">{t('reliability.l.desc')}</p>
            <a href="#" className="text-[14px] font-semibold text-[#FF6228] hover:underline">{t('reliability.l.link')}</a>
            <div className="mt-10"><ReliabilityBars /></div>
          </div>
          <div className="md:border-l md:pl-12 border-[#E5E5E5] dark:border-[#2A2A2A]">
            <h3 className="text-[28px] md:text-[40px] font-black tracking-[-0.02em] text-[#0D0D0D] dark:text-[#F5F4F0] mb-4 leading-tight">{t('reliability.r.title')}</h3>
            <p className="text-[15px] text-[#6B7280] dark:text-[#9CA3AF] leading-[1.65] mb-8 max-w-md">{t('reliability.r.desc')}</p>
            <LatencyTable />
          </div>
        </div>
      </div>
    </section>
  );
}
