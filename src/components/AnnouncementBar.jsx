export default function AnnouncementBar({ t }) {
  return (
    <div className="bg-[#FF6228] text-white text-[13px] font-medium py-2.5 text-center px-4">
      <span className="hidden sm:inline">{t('announce.text')}</span>
      <span className="sm:hidden">Synflow v2.0</span>
      <a href="#" className="ml-3 underline underline-offset-2 hover:no-underline">{t('announce.cta')}</a>
    </div>
  );
}
