export default function SocialProof({ t }) {
  const names = ['SCG Digital', 'KBank Tech', 'Central Group', 'PTT Digital', 'True Digital'];
  const all = [...names, ...names];

  return (
    <section className="border-y border-[#E5E5E5] dark:border-[#2A2A2A] py-10 md:py-14 bg-[#F3F4F6]/40 dark:bg-[#141414]/40">
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
        <p className="text-center text-[11px] font-medium tracking-[0.16em] uppercase text-[#9CA3AF] dark:text-[#6B7280] mb-7">{t('proof.label')}</p>
        <div className="trust-mask overflow-hidden">
          <div className="flex gap-12 trust-ticker whitespace-nowrap">
            {all.map((n, i) => (
              <div key={i} className="flex items-center gap-12 text-[14px] font-semibold text-[#9CA3AF] dark:text-[#6B7280] shrink-0">
                <span className="tracking-tight">{n}</span>
                <span className="text-[#E5E5E5] dark:text-[#2A2A2A]">{'\u2502'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
