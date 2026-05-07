import { useState, useEffect, useRef } from 'react';
import { m } from 'framer-motion';

const Sparkle = ({ className = '', size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className}>
    <path d="M8 1 L8 15 M1 8 L15 8" stroke="#FF6228" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const HeroMockup = ({ lang }) => {
  const isThaiAI = lang === 'th' ? 'AI \u0e1b\u0e23\u0e30\u0e21\u0e27\u0e25\u0e1c\u0e25' : 'AI Processing';
  const node1 = lang === 'th' ? '\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e40\u0e02\u0e49\u0e32' : 'Input Data';
  const node3 = lang === 'th' ? '\u0e2a\u0e48\u0e07\u0e2d\u0e35\u0e40\u0e21\u0e25' : 'Send Email';
  const node4 = lang === 'th' ? '\u0e2d\u0e31\u0e1b\u0e40\u0e14\u0e15 CRM' : 'Update CRM';

  return (
    <div className="hero-mockup-frame relative">
      <div className="rounded-t-lg border border-b-0 border-[#2A2A2A] bg-[#1c1c1e] px-3 py-2.5 flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]"></span>
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]"></span>
        <span className="w-3 h-3 rounded-full bg-[#28C840]"></span>
        <div className="ml-3 flex-1 max-w-xs mx-auto bg-[#2a2a2a] rounded text-[11px] text-[#9CA3AF] px-3 py-1 font-mono text-center">
          app.synflow.io/workflows/run-2847
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-[#28C840] font-mono">
          <span className="relative flex">
            <span className="absolute inline-flex h-2 w-2 rounded-full bg-[#28C840] opacity-75 animate-ping-soft"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#28C840]"></span>
          </span>
          LIVE
        </div>
      </div>
      <div className="rounded-b-lg border border-[#2A2A2A] bg-[#0f0f10] overflow-hidden">
        <svg viewBox="0 0 720 420" className="w-full h-auto block" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#FF6228" />
            </marker>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* sidebar */}
          <rect x="0" y="0" width="160" height="420" fill="#141416" />
          <rect x="14" y="18" width="80" height="8" rx="2" fill="#2a2a2a" />
          <rect x="14" y="50" width="132" height="32" rx="4" fill="#1f1f22" />
          <circle cx="28" cy="66" r="4" fill="#FF6228" />
          <rect x="40" y="60" width="80" height="4" rx="1" fill="#3a3a3a" />
          <rect x="40" y="68" width="50" height="3" rx="1" fill="#2a2a2a" />
          <rect x="14" y="92" width="132" height="32" rx="4" fill="#181819" />
          <circle cx="28" cy="108" r="4" fill="#3a3a3a" />
          <rect x="40" y="102" width="74" height="4" rx="1" fill="#2a2a2a" />
          <rect x="40" y="110" width="40" height="3" rx="1" fill="#222" />
          <rect x="14" y="134" width="132" height="32" rx="4" fill="#181819" />
          <circle cx="28" cy="150" r="4" fill="#3a3a3a" />
          <rect x="40" y="144" width="60" height="4" rx="1" fill="#2a2a2a" />
          <rect x="40" y="152" width="46" height="3" rx="1" fill="#222" />

          {/* canvas grid */}
          <g opacity="0.5">
            {Array.from({length: 14}).map((_, i) =>
              Array.from({length: 8}).map((_, j) => (
                <circle key={`${i}-${j}`} cx={180 + i*38} cy={40 + j*44} r="1" fill="#2a2a2a" />
              ))
            )}
          </g>

          {/* connecting paths */}
          <path id="path1" d="M 280 110 L 360 110" stroke="#FF6228" strokeWidth="1.5" strokeDasharray="4 4" fill="none" markerEnd="url(#arrow)" opacity="0.7" />
          <path id="path2" d="M 460 110 L 540 70" stroke="#FF6228" strokeWidth="1.5" strokeDasharray="4 4" fill="none" markerEnd="url(#arrow)" opacity="0.7" />
          <path id="path3" d="M 460 110 L 540 150" stroke="#FF6228" strokeWidth="1.5" strokeDasharray="4 4" fill="none" markerEnd="url(#arrow)" opacity="0.7" />

          {/* node 1 - input */}
          <g>
            <rect x="200" y="90" width="80" height="40" rx="6" fill="#1f1f22" stroke="#2a2a2a" />
            <circle cx="216" cy="110" r="3" fill="#9CA3AF" />
            <text x="226" y="114" fontSize="11" fill="#F5F4F0" fontFamily="Inter, sans-serif" fontWeight="500">{node1}</text>
            <circle cx="240" cy="110" r="0" fill="none" stroke="#FF6228" strokeWidth="2" opacity="0">
              <animate attributeName="r" values="0;26;0" dur="4s" repeatCount="indefinite" begin="0s" />
              <animate attributeName="opacity" values="0.7;0;0" dur="4s" repeatCount="indefinite" begin="0s" />
            </circle>
          </g>

          {/* node 2 - AI active */}
          <g>
            <circle cx="420" cy="110" r="0" fill="none" stroke="#FF6228" strokeWidth="2" opacity="0">
              <animate attributeName="r" values="0;0;30;42;42" dur="4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;0;1;0;0" dur="4s" repeatCount="indefinite" />
            </circle>
            <rect x="370" y="90" width="90" height="40" rx="6" fill="#FF6228" stroke="#FF6228" filter="url(#glow)">
              <animate attributeName="opacity" values="0.6;0.6;1;1;0.6" dur="4s" repeatCount="indefinite" />
            </rect>
            <text x="385" y="114" fontSize="11" fill="#fff" fontFamily="Inter, sans-serif" fontWeight="600">{isThaiAI}</text>
            <circle cx="415" cy="110" r="22" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="20 80" opacity="0.5">
              <animateTransform attributeName="transform" type="rotate" from="0 415 110" to="360 415 110" dur="3s" repeatCount="indefinite" />
            </circle>
          </g>

          {/* node 3 - email */}
          <g>
            <rect x="540" y="50" width="86" height="40" rx="6" fill="#1f1f22" stroke="#2a2a2a" />
            <circle cx="556" cy="70" r="3" fill="#9CA3AF" />
            <text x="566" y="74" fontSize="11" fill="#F5F4F0" fontFamily="Inter, sans-serif" fontWeight="500">{node3}</text>
          </g>

          {/* node 4 - CRM */}
          <g>
            <rect x="540" y="130" width="86" height="40" rx="6" fill="#1f1f22" stroke="#2a2a2a" />
            <circle cx="556" cy="150" r="3" fill="#9CA3AF" />
            <text x="566" y="154" fontSize="11" fill="#F5F4F0" fontFamily="Inter, sans-serif" fontWeight="500">{node4}</text>
          </g>

          {/* traveling packet 1: input -> AI */}
          <circle r="4" fill="#FF6228" opacity="0">
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.2;0.4;0.41" dur="4s" repeatCount="indefinite" />
            <animateMotion dur="4s" repeatCount="indefinite" begin="0s"
              keyPoints="0;0;1;1" keyTimes="0;0.2;0.4;1" calcMode="linear">
              <mpath href="#path1" />
            </animateMotion>
          </circle>

          {/* traveling packet 2: AI -> email */}
          <circle r="4" fill="#FF6228" opacity="0">
            <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.55;0.6;0.78;0.8" dur="4s" repeatCount="indefinite" />
            <animateMotion dur="4s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.55;0.78;1" calcMode="linear">
              <mpath href="#path2" />
            </animateMotion>
          </circle>

          {/* traveling packet 3: AI -> CRM */}
          <circle r="4" fill="#FF6228" opacity="0">
            <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.55;0.6;0.78;0.8" dur="4s" repeatCount="indefinite" />
            <animateMotion dur="4s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.55;0.78;1" calcMode="linear">
              <mpath href="#path3" />
            </animateMotion>
          </circle>

          {/* mini chart */}
          <g transform="translate(180, 220)">
            <rect width="220" height="170" rx="6" fill="#141416" stroke="#222" />
            <text x="14" y="20" fontSize="9" fill="#6B7280" fontFamily="JetBrains Mono, monospace" letterSpacing="1">EXECUTIONS / 24H</text>
            <polyline points="14,140 40,120 66,128 92,100 118,90 144,72 170,80 196,50" fill="none" stroke="#FF6228" strokeWidth="1.5" />
            <polyline points="14,140 40,120 66,128 92,100 118,90 144,72 170,80 196,50 196,160 14,160" fill="#FF6228" opacity="0.08" />
            {[0,1,2,3,4,5,6,7].map(i => (
              <circle key={i} cx={14 + i*26} cy={[140,120,128,100,90,72,80,50][i]} r="2" fill="#FF6228" />
            ))}
          </g>

          {/* logs panel */}
          <g transform="translate(420, 220)">
            <rect width="280" height="170" rx="6" fill="#141416" stroke="#222" />
            <text x="14" y="20" fontSize="9" fill="#6B7280" fontFamily="JetBrains Mono, monospace" letterSpacing="1">LIVE LOGS</text>
            {[
              ['00:02', '\u2713', 'trigger.fired', '#28C840'],
              ['00:02', '\u2192', 'ai.context.read', '#FF6228'],
              ['00:03', '\u2192', 'mail.send', '#9CA3AF'],
              ['00:03', '\u2192', 'crm.update', '#9CA3AF'],
              ['00:04', '\u2713', 'completed.1.2s', '#28C840'],
            ].map(([t, sym, msg, c], i) => (
              <g key={i} transform={`translate(0, ${36 + i*22})`}>
                <text x="14" y="0" fontSize="10" fill="#6B7280" fontFamily="JetBrains Mono, monospace">{t}</text>
                <text x="56" y="0" fontSize="10" fill={c} fontFamily="JetBrains Mono, monospace">{sym}</text>
                <text x="74" y="0" fontSize="10" fill="#cfcfcf" fontFamily="JetBrains Mono, monospace">{msg}</text>
              </g>
            ))}
          </g>

          {/* status bar bottom */}
          <g>
            <text x="180" y="410" fontSize="11" fontFamily="JetBrains Mono, monospace">
              <tspan fill="#28C840">{'\u2713'}</tspan>
              <tspan fill="#9CA3AF" dx="6">Last run: 2s ago · 1.2s avg</tspan>
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};

export default function Hero({ t, lang }) {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const mockY = Math.max(-80, -scroll * 0.13);
  const bgY = Math.max(-30, -scroll * 0.05);

  return (
    <section className="relative overflow-hidden pt-12 md:pt-20 pb-16 md:pb-28">
      <div className="absolute inset-0 dot-grid pointer-events-none" style={{ transform: `translateY(${bgY}px)` }}></div>

      {/* corner brackets */}
      <span className="hidden md:block absolute left-6 top-24 text-[10px] font-mono tracking-widest text-[#9CA3AF] dark:text-[#6B7280]">[ 200 OK ]</span>
      <span className="hidden md:block absolute right-6 top-24 text-[10px] font-mono tracking-widest text-[#9CA3AF] dark:text-[#6B7280]">[ WORKFLOW ]</span>
      <span className="hidden md:block absolute left-6 bottom-12 text-[10px] font-mono tracking-widest text-[#9CA3AF] dark:text-[#6B7280]">[ AI ]</span>
      <span className="hidden md:block absolute right-6 bottom-12 text-[10px] font-mono tracking-widest text-[#9CA3AF] dark:text-[#6B7280]">[ SYNC ]</span>

      {/* sparkles */}
      <span className="hidden md:block absolute top-32 left-[12%]" style={{ transform: `translateY(${-scroll * 0.05}px)` }}><Sparkle /></span>
      <span className="hidden md:block absolute top-44 right-[10%]" style={{ transform: `translateY(${-scroll * 0.1}px)` }}><Sparkle /></span>
      <span className="hidden md:block absolute bottom-40 left-[18%]" style={{ transform: `translateY(${scroll * 0.04}px)` }}><Sparkle /></span>
      <span className="hidden md:block absolute bottom-24 right-[20%]" style={{ transform: `translateY(${-scroll * 0.06}px)` }}><Sparkle /></span>

      <div className="relative max-w-screen-xl mx-auto px-5 lg:px-8 text-center">
        <div className="anim-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#FF6228] bg-[#FFF1EB] dark:bg-[#2A1200] border border-[#FF6228]/25 rounded-full px-3.5 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6228]"></span>
            {t('hero.badge')}
          </span>
        </div>

        <h1 className="text-[36px] sm:text-[48px] md:text-[64px] lg:text-[76px] font-black leading-[1.05] tracking-[-0.025em] text-[#0D0D0D] dark:text-[#F5F4F0] mb-6 max-w-4xl mx-auto">
          <span className="block anim-fade-up" style={{ animationDelay: '0.2s' }}>{t('hero.h1a')}</span>
          <span className="block text-[#FF6228] anim-fade-up" style={{ animationDelay: '0.35s' }}>{t('hero.h1b')}</span>
        </h1>

        <p className="text-[16px] md:text-[19px] text-[#6B7280] dark:text-[#9CA3AF] max-w-2xl mx-auto mb-9 leading-[1.65] anim-fade-up" style={{ animationDelay: '0.45s' }}>
          {t('hero.sub')}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-5 anim-fade-up" style={{ animationDelay: '0.55s' }}>
          <m.a
            href="#"
            className="btn-primary group"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="relative z-10">{t('hero.cta1')}</span>
            <span className="shimmer"></span>
          </m.a>
          <a href="#" className="btn-ghost">{t('hero.cta2')}</a>
        </div>

        <p className="text-[12px] text-[#9CA3AF] dark:text-[#6B7280] anim-fade-in" style={{ animationDelay: '0.7s' }}>{t('hero.trust')}</p>

        <div className="mt-14 md:mt-20 anim-mockup-in mockup-tilt" style={{ animationDelay: '0.4s', transform: `translateY(${mockY}px)` }}>
          <div className="hero-tilt-inner">
            <HeroMockup lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
