import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="contact" className="section contact-section section-anchor">
      <div className="container">
        <div className="section-heading"><span className="section-kicker">06 / CONTACT</span><h2>Parlons de votre <span className="gradient-text">prochain projet.</span></h2><p>À la recherche d'un stagiaire PFE motivé ? Je serais ravi d'échanger.</p></div>
        <div className="contact-layout contact-layout-single">
          <motion.div className="contact-info" initial={reduceMotion ? false : { opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h3>Entrons en contact.</h3><p>Une opportunité, une idée ou simplement envie de discuter tech ? Ma boîte mail est ouverte.</p>
            <a className="contact-detail" href={`mailto:${profile.email}`}><span><Mail size={18} /></span><div><small>E-mail</small><strong>{profile.email}</strong></div><ArrowUpRight size={16} /></a>
            <a className="contact-detail" href={`tel:${profile.phone.replace(/\s/g, '')}`}><span><Phone size={18} /></span><div><small>Téléphone</small><strong>{profile.phone}</strong></div><ArrowUpRight size={16} /></a>
            <div className="contact-detail"><span><MapPin size={18} /></span><div><small>Localisation</small><strong>{profile.location}</strong></div></div>
            <div className="contact-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a></div>
            <div className="contact-cv-actions"><a className="button button-primary" href="/CV_JawherMacherki.pdf" download><ArrowDownToLine size={16} /> Télécharger mon CV</a><a className="button button-outline" href="/CV_JawherMacherki.pdf" target="_blank" rel="noreferrer">Aperçu <ArrowUpRight size={15} /></a></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
