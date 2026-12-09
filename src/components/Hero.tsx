import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';

const roles = ['Full Stack Developer', 'Mobile Developer', 'AI Enthusiast'];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState('');
  useEffect(() => {
    if (reduceMotion) { setTyped(roles[0]); return; }
    const role = roles[roleIndex];
    let position = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      position += deleting ? -1 : 1;
      setTyped(role.slice(0, position));
      if (position === role.length) {
        deleting = true;
        timer = setTimeout(tick, 1500);
      } else if (position === 0 && deleting) {
        deleting = false;
        setRoleIndex((current) => (current + 1) % roles.length);
        timer = setTimeout(tick, 250);
      } else timer = setTimeout(tick, deleting ? 38 : 75);
    };
    timer = setTimeout(tick, 300);
    return () => clearTimeout(timer);
  }, [roleIndex, reduceMotion]);

  return (
    <section id="accueil" className="hero-section section-anchor">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="container hero-content">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="availability"><span className="availability-dot" /> Disponible pour un stage PFE</div>
          <p className="eyebrow hero-eyebrow">Bonjour, je suis</p>
          <h1>Jawher <span className="gradient-text">Macherki</span><span className="hero-period">.</span></h1>
          <p className="hero-role"><span className="role-prefix">&gt; </span>{typed}<span className="typing-cursor" aria-hidden="true">|</span></p>
          <p className="hero-description">{profile.title}. Je conçois des expériences numériques utiles, du web au mobile, avec une curiosité particulière pour l'IA.</p>
          <div className="hero-location"><MapPin size={15} /> {profile.location}</div>
          <div className="hero-actions">
            <a className="button button-primary" href="/CV_JawherMacherki.pdf" download>Télécharger mon CV <ArrowDown size={17} /></a>
            <a className="button button-ghost" href="#contact">Me contacter <ArrowRight size={17} /></a>
          </div>
          <div className="social-links" aria-label="Réseaux sociaux">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub (nouvel onglet)"><Github size={19} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (nouvel onglet)"><Linkedin size={19} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Envoyer un e-mail"><ArrowUpRight size={19} /></a>
          </div>
        </motion.div>
        <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.92, x: 18 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <div className="code-card">
            <div className="code-card-top"><div className="window-dots"><i /><i /><i /></div><span>jawher.ts</span><span className="code-online">● online</span></div>
            <div className="code-content"><p><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</p><p className="code-indent"><span className="code-cyan">name</span>: <span className="code-green">'Jawher Macherki'</span>,</p><p className="code-indent"><span className="code-cyan">focus</span>: [</p><p className="code-indent code-more"><span className="code-green">'full-stack'</span>,</p><p className="code-indent code-more"><span className="code-green">'mobile'</span>,</p><p className="code-indent code-more"><span className="code-green">'artificial intelligence'</span></p><p className="code-indent">],</p><p className="code-indent"><span className="code-cyan">openTo</span>: <span className="code-green">'PFE internship'</span>,</p><p>{'}'};</p><p className="code-comment">// let’s build something great</p></div>
            <div className="code-card-footer"><span><span className="availability-dot" /> Open to opportunities</span><span>TN · 2026</span></div>
          </div>
          <div className="floating-chip chip-react">⚛ <span>React</span></div>
          <div className="floating-chip chip-ai">✦ <span>AI & innovation</span></div>
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        </motion.div>
      </div>
      <a className="scroll-cue" href="#apropos" aria-label="Défiler vers la section À propos"><span>Défiler pour explorer</span><ArrowDown size={15} /></a>
    </section>
  );
}
