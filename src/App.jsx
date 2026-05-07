import useTheme from './hooks/useTheme';
import useLang from './hooks/useLang';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Features from './components/Features';
import Reliability from './components/Reliability';
import HowItWorks from './components/HowItWorks';
import CodeSection from './components/CodeSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [lang, setLang, t] = useLang();

  return (
    <div className="bg-[#F8F7F4] dark:bg-[#0D0D0D] text-[#0D0D0D] dark:text-[#F5F4F0] min-h-screen">
      <AnnouncementBar t={t} />
      <Navbar t={t} theme={theme} toggleTheme={toggleTheme} lang={lang} setLang={setLang} />
      <Hero t={t} lang={lang} />
      <SocialProof t={t} />
      <Features t={t} />
      <Reliability t={t} />
      <HowItWorks t={t} />
      <CodeSection t={t} />
      <CTASection t={t} />
      <Footer t={t} lang={lang} />
    </div>
  );
}
