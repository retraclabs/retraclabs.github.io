import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { applyTheme, followDevice, type Theme } from '../theme';
import { useStrings } from '../i18n/context';

/* Sits in the menu bar. The icon shows what you will GET, not what you are in,
   which is the convention people expect: a sun means "switch to light". */
export const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const t = useStrings();

  // index.html has already put the class on <html> before React mounted, so
  // this only syncs component state with what is already on screen. Reading it
  // back from the DOM rather than storage keeps the two from disagreeing.
  // Then it follows the device, for as long as the reader hasn't picked.
  useEffect(() => {
    setTheme(document.documentElement.classList.contains('light') ? 'light' : 'dark');
    return followDevice(setTheme);
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
  };

  const label = theme === 'dark' ? t.theme.toLight : t.theme.toDark;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full text-zinc-400 light:text-zinc-500 hover:text-white light:hover:text-zinc-900 transition-colors shrink-0"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex"
      >
        {theme === 'dark' ? (
          <Sun className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
        ) : (
          <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
        )}
      </motion.span>
    </button>
  );
};
