import { useState, useEffect, useRef } from 'react';
import { SectionLabel } from './Features';

const CodeTerminal = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [typed, setTyped] = useState(0);
  const lines = [
    [['comment', '// \u0e40\u0e23\u0e34\u0e48\u0e21 workflow \u0e2d\u0e31\u0e15\u0e42\u0e19\u0e21\u0e31\u0e15\u0e34']],
    [['kw', 'const'], ['def', ' flow = '], ['kw', 'await'], ['def', ' synflow.run({']],
    [['def', '  trigger: '], ['str', "'new_order'"], ['def', ',']],
    [['def', '  actions: ['], ['str', "'notify_team'"], ['def', ', '], ['str', "'update_inventory'"], ['def', '],']],
    [['def', '  ai_decide: '], ['kw', 'true'], ['def', ',']],
    [['def', '})']],
    [['comment', '// \u2713 Workflow completed in 1.2s']],
  ];
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.3 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(i);
      if (i >= lines.length) clearInterval(id);
    }, 180);
    return () => clearInterval(id);
  }, [visible]);
  const colorOf = (k) => ({
    kw: '#FF6228', str: '#98D8A0', comment: '#6B7280', def: '#F5F4F0'
  }[k]);
  return (
    <div ref={ref} className="rounded-lg overflow-hidden border border-[#333] bg-[#1C1C1E] shadow-2xl">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#2A2A2A]">
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]"></span>
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]"></span>
        <span className="w-3 h-3 rounded-full bg-[#28C840]"></span>
        <span className="ml-3 text-[12px] font-mono text-[#9CA3AF]">workflow.js</span>
      </div>
      <pre className="p-5 md:p-6 text-[12px] md:text-[13px] font-mono leading-[1.7] text-[#F5F4F0] overflow-x-auto">
        {lines.slice(0, typed).map((line, li) => (
          <div key={li} className="flex">
            <span className="hidden md:inline-block w-8 text-[#3a3a3a] select-none">{li + 1}</span>
            <span>
              {line.map(([k, t], i) => <span key={i} style={{ color: colorOf(k) }}>{t}</span>)}
              {li === typed - 1 && typed < lines.length && <span className="cursor-blink" style={{color:'#FF6228'}}>{'\u258d'}</span>}
            </span>
          </div>
        ))}
      </pre>
    </div>
  );
};

export default function CodeSection({ t }) {
  return (
    <section className="py-16 md:py-28 bg-[#F3F4F6] dark:bg-[#141414] border-y border-[#E5E5E5] dark:border-[#2A2A2A]">
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <SectionLabel>{t('code.label')}</SectionLabel>
          <h2 className="text-[32px] md:text-[48px] font-black tracking-[-0.02em] text-[#0D0D0D] dark:text-[#F5F4F0] leading-[1.1] mb-5">
            {t('code.title')}<br/>
            <span className="text-[#FF6228]">{t('code.title2')}</span>
          </h2>
          <p className="text-[16px] text-[#6B7280] dark:text-[#9CA3AF] leading-[1.65] mb-6 max-w-md">{t('code.desc')}</p>
          <a href="#" className="inline-flex items-center text-[14px] font-semibold text-[#FF6228] hover:underline">{t('code.link')}</a>
        </div>
        <div>
          <CodeTerminal />
        </div>
      </div>
    </section>
  );
}
