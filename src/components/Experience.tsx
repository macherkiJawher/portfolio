import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Award, BriefcaseBusiness, CheckCircle2,
  ChevronRight, Code2, ExternalLink, Layers3, MapPin, Play, Target, X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { experiences, type Experience, type ExperienceDetails } from '../data/portfolio';

type DetailTab = { id: string; label: string };

function getDetailTabs(details: ExperienceDetails): DetailTab[] {
  const tabs: DetailTab[] = [];
  if (details.context || details.objectives.length) tabs.push({ id: 'contexte', label: 'Contexte' });
  if (details.missions.length || details.features.length) tabs.push({ id: 'missions', label: 'Missions' });
  if (details.architecture?.length) tabs.push({ id: 'architecture', label: 'Architecture' });
  if (details.challenges?.length) tabs.push({ id: 'defis', label: 'Défis' });
  if (details.results.length) tabs.push({ id: 'resultats', label: 'Résultats' });
  if (details.skillsLearned.length) tabs.push({ id: 'competences', label: 'Compétences' });
  if (details.videos?.length) tabs.push({ id: 'demo', label: 'Démo' });
  if (details.screenshots?.length) tabs.push({ id: 'galerie', label: 'Galerie' });
  return tabs;
}

function DetailSection({ id, title, icon: Icon, children }: {
  id: string;
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-5 border-b border-slate-200/80 py-6 last:border-b-0 dark:border-white/10">
      <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
        <Icon size={17} className="text-violet-600 dark:text-violet-300" aria-hidden="true" />
        {title}
      </h3>
      {children}
    </section>
  );
}

