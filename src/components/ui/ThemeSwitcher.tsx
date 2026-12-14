import React, { useEffect, useState } from 'react';
import { Palette } from 'lucide-react';

type ThemeId = 'cosmic' | 'gold' | 'emerald' | 'crimson';

const themes: { id: ThemeId; label: string; color: string }[] = [
  { id: 'cosmic', label: 'Cosmic Wave', color: '#38BDF8' },
  { id: 'gold', label: 'Obsidian Gold', color: '#D4AF37' },
  { id: 'emerald', label: 'Emerald Noir', color: '#10B981' },
  { id: 'crimson', label: 'Crimson Obsidian', color: '#F43F5E' },
];

export const ThemeSwitcher: React.FC = () => {
  const [active, setActive] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') return 'cosmic';
    const saved = window.localStorage.getItem('sj-luxury-theme') as ThemeId | null;
    return saved && themes.some((t) => t.id === saved) ? saved : 'cosmic';
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (active === 'cosmic') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', active);
    }
    window.localStorage.setItem('sj-luxury-theme', active);
  }, [active]);

  const selectTheme = (id: ThemeId) => {
    setActive(id);
    setOpen(false);
  };

  return (
    <div className="fixed right-4 bottom-5 z-50 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      {open && (
        <div className="luxury-glass flex flex-col gap-1.5 rounded-2xl p-2 shadow-2xl">
          {themes.map((t) => {
            const isSelected = active === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTheme(t.id)}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-white/10 text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:bg-white/5 hover:text-[#F8FAFC]'
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full shadow-sm"
                  style={{ backgroundColor: t.color }}
                />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Switch luxury accent theme"
        aria-expanded={open}
        className="luxury-glass luxury-glass-hover flex items-center gap-2 rounded-full px-3.5 py-2.5 text-xs font-medium text-[#F8FAFC] shadow-xl"
      >
        <Palette className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
        <span className="hidden sm:inline">Theme</span>
      </button>
    </div>
  );
};
