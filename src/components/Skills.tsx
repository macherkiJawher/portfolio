import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Database, GitBranch, Layers, Server, Terminal } from 'lucide-react';
import { SiDocker, SiFlutter, SiJavascript, SiPostgresql, SiReact, SiTypescript } from 'react-icons/si';
import type { IconType } from 'react-icons';
import { skills } from '../data/portfolio';

const icons = [Code2, Layers, GitBranch, Database, Terminal];
const technologyIcons: Record<string, IconType> = {
  Docker: SiDocker,
  Flutter: SiFlutter,
  JavaScript: SiJavascript,
  PostgreSQL: SiPostgresql,
  ReactJS: SiReact,
  TypeScript: SiTypescript,
};

export default function Skills() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="competences" className="section section-muted section-anchor">
      <div className="container">
        <div className="section-heading"><span className="section-kicker">02 / COMPÉTENCES</span><h2>Une boîte à outils <span className="gradient-text">polyvalente.</span></h2><p>Des technologies choisies selon le bon défi.</p></div>
        <div className="skills-grid">
          {skills.map((group, index) => {
            const Icon = icons[index] ?? Server;
            return <motion.article key={group.category} className="skill-card" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.42, delay: reduceMotion ? 0 : index * 0.08 }}>
              <div className="skill-heading"><span className="skill-icon"><Icon size={18} /></span><h3>{group.category}</h3></div>
              <div className="skill-tags">{group.items.map((skill) => {
                const TechnologyIcon = technologyIcons[skill.name];
                return <span className="skill-tag" key={skill.name}>{TechnologyIcon && <TechnologyIcon size={13} aria-hidden="true" />}{skill.name}</span>;
              })}</div>
            </motion.article>;
          })}
        </div>
        <p className="skills-footnote">Et toujours prêt à apprendre la prochaine technologie qui résout le bon problème.</p>
      </div>
    </section>
  );
}
