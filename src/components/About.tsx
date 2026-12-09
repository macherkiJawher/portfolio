import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, ArrowRight, Code2, Layers3, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

const stats = [
  { value: 4, suffix: '', label: 'stages réalisés', icon: Code2 },
  { value: 3, suffix: '+', label: 'projets majeurs', icon: Layers3 },
  { value: 15, suffix: '+', label: 'technologies', icon: Sparkles },
];

const contentVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut', staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

function AnimatedCounter({ value, suffix, reduceMotion }: { value: number; suffix: string; reduceMotion: boolean | null }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useMotionValueEvent(count, 'change', (latest) => setDisplay(Math.round(latest)));
  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: reduceMotion ? 0 : 1.1, ease: 'easeOut' });
      return () => controls.stop();
    }
  }, [count, isInView, reduceMotion, value]);

  return <strong ref={ref} className="block text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">{display}{suffix}</strong>;
}

function StatCard({ value, suffix, label, icon: Icon, index, reduceMotion }: {
  value: number;
  suffix: string;
  label: string;
  icon: LucideIcon;
  index: number;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.article
      className="flex min-h-32 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white/70 px-2 py-4 text-center shadow-sm transition-colors dark:border-white/10 dark:bg-white/5 sm:px-3"
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.35, delay: reduceMotion ? 0 : index * 0.1 }}
    >
      <Icon aria-hidden="true" size={18} className="mb-1 text-violet-600 dark:text-violet-300" />
      <AnimatedCounter value={value} suffix={suffix} reduceMotion={reduceMotion} />
      <span className="text-xs leading-snug text-slate-600 dark:text-slate-300 sm:text-sm">{label}</span>
    </motion.article>
  );
}

function FloatingBadge({ children, className, delay = 0, reduceMotion }: {
  children: ReactNode;
  className: string;
  delay?: number;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.div
      className={`absolute z-10 rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-xs font-medium text-slate-800 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-100 sm:px-4 sm:py-2.5 sm:text-sm ${className}`}
      animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 5, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="apropos" className="section section-anchor">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12">
          <motion.div
            className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-none"
            initial={reduceMotion ? false : { opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <div aria-hidden="true" className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-violet-500/25 via-blue-500/10 to-cyan-400/20 opacity-70 blur-3xl dark:opacity-40" />
            <div aria-hidden="true" className="absolute inset-3 translate-x-4 translate-y-4 rounded-3xl border-2 border-dashed border-violet-400/40 dark:border-violet-300/25" />
            <motion.div
              className="group relative aspect-[4/5] [perspective:1000px] overflow-hidden rounded-3xl bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 p-[2px] shadow-xl shadow-violet-950/15 dark:shadow-black/40"
              whileHover={reduceMotion ? undefined : { rotateY: -3, rotateX: 2, scale: 1.015 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <img
                src="/me.jpg"
                alt="Portrait de Jawher Macherki"
                loading="lazy"
                width="768"
                height="1024"
                className="h-full w-full rounded-[calc(1.5rem-2px)] object-cover object-top transition-transform duration-500 group-hover:scale-[1.035]"
              />
            </motion.div>
            <FloatingBadge className="-right-3 top-6 sm:-right-5 sm:top-10" delay={0.3} reduceMotion={reduceMotion}>📍 Mahdia, Tunisie</FloatingBadge>
            <FloatingBadge className="-bottom-4 left-2 sm:-left-5 sm:bottom-8" delay={1} reduceMotion={reduceMotion}>🎓 ESPRIT · 3e année ingénieur</FloatingBadge>
          </motion.div>

          <motion.div
            className="text-center lg:col-span-7 lg:text-left"
            variants={reduceMotion ? undefined : contentVariants}
            initial={reduceMotion ? false : 'hidden'}
            whileInView={reduceMotion ? undefined : 'visible'}
            viewport={{ once: true }}
          >
            <motion.div variants={reduceMotion ? undefined : itemVariants} className="section-kicker font-mono">01 / À PROPOS</motion.div>
            <motion.h2 variants={reduceMotion ? undefined : itemVariants} className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
              Construire avec <span className="gradient-text">intention.</span>
            </motion.h2>
            <motion.p variants={reduceMotion ? undefined : itemVariants} className="mt-3 text-base text-slate-600 dark:text-slate-300 lg:text-lg">
              Curieux par nature, ingénieur dans l&apos;approche.
            </motion.p>
            <motion.p variants={reduceMotion ? undefined : itemVariants} className="mt-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 lg:text-lg">
              Étudiant en 3e année du cycle ingénieur en informatique à ESPRIT, spécialisé en développement <strong className="font-semibold text-violet-700 dark:text-violet-300">Full Stack</strong> et passionné par l&apos;<strong className="font-semibold text-violet-700 dark:text-violet-300">intelligence artificielle</strong> et les architectures logicielles modernes. De l&apos;idée à la mise en production, j&apos;aime comprendre le problème, choisir les bons outils et créer des solutions fiables qui font la différence. Je recherche un <strong className="font-semibold text-violet-700 dark:text-violet-300">stage de PFE</strong> pour contribuer à la conception et au développement de solutions innovantes.
            </motion.p>

            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4 max-[380px]:grid-cols-1">
              {stats.map((stat, index) => (
                <StatCard key={stat.label} {...stat} index={index} reduceMotion={reduceMotion} />
              ))}
            </div>

            <motion.div variants={reduceMotion ? undefined : itemVariants} className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a className="button button-primary w-full sm:w-auto" href="/CV_JawherMacherki.pdf" download>
                Télécharger mon CV <ArrowDownToLine size={17} />
              </a>
              <a className="button button-ghost w-full sm:w-auto" href="#experiences">
                Parcourir mon parcours <ArrowRight size={17} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
