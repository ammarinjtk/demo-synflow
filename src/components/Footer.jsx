import { useMemo } from 'react';
import { Logo } from './Navbar';

export default function Footer({ t, lang }) {
  const copyrightText = useMemo(() => {
    const ceYear = new Date().getFullYear();
    const beYear = ceYear + 543;
    return lang === 'th'
      ? `\u00a9 ${beYear} Synflow Co., Ltd. \u0e01\u0e23\u0e38\u0e07\u0e40\u0e17\u0e1e\u0e21\u0e2b\u0e32\u0e19\u0e04\u0e23 \u0e1b\u0e23\u0e30\u0e40\u0e17\u0e28\u0e44\u0e17\u0e22 \u2014 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e42\u0e14\u0e22 Amarin Jettakul`
      : `\u00a9 ${ceYear} Synflow Co., Ltd. Bangkok, Thailand \u2014 Built by Amarin Jettakul`;
  }, [lang]);

  const cols = [
    [t('footer.col1'), ['Workflows', 'Integrations', 'Pricing', 'Changelog']],
    [t('footer.col2'), ['Documentation', 'API Reference', 'Webhooks', 'Status']],
    [t('footer.col3'), ['About', 'Customers', 'Careers', 'Contact']],
    [t('footer.col4'), ['Privacy', 'Terms', 'Security', 'PDPA']],
  ];
  return (
    <footer className="bg-[#0D0D0D] text-[#F5F4F0] border-t border-[#2A2A2A]">
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Logo wordmarkClass="text-white" />
            <p className="text-[13px] text-[#9CA3AF] mt-4 max-w-[240px] leading-[1.65]">AI-powered workflow automation for Thai businesses.</p>
          </div>
          {cols.map(([title, links], i) => (
            <div key={i}>
              <h5 className="text-[12px] font-semibold uppercase tracking-[0.12em] mb-4 text-[#F5F4F0]">{title}</h5>
              <ul className="space-y-3">
                {links.map((l, j) => (
                  <li key={j}><a href="#" className="text-[13px] text-[#9CA3AF] hover:text-[#FF6228] transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-8 border-t border-[#2A2A2A]">
          <p className="text-[12px] text-[#6B7280]">{copyrightText}</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[#6B7280] hover:text-[#FF6228] transition-colors" aria-label="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.3.8 1 .8 2.1v3.1c0 .3.2.7.8.6A12 12 0 0 0 12 .3z"/></svg>
            </a>
            <a href="#" className="text-[#6B7280] hover:text-[#FF6228] transition-colors" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.5 18H6V10h2.5v8zM7.2 8.8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM18 18h-2.5v-4.2c0-1-.4-1.7-1.3-1.7s-1.4.6-1.4 1.7V18H10.4V10H13v1.1c.4-.7 1.4-1.3 2.7-1.3 2 0 2.3 1.3 2.3 3v5.2z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