function DetailList({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.ul
      className="grid gap-2.5"
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.1 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
    >
      {items.map((item, index) => (
        <motion.li
          key={item}
          variants={reduceMotion ? undefined : { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
          className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
        >
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-[11px] font-semibold text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">
            {numbered ? index + 1 : <CheckCircle2 size={13} aria-hidden="true" />}
          </span>
          <span>{item}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}

function ExperienceCard({ experience, index, onOpen }: {
  experience: Experience;
  index: number;
  onOpen: (experience: Experience, trigger: HTMLButtonElement) => void;
}) {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLButtonElement>(null);
  const missionCount = experience.details?.missions.length ?? 0;
  const featureCount = experience.details?.features.length ?? 0;

  return (
    <motion.article
      className="timeline-item"
      initial={reduceMotion ? false : { opacity: 0, x: -18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, delay: reduceMotion ? 0 : index * 0.08 }}
    >
      <div className="timeline-marker"><BriefcaseBusiness size={15} aria-hidden="true" /></div>
      <div className="group rounded-2xl p-[1px] transition-colors hover:bg-gradient-to-r hover:from-violet-500 hover:via-blue-500 hover:to-cyan-400">
        <button
          ref={cardRef}
          type="button"
          className="experience-card group-hover:border-transparent w-full cursor-pointer text-left motion-reduce:hover:transform-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500"
          onClick={() => experience.details && cardRef.current && onOpen(experience, cardRef.current)}
          aria-label={experience.details ? `Voir les détails de ${experience.company}, ${experience.role}` : `${experience.company}, ${experience.role}`}
          aria-haspopup={experience.details ? 'dialog' : undefined}
          disabled={!experience.details}
        >
          <span className="experience-top">
            <span>
              <span className="experience-period block">{experience.period}</span>
              <span className="block text-lg font-semibold text-slate-900 dark:text-white">{experience.company}</span>
              <span className="experience-role block">{experience.role}</span>
            </span>
            <span className="location-tag"><MapPin size={13} aria-hidden="true" />{experience.location}</span>
          </span>
          <span className="experience-description line-clamp-2 block">{experience.description}</span>
          <span className="skill-tags flex">{experience.stack.map((item) => <span className="skill-tag" key={item}>{item}</span>)}</span>
          {experience.details && (
            <span className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3 dark:border-white/10">
              <span className="text-xs text-slate-500 dark:text-slate-400">{missionCount} missions · {featureCount} fonctionnalités</span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
                Voir les détails
                <ChevronRight className="transition-transform group-hover:translate-x-1" size={16} aria-hidden="true" />
              </span>
            </span>
          )}
        </button>
      </div>
    </motion.article>
  );
}

function Lightbox({ images, selectedIndex, onChange, onClose }: {
  images: NonNullable<ExperienceDetails['screenshots']>;
  selectedIndex: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const selectedIndexRef = useRef(selectedIndex);
  selectedIndexRef.current = selectedIndex;

  useEffect(() => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        event.preventDefault();
        onChange((selectedIndexRef.current + 1) % images.length);
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        event.preventDefault();
        onChange((selectedIndexRef.current - 1 + images.length) % images.length);
      } else if (event.key === 'Tab') {
        const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('.experience-lightbox button:not(:disabled)'));
        if (buttons.length === 0) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [images.length, onChange, onClose]);

  const image = images[selectedIndex];
  return (
    <motion.div
      className="experience-lightbox fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`Aperçu de la capture : ${image.caption}`}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <button ref={closeRef} type="button" className="absolute right-4 top-4 rounded-xl border border-white/20 bg-white/10 p-2.5 text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" aria-label="Fermer l’aperçu" onClick={onClose}>
        <X size={20} />
      </button>
      {images.length > 1 && (
        <>
          <button type="button" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-xl border border-white/20 bg-white/10 p-3 text-white hover:bg-white/20 sm:left-8" aria-label="Capture précédente" onClick={() => onChange((selectedIndex - 1 + images.length) % images.length)}><ArrowLeft size={20} /></button>
          <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl border border-white/20 bg-white/10 p-3 text-white hover:bg-white/20 sm:right-8" aria-label="Capture suivante" onClick={() => onChange((selectedIndex + 1) % images.length)}><ArrowRight size={20} /></button>
        </>
      )}
      <figure className="flex max-h-[88vh] max-w-[min(100%,1100px)] flex-col items-center gap-3">
        <img src={image.src} alt={image.caption} className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl" />
        <figcaption className="text-center text-sm text-white/85">{image.caption}</figcaption>
      </figure>
    </motion.div>
  );
}

function ExperienceDrawer({ experience, index, onClose, onNavigate, triggerRef }: {
  experience: Experience;
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
  triggerRef: RefObject<HTMLElement | null>;
}) {
  const details = experience.details!;
  const tabs = getDetailTabs(details);
  const reduceMotion = useReducedMotion();
  const contentRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxOpenRef = useRef(false);
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? '');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches);
  const screenshots = details.screenshots ?? [];

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    setActiveTab(tabs[0]?.id ?? '');
    setLightboxIndex(null);
  }, [experience.id]);

  useEffect(() => {
    lightboxOpenRef.current = lightboxIndex !== null;
  }, [lightboxIndex]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (lightboxOpenRef.current) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = document.querySelector<HTMLElement>('[data-experience-dialog="true"]');
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])'));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (triggerRef.current?.isConnected) triggerRef.current.focus();
    };
  }, [onClose, triggerRef]);

  function navigateToTab(tab: DetailTab) {
    const content = contentRef.current;
    const target = content?.querySelector<HTMLElement>(`#${tab.id}`);
    if (!content || !target) return;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    setActiveTab(tab.id);
  }

  const changeLightboxImage = useCallback((nextIndex: number) => setLightboxIndex(nextIndex), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex justify-end bg-slate-950/60 backdrop-blur-sm"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <motion.aside
        data-experience-dialog="true"
        className="flex h-[100dvh] w-full max-w-[720px] flex-col overflow-hidden border-l border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-white/10 dark:bg-[#101019] dark:text-slate-100 max-md:max-w-none max-md:border-l-0"
        role="dialog"
        aria-modal="true"
        aria-labelledby="experience-drawer-title"
        tabIndex={-1}
        initial={reduceMotion ? false : { opacity: 0, x: isMobile ? 0 : 48, y: isMobile ? '100%' : 0 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: isMobile ? 0 : 48, y: isMobile ? '100%' : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.32, ease: 'easeOut' }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="shrink-0 border-b border-slate-200 bg-white/95 px-5 pb-4 pt-5 backdrop-blur-xl dark:border-white/10 dark:bg-[#101019]/95 sm:px-8 sm:pt-7">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="experience-period mb-2">{experience.period}</p>
              <h2 id="experience-drawer-title" className="text-xl font-bold tracking-tight sm:text-2xl">{experience.company}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{experience.role}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"><MapPin size={13} aria-hidden="true" />{experience.location}</p>
            </div>
            <button ref={closeButtonRef} type="button" className="icon-button shrink-0" aria-label="Fermer les détails de l’expérience" onClick={onClose}><X size={19} /></button>
          </div>
        </header>

        <nav className="shrink-0 overflow-x-auto border-b border-slate-200 bg-white dark:border-white/10 dark:bg-[#101019]" aria-label="Sections des détails de l’expérience">
          <div className="flex min-w-max gap-1 px-4 py-2 sm:px-7">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors ${activeTab === tab.id ? 'bg-violet-100 text-violet-800 dark:bg-violet-400/15 dark:text-violet-200' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'}`}
                aria-current={activeTab === tab.id ? 'location' : undefined}
                onClick={() => navigateToTab(tab)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        <main ref={contentRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 sm:px-8">
          {details.context && (
            <DetailSection id="contexte" title="Contexte et objectifs" icon={Target}>
              <p className="mb-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{details.context}</p>
              {details.objectives.length > 0 && <DetailList items={details.objectives} />}
            </DetailSection>
          )}

          {(details.missions.length > 0 || details.features.length > 0) && (
            <DetailSection id="missions" title="Missions et fonctionnalités" icon={Code2}>
              {details.missions.length > 0 && <><h4 className="mb-3 text-sm font-semibold">Missions</h4><DetailList items={details.missions} numbered /></>}
              {details.features.length > 0 && <div className={details.missions.length > 0 ? 'mt-6' : ''}><h4 className="mb-3 text-sm font-semibold">Fonctionnalités réalisées</h4><DetailList items={details.features} /></div>}
            </DetailSection>
          )}

          {details.architecture && details.architecture.length > 0 && (
            <DetailSection id="architecture" title="Architecture et choix techniques" icon={Layers3}>
              <div className="grid gap-3">
                {details.architecture.map((item) => (
                  <article key={`${item.layer}-${item.tech}`} className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.035]">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{item.layer}</p>
                    <div className="my-2 flex flex-wrap gap-1.5">{item.tech.split(' · ').map((tech) => <span key={tech} className="skill-tag">{tech}</span>)}</div>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{item.role}</p>
                  </article>
                ))}
              </div>
              {details.methodology && <p className="mt-4 rounded-xl border border-violet-200/70 bg-violet-50/70 p-4 text-sm leading-relaxed text-slate-700 dark:border-violet-300/15 dark:bg-violet-300/5 dark:text-slate-300"><strong className="text-violet-800 dark:text-violet-200">Méthodologie : </strong>{details.methodology}</p>}
            </DetailSection>
          )}

          {details.challenges && details.challenges.length > 0 && (
            <DetailSection id="defis" title="Défis et solutions" icon={Target}>
              <div className="grid gap-3">
                {details.challenges.map((challenge) => (
                  <article key={challenge.problem} className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white"><span className="mr-2 text-rose-500">Problème :</span>{' '}{challenge.problem}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300"><span className="mr-2 font-semibold text-emerald-700 dark:text-emerald-300">Solution :</span>{' '}{challenge.solution}</p>
                  </article>
                ))}
              </div>
            </DetailSection>
          )}

          {details.results.length > 0 && (
            <DetailSection id="resultats" title="Résultats et livrables" icon={Award}>
              <DetailList items={details.results} />
            </DetailSection>
          )}

          {details.skillsLearned.length > 0 && (
            <DetailSection id="competences" title="Compétences acquises" icon={BriefcaseBusiness}>
              <div className="flex flex-wrap gap-2">{details.skillsLearned.map((skill) => <span key={skill} className="skill-tag">{skill}</span>)}</div>
            </DetailSection>
          )}

          {details.videos && details.videos.length > 0 && (
            <DetailSection id="demo" title="Démo vidéo" icon={Play}>
              <div className="grid gap-4">
                {details.videos.map((video) => (
                  <figure key={video.src} className="rounded-2xl border border-slate-200 bg-slate-50 p-2 dark:border-white/10 dark:bg-white/5">
                    <video
                      className="w-full rounded-xl bg-slate-950"
                      controls
                      preload="metadata"
                      playsInline
                      aria-label={video.caption}
                    >
                      <source src={video.src} type="video/mp4" />
                      Votre navigateur ne prend pas en charge la lecture vidéo.
                    </video>
                    <figcaption className="px-2 py-2 text-sm text-slate-600 dark:text-slate-300">{video.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </DetailSection>
          )}

          {screenshots.length > 0 && (
            <DetailSection id="galerie" title="Captures et diagrammes" icon={Layers3}>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {screenshots.map((image, imageIndex) => (
                  <button key={image.src} type="button" className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left dark:border-white/10 dark:bg-white/5" onClick={() => setLightboxIndex(imageIndex)} aria-label={`Agrandir : ${image.caption}`}>
                    <img src={image.src} alt="" loading="lazy" className="h-56 w-full bg-slate-50 object-contain transition-transform duration-300 group-hover:scale-[1.02] dark:bg-slate-950/30" />
                    <span className="block p-2 text-xs leading-snug text-slate-600 dark:text-slate-300">{image.caption}</span>
                  </button>
                ))}
              </div>
            </DetailSection>
          )}

          {details.links && details.links.length > 0 && (
            <div className="flex flex-wrap gap-3 border-b border-slate-200 py-5 dark:border-white/10">
              {details.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-violet-700 hover:underline dark:text-violet-300">{link.label}<ExternalLink size={14} aria-hidden="true" /></a>)}
            </div>
          )}
        </main>

        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-white/95 px-5 py-3 dark:border-white/10 dark:bg-[#101019]/95 sm:px-8">
          <button type="button" className="button button-outline button-small disabled:cursor-not-allowed disabled:opacity-40" onClick={() => onNavigate(index - 1)} disabled={index === 0}><ArrowLeft size={15} /> Précédente</button>
          <span className="text-xs text-slate-500 dark:text-slate-400">{index + 1} / {experiences.length}</span>
          <button type="button" className="button button-outline button-small disabled:cursor-not-allowed disabled:opacity-40" onClick={() => onNavigate(index + 1)} disabled={index === experiences.length - 1}>Suivante <ArrowRight size={15} /></button>
        </footer>
      </motion.aside>

      <AnimatePresence>
        {lightboxIndex !== null && screenshots.length > 0 && (
          <Lightbox images={screenshots} selectedIndex={lightboxIndex} onChange={changeLightboxImage} onClose={closeLightbox} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Experience() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const selectedIndex = experiences.findIndex((experience) => experience.id === selectedId);
  const selectedExperience = selectedIndex >= 0 ? experiences[selectedIndex] : null;

  const openExperience = useCallback((experience: Experience, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedId(experience.id);
    window.history.pushState({ experience: experience.id }, '', `#${experience.id}`);
  }, []);

  const closeExperience = useCallback(() => {
    setSelectedId(null);
    if (window.location.hash === `#${selectedId}`) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  }, [selectedId]);

  const navigateExperience = useCallback((index: number) => {
    const next = experiences[index];
    if (!next?.details) return;
    setSelectedId(next.id);
    window.history.replaceState({ experience: next.id }, '', `#${next.id}`);
  }, []);

  useEffect(() => {
    const syncHash = () => {
      const hashId = window.location.hash.slice(1);
      const matchingExperience = experiences.find((experience) => experience.id === hashId && experience.details);
      setSelectedId(matchingExperience?.id ?? null);
    };
    syncHash();
    window.addEventListener('popstate', syncHash);
    window.addEventListener('hashchange', syncHash);
    return () => {
      window.removeEventListener('popstate', syncHash);
      window.removeEventListener('hashchange', syncHash);
    };
  }, []);

  return (
    <section id="experiences" className="section section-anchor">
      <div className="container">
        <div className="section-heading"><span className="section-kicker">03 / EXPÉRIENCES</span><h2>Apprendre en <span className="gradient-text">construisant.</span></h2><p>Des expériences concrètes, du besoin métier à la solution.</p></div>
        <div className="timeline">
          {experiences.map((experience, index) => (
            <ExperienceCard key={experience.id} experience={experience} index={index} onOpen={openExperience} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedExperience && selectedExperience.details && (
          <ExperienceDrawer
            experience={selectedExperience}
            index={selectedIndex}
            onClose={closeExperience}
            onNavigate={navigateExperience}
            triggerRef={triggerRef}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
