import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps { theme: 'light' | 'dark'; onToggle: () => void }

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';
  return (
    <button className="icon-button" type="button" onClick={onToggle} aria-label={`Activer le thème ${isDark ? 'clair' : 'sombre'}`} title={`Thème ${isDark ? 'clair' : 'sombre'}`}>
      <motion.span key={theme} initial={{ rotate: -35, scale: 0.6, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} transition={{ duration: 0.25 }}>
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </motion.span>
    </button>
  );
}
