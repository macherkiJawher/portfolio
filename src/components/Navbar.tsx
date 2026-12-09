import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navItems } from '../data/portfolio';
import ThemeToggle from './ThemeToggle';

interface NavbarProps { activeId: string; theme: 'light' | 'dark'; onToggleTheme: () => void }

export default function Navbar({ activeId, theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="navbar">
      <nav className="nav-inner container" aria-label="Navigation principale">
        <a href="#accueil" className="brand" onClick={closeMenu} aria-label="Jawher Macherki, accueil"><span className="brand-mark">J<span>.</span></span><span className="brand-name">jawher<span>.dev</span></span></a>
        <div className="nav-links">
          {navItems.map((item) => <a key={item.href} href={item.href} className={`nav-link ${activeId === item.href.slice(1) ? 'active' : ''}`}>{item.label}</a>)}
        </div>
        <div className="nav-actions">
          <a className="button button-small button-outline nav-cv" href="/CV_JawherMacherki.pdf" download><ArrowDownToLine size={15} /> CV</a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button className="icon-button mobile-menu-button" type="button" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>
      <AnimatePresence>
        {menuOpen && <motion.div className="mobile-menu" initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }}>
          {navItems.map((item) => <a key={item.href} href={item.href} className={activeId === item.href.slice(1) ? 'active' : ''} onClick={closeMenu}>{item.label}</a>)}
          <a className="button button-small button-outline" href="/CV_JawherMacherki.pdf" download onClick={closeMenu}><ArrowDownToLine size={15} /> Télécharger mon CV</a>
        </motion.div>}
      </AnimatePresence>
    </header>
  );
}
