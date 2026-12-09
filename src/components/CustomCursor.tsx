import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [interactive, setInteractive] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (min-width: 769px)');
    const updateEnabled = () => setEnabled(media.matches && !reduceMotion);
    updateEnabled();
    media.addEventListener('change', updateEnabled);
    const move = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setInteractive(Boolean((event.target as HTMLElement).closest('a, button, input, textarea, [role="button"]')));
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => { media.removeEventListener('change', updateEnabled); window.removeEventListener('mousemove', move); };
  }, [reduceMotion]);

  if (!enabled) return null;
  return <span aria-hidden="true" className={`custom-cursor ${interactive ? 'is-interactive' : ''}`} style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }} />;
}
