import { useMemo } from 'react';
import About from './components/About';
import BackToTop from './components/BackToTop';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import PortfolioAssistant from './components/PortfolioAssistant';
import ScrollProgress from './components/ScrollProgress';
import Skills from './components/Skills';
import { navItems } from './data/portfolio';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const ids = useMemo(() => navItems.map((item) => item.href.slice(1)), []);
  const activeId = useScrollSpy(ids);
  const { theme, toggleTheme } = useTheme();
  return <>
    <a className="skip-link" href="#contenu">Aller au contenu</a>
    <ScrollProgress />
    <Navbar activeId={activeId} theme={theme} onToggleTheme={toggleTheme} />
    <main id="contenu">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </main>
    <Footer />
    <BackToTop />
    <PortfolioAssistant />
    <CustomCursor />
  </>;
}
