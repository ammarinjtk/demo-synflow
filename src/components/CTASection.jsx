import { m } from 'framer-motion';
import { fadeUp } from '../animations';

const Sparkle = ({ className = '', size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className}>
    <path d="M8 1 L8 15 M1 8 L15 8" stroke="#FF6228" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function CTASection({ t }) {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 dot-grid pointer-events-none"></div>
      <span className="hidden md:block absolute top-12 left-[20%]"><Sparkle /></span>
      <span className="hidden md:block absolute top-20 right-[15%]"><Sparkle /></span>
      <span className="hidden md:block absolute bottom-16 left-[30%]"><Sparkle /></span>
      <div className="relative max-w-screen-xl mx-auto px-5 lg:px-8 text-center">
        <m.h2
          {...fadeUp}
          className="text-[36px] md:text-[64px] font-black tracking-[-0.025em] text-[#0D0D0D] dark:text-[#F5F4F0] mb-5 leading-[1.05]"
        >
          {t('cta.title')}
        </m.h2>
        <m.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="text-[16px] md:text-[19px] text-[#6B7280] dark:text-[#9CA3AF] mb-9 max-w-xl mx-auto"
        >
          {t('cta.sub')}
        </m.p>
        <m.a
          href="#"
          className="btn-primary inline-flex"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="relative z-10">{t('cta.btn')}</span>
          <span className="shimmer"></span>
        </m.a>
      </div>
    </section>
  );
}
