import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { projects, type Project } from '../data/portfolio';

const filters = ['Tous', 'React', 'NestJS', 'Docker', 'Spring Boot', 'Symfony', 'MySQL'];

export default function Projects() {
  const [filter, setFilter] = useState('Tous');
  const [selected, setSelected] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();
  const filteredProjects = useMemo(() => filter === 'Tous' ? projects : projects.filter((project) => project.stack.includes(filter)), [filter]);

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selected]);

  return (
    <section id="projets" className="section section-muted section-anchor">
      <div className="container">
        <div className="section-heading"><span className="section-kicker">04 / PROJETS</span><h2>Des idées mises en <span className="gradient-text">œuvre.</span></h2><p>Quelques projets qui racontent mon approche et mes envies.</p></div>
        <div className="project-filters" role="group" aria-label="Filtrer les projets">
          {filters.map((item) => <button key={item} type="button" className={`filter-button ${filter === item ? 'selected' : ''}`} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}
        </div>
        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => <motion.article key={project.name} className="project-card" layout initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, delay: index * 0.06 }} onMouseMove={(event) => {
              if (reduceMotion) return;
              const rect = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - rect.left) / rect.width;
              const y = (event.clientY - rect.top) / rect.height;
              event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`);
              event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`);
            }} onMouseLeave={(event) => { event.currentTarget.style.setProperty('--tilt-x', '0deg'); event.currentTarget.style.setProperty('--tilt-y', '0deg'); }}>
              <button type="button" className="project-card-button" onClick={() => setSelected(project)} aria-label={`Voir les détails du projet ${project.name}`}>
                <div className={`project-art bg-gradient-to-br ${project.accent}`}><span className="project-art-index">0{projects.indexOf(project) + 1}</span><div className="project-art-symbol">{project.name === 'DeepSkyn' ? '✳' : project.name === 'Agri+' ? '⌁' : '◈'}</div><span className="project-art-year">{project.year}</span></div>
                <div className="project-body"><span className="project-category">{project.category}</span><div className="project-title-line"><h3>{project.name}</h3><ArrowUpRight size={18} /></div><p>{project.description}</p><div className="skill-tags">{project.stack.slice(0, 4).map((tag) => <span className="skill-tag" key={tag}>{tag}</span>)}{project.stack.length > 4 && <span className="skill-tag">+{project.stack.length - 4}</span>}</div></div>
              </button>
              <a className="project-github" href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub du projet ${project.name} (nouvel onglet)`}><Github size={16} /></a>
            </motion.article>)}
          </AnimatePresence>
        </motion.div>
      </div>
      {typeof document !== 'undefined' && createPortal(<AnimatePresence>{selected && <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
        <motion.div className={`project-modal ${selected.demoVideo ? 'project-modal-with-demo' : ''}`} role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.98 }}>
          <button className="icon-button modal-close" type="button" aria-label="Fermer les détails" autoFocus onClick={() => setSelected(null)}><X size={19} /></button>
          <span className="section-kicker">{selected.category} · {selected.year}</span><h2 id="project-modal-title">{selected.name}</h2><p className="modal-description">{selected.description}</p>
          <ul className="project-detail-list">{selected.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          {selected.demoVideo && (
            <figure className="project-demo">
              <h3 className="modal-stack-title">Démonstration</h3>
              <video className="project-demo-video" controls preload="metadata" playsInline aria-label={selected.demoVideo.caption}>
                <source src={selected.demoVideo.src} type="video/mp4" />
                Votre navigateur ne prend pas en charge la lecture de cette vidéo.
              </video>
              <figcaption className="project-demo-caption">{selected.demoVideo.caption}</figcaption>
            </figure>
          )}
          <h3 className="modal-stack-title">Technologies</h3><div className="skill-tags">{selected.stack.map((tag) => <span className="skill-tag" key={tag}>{tag}</span>)}</div>
          <div className="project-modal-actions">
            {selected.liveUrl && <a className="button button-primary modal-link" href={selected.liveUrl} target="_blank" rel="noreferrer">Voir le projet en ligne <ArrowUpRight size={16} /></a>}
            <a className={`button ${selected.liveUrl ? 'button-outline' : 'button-primary'} modal-link`} href={selected.github} target="_blank" rel="noreferrer"><Github size={16} /> Voir sur GitHub <ArrowUpRight size={16} /></a>
          </div>
        </motion.div>
      </motion.div>}</AnimatePresence>, document.body)}
    </section>
  );
}
