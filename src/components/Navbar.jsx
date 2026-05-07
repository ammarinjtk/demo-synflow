import { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';

const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const HamburgerIcon = ({ open }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    {open
      ? <><path d="M18 6L6 18"/><path d="M6 6l12 12"/></>
      : <><path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/></>
    }
  </svg>
);

const Logo = ({ wordmarkClass = '' }) => (
  <div className="flex items-center gap-2.5">
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <defs>
        <marker id="logo-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.5" markerHeight="3.5" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#FF6228" />
        </marker>
      </defs>
      <path d="M 25 8 C 22 4, 14 4, 10 7 C 6 10, 6 14, 11 15.5"
        stroke="#FF6228" strokeWidth="2.6" strokeLinecap="round" fill="none" markerEnd="url(#logo-arr)" />
      <path d="M 7 24 C 10 28, 18 28, 22 25 C 26 22, 26 18, 21 16.5"
        stroke="#FF6228" strokeWidth="2.6" strokeLinecap="round" fill="none" markerEnd="url(#logo-arr)" />
    </svg>
    <span className={`text-[18px] font-black tracking-tight ${wordmarkClass}`}>Synflow</span>
  </div>
);

const LangSwitcher = ({ lang, setLang }) => (
  <div className="relative inline-flex items-center bg-[#F3F4F6] dark:bg-[#1A1A1A] rounded-md p-0.5 border border-[#E5E5E5] dark:border-[#2A2A2A]">
    {['en', 'th'].map(l => (
      <button key={l} onClick={() => setLang(l)} className={`relative z-10 text-[12px] font-semibold px-2.5 py-1 rounded transition-colors ${lang === l ? 'text-white' : 'text-[#6B7280] dark:text-[#9CA3AF]'}`}>
        {lang === l && (
          <m.span
            layoutId="langPill"
            className="absolute inset-0 bg-[#FF6228] rounded lang-pill"
            style={{ zIndex: -1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          />
        )}
        {l === 'en' ? 'EN' : 'TH'}
      </button>
    ))}
  </div>
);

export { Logo };

export default function Navbar({ t, theme, toggleTheme, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['products', 'docs', 'pricing', 'blog'];

  return (
    <m.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${scrolled ? 'bg-[#F8F7F4]/85 dark:bg-[#0D0D0D]/85 backdrop-blur-md border-[#E5E5E5] dark:border-[#2A2A2A]' : 'bg-transparent border-transparent'}`}
    >
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
        <Logo wordmarkClass="text-[#0D0D0D] dark:text-[#F5F4F0]" />

        <nav className="hidden lg:flex items-center gap-8 text-[14px] font-medium text-[#6B7280] dark:text-[#9CA3AF]">
          {links.map(l => (
            <a key={l} href="#" className="nav-link relative hover:text-[#0D0D0D] dark:hover:text-[#F5F4F0] transition-colors">
              {t(`nav.${l}`)}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="#" className="flex items-center gap-1.5 text-[13px] font-medium text-[#6B7280] dark:text-[#9CA3AF] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-md px-2.5 py-1 hover:bg-white dark:hover:bg-[#1A1A1A] transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.3.8 1 .8 2.1v3.1c0 .3.2.7.8.6A12 12 0 0 0 12 .3z"/></svg>
            {t('nav.github')}
          </a>
          <LangSwitcher lang={lang} setLang={setLang} />
          <button onClick={toggleTheme} className="relative text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#0D0D0D] dark:hover:text-[#F5F4F0] transition-colors p-1.5 rounded-md" aria-label="theme">
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <m.span key="sun" initial={{ opacity: 0, rotate: -180 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 180 }} transition={{ duration: 0.3 }}>
                  <SunIcon />
                </m.span>
              ) : (
                <m.span key="moon" initial={{ opacity: 0, rotate: 180 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -180 }} transition={{ duration: 0.3 }}>
                  <MoonIcon />
                </m.span>
              )}
            </AnimatePresence>
          </button>
          <a href="#" className="text-[13px] font-medium text-[#0D0D0D] dark:text-[#F5F4F0] px-3 py-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5 transition-colors">{t('nav.signin')}</a>
          <a href="#" className="text-[13px] font-semibold bg-[#0D0D0D] dark:bg-[#F5F4F0] text-white dark:text-[#0D0D0D] px-3.5 py-1.5 rounded-md hover:opacity-90 transition-opacity">{t('nav.start')}</a>
        </div>

        <button onClick={() => setOpen(o => !o)} className="lg:hidden text-[#0D0D0D] dark:text-[#F5F4F0] p-2" aria-label="menu">
          <HamburgerIcon open={open} />
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F8F7F4] dark:bg-[#0D0D0D] px-5 py-5 space-y-3">
          {links.map(l => (
            <a key={l} href="#" className="block text-[15px] font-medium text-[#0D0D0D] dark:text-[#F5F4F0] py-2 border-b border-[#E5E5E5] dark:border-[#2A2A2A]">{t(`nav.${l}`)}</a>
          ))}
          <div className="flex items-center justify-between pt-2">
            <LangSwitcher lang={lang} setLang={setLang} />
            <button onClick={toggleTheme} className="text-[#6B7280] dark:text-[#9CA3AF] p-2">
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
          <a href="#" className="block text-center text-[14px] font-semibold bg-[#FF6228] text-white px-4 py-2.5 rounded-md">{t('nav.start')}</a>
        </div>
      )}
    </m.header>
  );
}
