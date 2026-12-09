import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { education, languages } from '../data/portfolio';

export default function Education() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="formation" className="section section-anchor">
      <div className="container">
        <div className="section-heading"><span className="section-kicker">05 / FORMATION</span><h2>Apprendre, <span className="gradient-text">toujours.</span></h2><p>Un socle académique solide et une curiosité qui continue.</p></div>
        <div className="education-layout">
          <div className="education-list">{education.map((item, index) => <motion.article className="education-card" key={item.school} initial={reduceMotion ? false : { opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.42 }}><div className="education-icon"><GraduationCap size={19} /></div><div className="education-main"><p className="experience-period">{item.period}</p><h3>{item.school}</h3><p>{item.degree}</p><span>{item.place}</span></div></motion.article>)}</div>
          <motion.div className="languages-card" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <span className="section-kicker">LANGUES</span><h3>Communiquer sans frontières.</h3>
            <div className="language-list">{languages.map((language, index) => <div className="language-item" key={language.name}><div className="language-label"><span>{language.name}</span><span>{language.level}</span></div><div className="language-track"><motion.div className="language-progress" initial={{ width: reduceMotion ? `${language.progress}%` : 0 }} whileInView={{ width: `${language.progress}%` }} viewport={{ once: true }} transition={{ duration: 0.8, delay: index * 0.15 }} /></div></div>)}</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
