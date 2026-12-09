import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a href="#accueil" className="brand"><span className="brand-mark">J<span>.</span></span><span className="brand-name">jawher<span>.dev</span></span></a><p>© {new Date().getFullYear()} {profile.name}. Fait avec intention en Tunisie.</p><a className="back-top-link" href="#accueil">Retour en haut <ArrowUp size={15} /></a></div></footer>;
}
